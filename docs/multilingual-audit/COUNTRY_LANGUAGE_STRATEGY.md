# Country Detection & Routing Strategy

This document designs the server-side country detection pipeline, trusted visitor IP extraction, and SEO-safe routing priority for `rukon.dev` on the self-hosted Ubuntu infrastructure.

---

## 1. Trusted Visitor IP Chain (Never Trust Arbitrary Headers)

### 1.1 Current Reality on This Server
Inspection of `/etc/nginx/sites-available/gpm.neksdev.tech` and running system processes confirms the exact ingress topology already used on this Ubuntu host:

```text
Visitor Browser
   │  HTTPS (DNS + Edge Proxy)
   ▼
Cloudflare Edge  (sets CF-Connecting-IP, CF-IPCountry)
   │  Encrypted Argo Tunnel
   ▼
cloudflared daemon (on Ubuntu host, connects to loopback)
   │  HTTP from 127.0.0.1 / ::1
   ▼
Nginx (127.0.0.1:<port>)
   │  HTTP proxy_pass to 127.0.0.1:<next_port>
   ▼
Next.js Server (src/proxy.ts & API routes)
```

### 1.2 Why Current `clientAddress()` Is Insufficient for GeoIP
In `src/lib/rate-limit.ts` (lines 129–135), `clientAddress()` reads:
`request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown"`.
Its own comment notes: *"On Vercel the platform sets these headers itself and discards what the client sent... Anywhere else they are only a best effort"*.

On a self-hosted server:
- If Next.js were ever queried directly or if Nginx appended to `X-Forwarded-For` instead of overwriting it, a visitor could spoof `X-Forwarded-For: 1.2.3.4` to fake their country or bypass rate limits.

### 1.3 Hardened Trusted Proxy Design
1. **Network isolation:** Next.js binds strictly to `127.0.0.1:<app_port>`, and Nginx binds strictly to `127.0.0.1:<vhost_port>` (or only accepts `cloudflared` loopback traffic), matching `gpm.neksdev.tech`. Nothing is exposed directly to the public internet bypassing Cloudflare.
2. **Nginx `ngx_http_realip_module`:** Configure the `rukon.dev` Nginx server block identically to the proven server pattern:
   ```nginx
   set_real_ip_from 127.0.0.1;
   set_real_ip_from ::1;
   real_ip_header CF-Connecting-IP;
   ```
   Nginx replaces `$remote_addr` with the Cloudflare-supplied `CF-Connecting-IP` **only** when the TCP connection originates from loopback `cloudflared`.
3. **Header sanitization at Nginx -> Next.js boundary:**
   ```nginx
   proxy_set_header X-Real-IP $remote_addr;
   proxy_set_header X-Forwarded-For $remote_addr;
   proxy_set_header X-Forwarded-Proto https;
   proxy_set_header X-Forwarded-Host $host;
   ```
   Using `$remote_addr` (already resolved by `realip` module) **overwrites** any client-forged `X-Real-IP` or `X-Forwarded-For` before Next.js sees the request.
4. **In Next.js (`src/lib/geo/client-ip.ts`):**
   - Read `x-real-ip` first (trusted because Nginx overwrites it unconditionally from `$remote_addr`), with IPv4/IPv6 syntax validation and rejection of private/loopback/link-local ranges (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `::1`, `fc00::/7`) for GeoIP lookup.
   - Do **not** rely on `CF-IPCountry` header as the primary mechanism, fulfilling the requirement for a self-hosted local MaxMind GeoLite2 database with zero vendor header lock-in.

---

## 2. Local MaxMind GeoLite2 Country Detection

### 2.1 Why Node-Level MaxMind Lookup Is Recommended Over Nginx GeoIP2 Module
Checked on this Ubuntu server:
- `libmaxminddb0` (`1.12.2-1build2`) is installed, **but** `libnginx-mod-http-geoip2` is **not** installed.
- Reading `/var/lib/GeoIP/GeoLite2-Country.mmdb` directly inside Next.js Node runtime (via the lightweight pure-JS/TS `maxmind` or `mmdb-lib` reader package) keeps all detection logic portable, unit-testable in CI without Nginx, and free of extra Nginx dynamic module dependencies.
- Alternative (Nginx `ngx_http_geoip2_module` passing `X-Country-Code`) remains compatible if ever needed later, because Next.js can isolate IP->country resolution behind a single `resolveVisitorCountry(ip)` service.

### 2.2 Operational Details
- **Database file:** MaxMind **GeoLite2-Country.mmdb** (~6 MB binary MMDB). Free license key from MaxMind; zero per-request API cost; zero external runtime network calls.
- **Storage path:** `/var/lib/GeoIP/GeoLite2-Country.mmdb` (configurable via `GEOIP_DB_PATH` env var).
- **Reader lifecycle:** Opened once per Node process as a singleton (`mmdb` reader with `watchForUpdates` or periodic mtime check) so weekly `geoipupdate` refreshes take effect without restarting Next.js.
- **Fail-safe behavior:** If `GEOIP_DB_PATH` is unset, missing, unreadable, or the IP is private/unknown (e.g., local dev `127.0.0.1`), `resolveVisitorCountry()` returns `null` cleanly and routing falls through to Step 4 (Global Fallback Language). Never throws a 500.

---

## 3. Routing Priority & Decision Matrix

### 3.1 Strict 4-Step Resolution Order
For any incoming page request:

