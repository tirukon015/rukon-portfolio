# Evidence Classification, Risks & Decisions Requiring Approval

---

## 1. Evidence Classification Summary

### Verified Existing Functionality (Inspected Directly)
- Next.js `16.4.6` App Router, React `19.2.8`, TypeScript `5`, Tailwind CSS v4, `pg` `8.23.1`, `@next/third-parties` `16.4.6`, `next-themes` `0.4.6`, `lucide-react` `1.34.0`.
- Dual-tree confidentiality architecture (`app/(site)/` static public vs `app/private/` dynamic session-verified, rewritten by `src/proxy.ts` via `sessionRouteFor()`).
- Typed TS content modules (`16` public projects / `17` total, `183` published articles, `6` blog categories, `4` project categories).
- PostgreSQL operational schema (`db/migrations/001_initial.sql`: `access_requests`, `access_audit_logs`, `cv_access_requests`, `admin_sessions`, `rate_limits`, `private_documents`) + checksummed forward-only migration runner (`scripts/db-migrate.mjs`).
- Admin authentication (`ADMIN_PASSWORD`, `ADMIN_SECRET`, `admin_sessions`, DB rate limits, strict `Origin` check).
- Single-language SEO baseline (`229` sitemap URLs, self-canonicals, `@graph` JSON-LD, `robots.ts`, `X-Robots-Tag` headers).
- Existing translation governance files (`CLAUDE.md`, `CLAUDE_LANGUAGE_POLICY.md`, `docs/translation/README.md`, `docs/translation/TRANSLATION_HANDOVER.md`).
- Ubuntu 26.04.1 LTS host with Node `v22.24.0`, Nginx `1.28.3` (using `CF-Connecting-IP` `set_real_ip_from 127.0.0.1` pattern in `gpm.neksdev.tech`), `cloudflared` `2026.12.0`, `libmaxminddb0` `1.12.2`, and Docker Postgres 17/16 containers for other projects.

### Missing Functionality (Confirmed Absent)
- All i18n routing (`[locale]`), locale dictionaries, translated content (`de`, `ms`, `bn`), and `<LanguageSelector>` UI.
- `hreflang` / `x-default` annotations and multilingual sitemap entries.
- PostgreSQL tables and Admin UI for *Language & Regional Settings*.
- GeoLite2 `.mmdb` database file, `maxmind` Node package, `geoipupdate` timer, and trusted-IP GeoIP resolver.
- `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md` and `scripts/check-translations.mjs`.
- Self-hosted Nginx vhost, systemd service, `.env.local`/`.env.production`, and dedicated PostgreSQL database for `rukon.dev` on this Ubuntu host.

### Proposed Functionality (Blueprint Designs)
- `src/app/[locale]/` dual-tree integration, typed UI/content overlay system, and graceful untranslated fallback (`noindex` + canonical to `/en/`).
- `db/migrations/002_i18n_settings.sql` + `/admin/language-settings` + `/api/admin/i18n/*` + 30s TTL in-memory cache with instant invalidation.
- Local MaxMind `GeoLite2-Country.mmdb` + Nginx `real_ip_header CF-Connecting-IP` + `307` (`Cache-Control: private, no-store`) root `/` resolver.
- Self-hosted Ubuntu deployment topology behind `cloudflared` + Nginx + dedicated Postgres 17.

### Unverified Assumptions (Cannot Be Confirmed From Local Repo/Host)
1. **Google Search Console Status:** `docs/SEARCH_CONSOLE.md` §8 marks all 8 verification rows `Not verified`; actual current indexing count on Google is unknown.
2. **Current Production Database Location:** No `.env` or `.env.local` exists in `/data/projects/rukon-portfolio`, and systemd `postgresql` is inactive on this host; where `rukon.dev`'s live production PostgreSQL (Neon/Supabase/other) currently resides is not recorded in git.
3. **Cloudflare Dashboard Settings:** Cannot inspect Cloudflare DNS, SSL/TLS mode, Edge Cache rules, or Tunnel ingress routes remotely (only local `cloudflared` daemon status and `/etc/cloudflared/token` presence were verified).
4. **MaxMind Account:** Whether the owner already has a free MaxMind license key for GeoLite2-Country downloads is unverified.

---

