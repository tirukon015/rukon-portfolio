# Security & Performance Assessment

---

## 1. Administrative & Routing Security Audit

### 1.1 Authentication & Authorization
- **Admin Gate:** Every `/admin/*` page and `/api/admin/*` route must verify `verifyAdminSession(cookie)` against PostgreSQL `admin_sessions` (constant-time HMAC check + DB row existence + expiry).
- **No Unauthenticated Config Exposure:** Country-to-language mapping rules, disabled languages, audit logs, and GeoIP file diagnostics must **only** be returned by authenticated `/api/admin/i18n*` endpoints. Public visitors receive only the resolved locale redirect (on `/`) and the list of **enabled** language labels for `<LanguageSelector>`.
- **Note on `ADMIN_PASSWORD`:** `docs/SECURITY.md` §7 notes there is one admin password with no 2FA. This remains acceptable if a strong unique password is used, backed by the existing DB rate limiter (`5 failures / 15 min` per IP, `60 / 15 min` global).

### 1.2 CSRF, Origin & Cookie Security
- All mutating admin endpoints (`/api/admin/i18n/*`) must require `isSameOrigin(request, "strict")` (`src/lib/request-origin.ts`) and reject GET mutations.
- Visitor locale cookie (`portfolio_locale`):
  - Stores only a tiny validated enum (`"en" | "de" | "ms" | "bn"`).
  - Not a security token, so it may be set with `SameSite=Lax; Path=/; Max-Age=31536000; Secure` (in production).
  - Server always validates the cookie value against the live `enabled` languages list before using it; an unrecognized or disabled cookie value is ignored safely.
  - **Privacy / GDPR note (Germany target market):** Storing a purely functional user-selected language preference cookie (`portfolio_locale`) when the user clicks the language switcher is generally classified as strictly necessary/functional under EU/German TTDSG §25(2) Nr. 2. However, **GA4 (`_ga` cookies)** is already active on public pages (`docs/SECURITY.md` §7 notes there is currently no cookie-consent banner). Because Germany (`DE`) is now a primary target market, the owner should evaluate GDPR/TTDSG cookie consent for GA4 separately (see [RISKS_AND_DECISIONS.md](RISKS_AND_DECISIONS.md)).

### 1.3 Configuration Validation & Database Integrity
- Reject unknown locale codes, malformed ISO-2 country codes, or empty payloads with `400`.
- Enforce database `CHECK` constraints and foreign keys so invalid states (e.g., mapping a country to an unconfigured language, or setting `global_fallback_locale` to a disabled language) are rejected by PostgreSQL even if application code has a bug.
- Wrap multi-step updates (e.g., updating config + inserting `i18n_audit_logs`) inside `db.transaction(...)` (`src/lib/db/client.ts`).

### 1.4 Spoofed Header & Proxy Bypass Prevention
- Never read `X-Forwarded-For` blindly in `src/proxy.ts` or `src/lib/geo/client-ip.ts`.
- Bind Nginx and Next.js strictly to `127.0.0.1` so attackers cannot reach Next.js directly and forge `CF-Connecting-IP` or `X-Real-IP`.
- Configure Nginx to strip/overwrite `X-Real-IP` and `X-Forwarded-For` with `$remote_addr` resolved via `set_real_ip_from 127.0.0.1; real_ip_header CF-Connecting-IP;`.

### 1.5 Confidentiality Leak Prevention Across Locales
- `src/lib/confidentiality/projector.ts` uses English-only regexes.
- Translations must **only** be produced from sanitized public English exports, and `npm test` + `scripts/check-site.mjs` must verify every localized route and JS chunk contains zero confidential entity names or original slugs from `src/lib/confidentiality/registry.ts`.

---

## 2. Performance & Reliability Impact

### 2.1 GeoIP Lookup Overhead
- **Local MMDB lookup (`maxmind` / `mmdb-lib`):** In-memory / buffered binary tree lookup takes **~0.02–0.1 ms** per request with zero network I/O.
- **Scope:** Executed **only** on unprefixed entry requests (`/` without a saved preference cookie when auto-detection is enabled). Explicit `/{locale}/...` routes perform **zero** GeoIP lookups!

### 2.2 Middleware / Proxy Routing & Caching Impact
- **Preserving Static/ISR Caching:** Keep `src/proxy.ts` matcher excluded from anonymous visits to `/en/*`, `/de/*`, `/ms/*`, `/bn/*`, `/_next/*`, `/api/*`, and static files.
- **Root `/` Caching Rule:** `/` must return `Cache-Control: private, no-store` on the `307` redirect response so neither Cloudflare nor Nginx caches one country's redirect for another visitor.
- **Localized Pages Caching:** `/en/...`, `/de/...`, `/ms/...`, `/bn/...` are prerendered or ISR-cached (`revalidate = 3600` for blog pages), achieving the same ~1.1–1.2 s local LCP measured in `docs/SEO_AUDIT.md` §4.

### 2.3 Database Config Reads & Caching
- Keep an in-process memory cache (`30s` TTL) of `{ settings, enabledLanguages, countryMap }` inside `src/lib/i18n/config-store.ts`, invalidated immediately on admin save.
- Result: **0 DB queries** on normal localized page renders, and **at most 1 lightweight query every 30s** for `/` root routing.
- **Resilience:** If PostgreSQL restarts or is unreachable, `config-store.ts` serves the last-known-good cached config (or default `en` fallback) rather than failing `/` with a `500` or `503`.

### 2.4 Translation Bundle Size, Build Time & Sitemap Scale
- **Client Bundle Protection:** Keep all large translation files (`projects`, `experience`, `posts`) strictly `server-only`. Client components (`Header`, `LanguageSelector`, `Contact`, `WorkFilter`, `CVAccess`) receive only the active locale's small UI dictionary (~3–8 KB gzipped) as props or import only the active locale's UI subset.
- **Build Time Impact:** Expanding from 229 pages to up to 916 pages (when all 183 posts × 4 languages are translated) increases `next build` static generation time roughly 3–4× (from ~10–20s to ~40–80s). Mitigation: incremental translation rollout + avoiding dynamic per-post heavy computation during SSG.
- **Sitemap Generation:** Generating up to 916 URLs with `alternates` in `src/app/sitemap.ts` takes <50 ms in Node.js and outputs ~150–250 KB XML (well within 50 MB / 50,000 URL limits).
