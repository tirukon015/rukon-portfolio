# Self-Hosted Infrastructure Assessment (Ubuntu + Nginx + Cloudflare Tunnel + PostgreSQL)

This report compares the **current Vercel-oriented deployment documented in `docs/DEPLOYMENT.md`** against the **observed state of this Ubuntu server** (verified via read-only inspection on 2026-12-14) and specifies everything required for self-hosting multilingual `rukon.dev`.

---

## 1. Observed Ubuntu Server State vs. Current Repo Config

| Component | Current Repo (`docs/DEPLOYMENT.md`) | Verified Ubuntu Host State (2026-12-14) | Readiness / Gap |
| --- | --- | --- | --- |
| OS | Vercel Serverless | **Ubuntu 26.04.1 LTS** (Resolute Raccoon) | Ready |
| Node.js / npm | Node 22 (`.github/workflows/build.yml`) | **Node `v22.24.0`**, **npm `10.9.9`** | Compatible |
| Web Proxy | Vercel Edge Network | **Nginx `1.28.3`** (`active`), loopback listener pattern in `/etc/nginx/sites-available/gpm.neksdev.tech` | Needs new vhost for `rukon.dev` / `www.rukon.dev` |
| Tunnel / TLS | Vercel SSL & Edge | **`cloudflared` `2026.12.0`** (`active`), token-based tunnel in `/etc/cloudflared/token` | Needs Cloudflare Tunnel public hostname route to Nginx loopback port |
| GeoIP Libraries | None | `libmaxminddb0` `1.12.2` installed; `libnginx-mod-http-geoip2` **not** installed; `/usr/share/GeoIP` and `/var/lib/GeoIP` **do not exist** | Needs GeoLite2-Country `.mmdb` + Node `maxmind` reader + `geoipupdate` |
| PostgreSQL | Pooled remote DB (`DATABASE_URL`, e.g., Neon) | Systemd `postgresql` is **`inactive`**; Docker runs `postgres:17-bookworm` (`neks-cloud-db-1`) and `pgvector/pgvector:pg16` (`bbcare-staging-db-1`) | Needs dedicated Postgres DB for `rukon.dev` (either native PG, new Docker PG 17 container, or existing remote PG) |
| App Process | Vercel Serverless Functions | No systemd service or Docker container for `rukon-portfolio` yet; no `.env.local` in `/data/projects/rukon-portfolio` | Needs systemd service (`next start` or `standalone`) + `.env.production` |
| CSP / HTTPS Header | `process.env.VERCEL` gates `upgrade-insecure-requests` (`next.config.ts:39`) | Not on Vercel (`VERCEL` env var absent) | **Bug to fix:** gate on `NODE_ENV === "production"` (or explicit `ENABLE_HSTS_CSP_UPGRADE=true`) |

---

## 2. Target Self-Hosted Request & Network Topology

Following the exact security pattern already running on this server (`gpm.neksdev.tech`):

```text
Internet Visitor (HTTPS)
   │
   ▼
Cloudflare Edge (DNS, SSL/TLS termination, DDoS, sets CF-Connecting-IP)
   │  Encrypted Cloudflare Tunnel
   ▼
cloudflared (systemd service on Ubuntu)
   │  HTTP -> 127.0.0.1:<nginx_rukon_port> (loopback only)
   ▼
Nginx 1.28.3 (sets real IP from CF-Connecting-IP, overwrites X-Real-IP / X-Forwarded-For,
   │          enforces request size & basic rate limits, buffers/caches static assets)
   │  HTTP -> 127.0.0.1:<next_app_port> (loopback only)
   ▼
Next.js 16 Server (systemd service `rukon-portfolio.service`, Node 22)
   ├── Local MMDB reader (/var/lib/GeoIP/GeoLite2-Country.mmdb)
   ├── Local or Docker PostgreSQL 17 (127.0.0.1:5432 or isolated Docker network)
   └── Private media (/data/projects/rukon-portfolio/private/media/)
```

### Why Loopback-Only Binding Matters
- Neither Nginx's upstream port nor Next.js's port is exposed on `0.0.0.0` (avoiding direct LAN/WAN bypass of Cloudflare, unlike `0.0.0.0:3090` seen on one other container).
- Because `cloudflared` connects from `127.0.0.1` / `::1`, Nginx `set_real_ip_from 127.0.0.1; set_real_ip_from ::1; real_ip_header CF-Connecting-IP;` guarantees `$remote_addr` is always the Cloudflare-authenticated client IP.

---

## 3. Required Software, Packages & Database Setup

### 3.1 OS & Runtime Additions (To Be Installed During Implementation Phase Only)
1. **GeoLite2 Database & Updater:**
   - Free MaxMind account + License Key.
   - `geoipupdate` package (or simple weekly systemd timer downloading `GeoLite2-Country.tar.gz` via MaxMind permalink with license key) writing `/var/lib/GeoIP/GeoLite2-Country.mmdb`.