## 2. Key Technical & Operational Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| **SEO Equity Loss on `/` -> `/en/` Migration** | Changing English URLs from `/work/...` and `/blog/...` to `/en/work/...` without proper redirects causes 404s or temporary ranking drops. | Issue `308 Permanent Redirect` for all legacy unprefixed subpaths (`/work/*`, `/blog/*`, `/cv`) -> `/en/*`, keep `x-default` -> `/en`, and submit updated `sitemap.xml` in Search Console. |
| **Confidentiality Leakage in Translations** | `src/lib/confidentiality/projector.ts` only matches English patterns; translating from raw `allProjects`/`masterExperience` or `allPosts` could expose NDA entities in German/Malay/Bangla. | Translate **only** from public English projections (`projects`, `publicExperience`, `publishedPosts()`) and extend `scripts/check-site.mjs` + `npm test` to assert zero confidential terms across every locale route and JS chunk. |
| **Cloudflare Caching Geo-Redirect on `/`** | If Cloudflare or Nginx caches `/` `307 -> /de`, Malaysian/US visitors get routed to German. | Return `Cache-Control: private, no-store, max-age=0` and `Vary: Cookie` on `/` redirects, and ensure no Cloudflare Page/Cache Rule overrides origin `Cache-Control` on `/`. |
| **`next.config.ts` `VERCEL` Flag Gap** | Line 39 disables `upgrade-insecure-requests` outside Vercel. | Update `next.config.ts` to enable it in self-hosted HTTPS production before Phase 10 cutover. |
| **Bangla Typography & Broken TOC Anchors** | `Geist` lacks Bengali glyphs; `headingId()` strips non-ASCII characters (empty `#` anchors); `splitSentences()` ignores Bengali `।`. | Bundle `Noto_Sans_Bengali` via `next/font/google`, make `headingId()` Unicode/index-safe, add `।` to `splitSentences()`, and verify with `check:browser` at 320px–1920px. |
| **German Text Expansion Breaking Layout/SEO** | German copy is 15–30% longer than English, risking `<title>` (>60 chars), meta descriptions (>160 chars), and button/nav wrapping. | Enforce length budgets in `scripts/check-translations.mjs`, keep header nav concise, and run Playwright overflow tests (`check:browser`) on German pages. |
| **Translation Volume (183 Posts + 16 Projects)** | Translating all 183 articles × 3 languages upfront delays launch by weeks/months. | Launch in waves: Wave 1 (core pages + flagship/featured projects) enables `de`, `ms`, `bn` cleanly while untranslated posts fall back gracefully with `noindex` + canonical to `/en/`. |
| **GDPR / TTDSG Cookie Compliance in Germany** | `docs/SECURITY.md` §7 notes GA4 sets `_ga` cookies with no consent banner; Germany (`DE`) has strict TTDSG/GDPR enforcement. | Separate compliance task recommended for owner before heavy German promotion: add consent-gated GA4 or cookieless analytics for EU/DE visitors. |

---

## 3. Decisions Requiring Owner Approval Before Phase 2

1. **Decision 1 — English URL Strategy (`rukon.dev/en/` vs. Unprefixed Root):**
   - `docs/translation/TRANSLATION_HANDOVER.md` §5.1 previously noted an unapproved draft keeping English unprefixed (`/`), whereas the master specification requests explicit `/en/`, `/de/`, `/ms/`, `/bn/` URLs.
   - **Recommendation:** Adopt `/en/`, `/de/`, `/ms/`, `/bn/` everywhere (matching your master specification), with `/` doing Priority 2->3->4 `307` first-visit routing and legacy `/work/*`, `/blog/*`, `/cv` issuing `308` permanent redirects to `/en/...`. **Confirm?**
2. **Decision 2 — Route Slugs (`/work`, `/#about`, `/#contact` vs. `/projects`, `/about`, `/contact`):**
   - The codebase uses `/work`, `/cv`, and homepage sections `/#about` & `/#contact` (with `/projects`, `/about`, `/contact`, `/resume` as `307` aliases in `next.config.ts`).
   - **Recommendation:** Keep `/{locale}/work`, `/{locale}/blog`, `/{locale}/cv`, and homepage sections `/{locale}/#about`, `/{locale}/#contact` (zero redesign), and add locale-prefixed aliases (`/:locale/projects -> /:locale/work`, `/:locale/about -> /:locale/#about`, `/:locale/contact -> /:locale/#contact`). **Confirm?**
3. **Decision 3 — Initial Country-to-Language Seed Defaults:**
   - All mappings will be editable in Admin without redeployment. Confirm initial seed values once `de`/`ms`/`bn` Wave 1 translations go live:
     - `DE` -> `de` (or `en` until `de` Wave 1 is approved)
     - `MY` -> `en` or `ms`?
     - `BD` -> `en` or `bn`?
     - Global fallback -> `en`
4. **Decision 4 — English `lang` Tag (`en` vs. `en-MY`):**
   - Currently `lang="en-MY"` and `og:locale="en_MY"`. Since you are targeting Germany and international clients, keeping `<html lang="en">` (or `en-MY` / `en-GB`) affects regional SEO targeting. **Recommendation:** Use `<html lang="en">` and `hreflang="en"` (plus `og:locale="en_US"` or `"en_GB"`) for broader international reach while keeping Cyberjaya/Malaysia facts in copy. **Confirm?**
5. **Decision 5 — PostgreSQL Hosting on Ubuntu Server:**
   - **Recommendation:** Provision a dedicated `postgres:17` instance/database for `rukon_portfolio` on the Ubuntu host (isolated from `neks-cloud` and `bbcare-staging`) and migrate any existing remote production rows via `pg_dump`/`pg_restore`. **Confirm?**
6. **Decision 6 — GA4 Cookie Consent for German (`DE`) Market:**
   - Confirm whether to keep GA4 as-is during initial rollout or add an EU/DE consent gate before marketing to Germany.