| Priority | Source | Condition | Outcome |
| --- | --- | --- | --- |
| **1** | **Explicit Locale URL** (`/en/...`, `/de/...`, `/ms/...`, `/bn/...`) | First path segment is an enabled locale | Serve that exact locale immediately. **Never** redirect based on IP, cookie, or `Accept-Language`. |
| **2** | **Saved Manual Preference** (`portfolio_locale` cookie) | Admin setting `visitor_preference_enabled = true` AND cookie value is an enabled locale | On unprefixed entry (`/` or legacy unprefixed path), redirect once (`307`) to `/{cookieLocale}{path}`. |
| **3** | **Admin Country Mapping** (PostgreSQL `country_language_mappings`) | Admin setting `auto_detection_enabled = true` AND detected ISO-2 country has an enabled mapping to an enabled language | On unprefixed entry (`/`), redirect once (`307`) to `/{mappedLocale}`. |
| **4** | **Admin Global Fallback** (PostgreSQL `i18n_settings.global_fallback_locale`, default `en`) | All other cases (detection off, unmapped country, unknown/private IP, DB unreachable) | On unprefixed entry (`/`), redirect once (`307`) to `/{fallbackLocale}` (or serve `/en`). |

### 3.2 Explicit Non-Overrides
- `Accept-Language` browser header is **ignored** during country/fallback resolution so it never overrides administrator country mapping.
- Changing browser language or travelling to another country **never** overrides an explicit `/de/...` or `/bn/...` URL, and never overrides a visitor's saved `portfolio_locale` cookie when saved preferences are enabled.

### 3.3 Preventing Redirect Loops & Repeated Redirects
- Redirects happen **only** on unprefixed entry routes (e.g., `/`, or legacy unprefixed aliases), **never** on `/{locale}/...` routes.
- Because the redirect target always begins with a valid enabled `/{locale}` prefix, the subsequent request hits Priority 1 (Explicit Locale URL) and terminates in **at most 1 hop**.
- Switching language via the header selector navigates directly to `/{newLocale}{currentSubpath}` AND (if enabled) updates `portfolio_locale` cookie via client cookie / API so future visits to `/` remember the choice.

---

## 4. Interaction With `src/proxy.ts`, Caching, and SEO First-Visit Routing

### 4.1 Keeping Static Caching Intact (`app/(site)` vs `app/private`)
Currently, `src/proxy.ts` has a `has: [{ type: "cookie", key: "portfolio_auth_session" }, ...]` matcher so it **does not execute** on anonymous visits to cached pages.

If we ran GeoIP + DB config checks on every `/en/blog/...` request, every public page would turn dynamic! Instead:

1. **Unprefixed `/` (and legacy unprefixed paths):** Matched by `src/proxy.ts` (or a dedicated root route handler) **only when the path has no locale prefix**.
   - Performs fast Priority 2 -> 3 -> 4 resolution using cached in-memory i18n settings + local GeoIP MMDB.
   - Issues `307 Temporary Redirect` to `/{resolvedLocale}...` with:
     `Cache-Control: private, no-store, max-age=0`
     `Vary: Cookie`
   - Crucially, `private, no-store` prevents Cloudflare Edge or Nginx from caching a German visitor's `-> /de` redirect and serving it to a Malaysian visitor!
2. **Prefixed `/{locale}/...` routes (anonymous):**
   - When the visitor carries NO `portfolio_auth_session` / `portfolio_admin_session` cookie, `src/proxy.ts` does **not** run at all!
   - Pages under `src/app/[locale]/(site)/...` remain 100% static/ISR-cached and served at full speed by Nginx/Cloudflare.
3. **Prefixed `/{locale}/...` routes (signed-in session):**
   - `src/proxy.ts` rewrites `/{locale}/...` -> `/{locale}/private/...` when a session cookie is present (updating `sessionRouteFor()` in `src/lib/access/session-routing.ts` to strip/preserve the `/{locale}` prefix).

### 4.2 SEO-Friendly First-Visit Routing (Crawlers & Bots)
- **Why `307` on `/` instead of `301`/`308`:** Country-dependent redirects must never use permanent `301`/`308` status codes; search engines would cache one country's target URL as permanently replacing `/`.
- **How Google discovers all languages regardless of IP:**
  - `sitemap.xml` lists all localized URLs (`/en/...`, `/de/...`, `/ms/...`, `/bn/...`) with `xhtml:link rel="alternate" hreflang="..."`.
  - Every localized page includes `<link rel="alternate" hreflang="...">` for all available translations + `hreflang="x-default"` pointing to `https://www.rukon.dev/en/...` (the canonical English equivalent).
  - The header language switcher uses standard `<a href="/de/...">` / `<Link href="/de/...">` crawlable links (or menu links with real `href` attributes), enabling crawlers to follow every locale directly from any page.
- **Crawler behavior on `/`:** Googlebot typically crawls from US IPs. If `/` returns `307 -> /en` (assuming US maps to fallback `en`), Googlebot immediately lands on `/en` (`200 OK`, self-canonical `/en`, `hreflang` links to `de`, `ms`, `bn`, `x-default` -> `/en`). Even better: known search engine bots should never be served an unexpected non-canonical redirect loop, and `/en` serves `200 OK` directly with zero redirect.
- **Legacy already-indexed English URLs (`/work/...`, `/blog/...`, `/cv`):** See [SEO_IMPACT_REPORT.md](SEO_IMPACT_REPORT.md) §5 for migrating existing unprefixed URLs via `301`/`308` permanent redirects to `/en/...` vs. keeping English unprefixed (explicit owner decision required).