2. **PostgreSQL Hosting Choice for `rukon.dev`:**
   - **Option A (Recommended — Isolated Docker `postgres:17-bookworm` or Native Ubuntu PostgreSQL 17):** Run a dedicated PostgreSQL 17 instance bound to `127.0.0.1:5432` (or Docker loopback `127.0.0.1:5433:5432` if port 5432 is reserved), keeping `rukon_portfolio` completely isolated from `neks-cloud` and `bbcare-staging`.
   - **Option B (Existing External Postgres):** Keep `DATABASE_URL` pointing to the current Neon/managed Postgres over TLS (`sslmode=require`), though migrating to local Postgres eliminates external DB latency and free-tier pause risk (an issue documented in the portfolio's own blog post `when-production-breaks-and-nothing-changed-paused-free-tier-database`!).
3. **Node.js Dependencies (`package.json`):**
   - Only **1 new runtime dependency** required for GeoIP: `maxmind` (official/popular pure TypeScript/JS MMDB reader, zero native C++ addon compilation issues) or `mmdb-lib`.
   - No `next-intl` / `i18next` strictly needed if using typed lightweight dictionary helpers (keeping `package.json` dependency list minimal per `docs/ARCHITECTURE.md` §1!).

### 3.2 Environment Variables (New + Existing)
Existing variables from `.env.example` remain required (`ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD`, `CV_ACCESS_SECRET`, `DATABASE_URL`, `CV_CONTACT_*`, `RESEND_API_KEY`, `EMAIL_FROM`, `GITHUB_TOKEN`, `NEXT_PUBLIC_GA_ID`).
New self-hosted / multilingual variables:
- `GEOIP_DB_PATH=/var/lib/GeoIP/GeoLite2-Country.mmdb` (optional in local dev; if absent, GeoIP lookup safely returns `null`)
- `TRUSTED_PROXY_IPS=127.0.0.1,::1` (documents/enforces proxy IP header trust boundary)
- `ENABLE_UPGRADE_INSECURE_REQUESTS=true` (replaces `process.env.VERCEL` check in `next.config.ts`)
- `PORT=3105` (or chosen loopback port for `rukon-portfolio.service`)

---

## 4. Compatibility & Migration Blockers Identified

1. **`next.config.ts` `process.env.VERCEL` Check (Line 39):**
   Currently, `upgrade-insecure-requests` in CSP is omitted unless `process.env.VERCEL` is set. Self-hosting behind Cloudflare HTTPS must enable it when served via HTTPS in production (`NODE_ENV === "production"` and not plain HTTP localhost).
2. **`src/lib/db/client.ts` Pool Size (`max: 3`):**
   Designed for serverless multi-instance concurrency. On a single long-lived Ubuntu Node process, `max: 3` still works fine for low-to-medium traffic, though `max: 10` is safe and prevents pool queuing during parallel `Promise.all` admin/SSR queries.
3. **`src/lib/rate-limit.ts` & `src/lib/request-origin.ts`:**
   - `clientAddress()` trusts `x-real-ip` / `x-forwarded-for`. Safe **only** when Nginx overwrites both from `$remote_addr` (`CF-Connecting-IP`).
   - `allowedOrigins()` checks `x-forwarded-host` and `x-forwarded-proto`; Nginx must explicitly set `X-Forwarded-Proto https` and `X-Forwarded-Host $host` (and reject unknown `Host` headers via `server_name www.rukon.dev rukon.dev;`!).
4. **`vercel-build` & Cron/Revalidation:**
   - On Vercel, `revalidate = 3600` (hourly blog schedule and GitHub heatmap) is handled by Vercel's Data Cache; on self-hosted `next start`, Next.js uses its filesystem `.next/cache` automatically across a single Node process (no external Redis needed for single-server deployment).
   - Migrations (`npm run db:migrate`) must be run explicitly in the self-hosted deploy script before restarting `rukon-portfolio.service`.
5. **Apex (`rukon.dev`) -> `www.rukon.dev` Redirect:**
   - Currently handled on Vercel (`site.canonicalHost = "www.rukon.dev"`). On self-hosted Cloudflare/Nginx, configure a Cloudflare Redirect Rule (or Nginx `server_name rukon.dev; return 308 https://www.rukon.dev$request_uri;`) so apex-to-www remains a single 308 hop.
6. **Zero-Downtime Deploys & Backups:**
   - Build in a staging/release directory or run `next build` safely, run `npm run db:migrate`, restart systemd service, and run `npm run check:site` + `npm run check:functions`.
   - Daily `pg_dump --format=custom` cron job encrypted/stored off-host + `/etc/nginx/sites-available/rukon.dev` + `/var/lib/GeoIP/` timer + private `private/media/` assets backup.

---

## 5. Hosting Comparison: Vercel vs. Self-Hosted Ubuntu

| Dimension | Current (Vercel) | Proposed (Self-Hosted Ubuntu) |
| --- | --- | --- |
| GeoIP Country Detection | External API or Vercel `x-vercel-ip-country` header (vendor lock-in) | Local `GeoLite2-Country.mmdb` (~0.05 ms, $0/month, zero external calls) |
| Caching | Vercel Edge CDN + ISR | Cloudflare Edge CDN (static assets + localized HTML) + Nginx + Next.js `.next/cache` |
| Database Latency | Remote TCP/TLS to managed Postgres | Local loopback Unix socket / Docker Postgres 17 (<1 ms) |
| Deployment | Git push -> Vercel build | Git pull -> `npm ci` -> `db:migrate` -> `next build` -> `systemctl restart` |
| Cost | Vercel limits / DB sleep limits on free tiers | $0 extra software cost (existing Ubuntu host + Cloudflare Tunnel + free GeoLite2) |
| Operational Responsibility | Managed by Vercel | Owner manages OS updates, systemd, backups, `geoipupdate`, and deploy script |
