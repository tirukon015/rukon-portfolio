# Visitor Routing & Self-Hosted GeoIP Design

This document defines the complete visitor resolution order, trusted IP extraction chain, local MaxMind GeoLite2 integration, and interaction with `src/proxy.ts` and Next.js dual-tree caching.

---

## 1. Exact Visitor Language Resolution Priority

Resolution runs in strict order:

1. **Explicit Locale URL (`/{locale}/...`)**
   - If the URL path begins with an enabled locale (`/en`, `/de`, `/ms`, `/bn` or `/en/...`, etc.), **always serve that locale**.
   - Never redirect based on IP, saved preference cookie, or `Accept-Language`.
   - If the URL begins with a *disabled* locale (e.g., `/de/...` while `de` is disabled in Admin), redirect (`307`) to the resolved fallback locale's equivalent path (or `/en/...`) with `Cache-Control: private, no-store` so visitors never hit half-published routes.
2. **Previously Saved Manual Preference (`portfolio_locale` cookie)** *(evaluated on unprefixed `/` only)*
   - Checked **only** if `i18n_settings.visitor_preference_enabled === true`.
   - Cookie value must match a currently `enabled` language in `supported_languages`.
   - If valid, redirect once (`307`) to `/{cookieLocale}`.
3. **Administrator-Configured Country Mapping** *(evaluated on unprefixed `/` only)*
   - Checked **only** if `i18n_settings.auto_detection_enabled === true`.
   - Extract trusted visitor IP -> lookup ISO-2 country code in local `GeoLite2-Country.mmdb`.
   - Look up `country_code` in cached `country_language_mappings` where `mapping.enabled === true` AND `targetLanguage.enabled === true`.
   - If matched, redirect once (`307`) to `/{mappedLocale}`.
4. **Administrator-Configured Global Fallback Language** *(evaluated on unprefixed `/` only)*
   - Used whenever auto-detection is disabled, IP is private/unknown, GeoIP file is missing, country has no active mapping, or mapped language is disabled.
   - Redirect once (`307`) to `/{global_fallback_locale}` (default `en`).

### Non-Override Rules
- Browser `Accept-Language` header is **never** consulted to override administrator country mappings or global fallback.
- Country detection **never** overrides an explicit `/en/`, `/de/`, `/ms/`, or `/bn/` URL.
- Redirects happen **only** on unprefixed entry paths (`/` -> 1 hop to `/{locale}`), preventing redirect loops.

---

## 2. Concrete Resolution Scenarios (Using Initial Seed: `DE -> de`, `MY -> ms`, `BD -> en`, Fallback `en`)

*(Assumes all 4 languages are enabled in Admin, `auto_detection_enabled = true`, `visitor_preference_enabled = true`.)*

| Scenario | URL Requested | Saved Cookie | Detected Country | Browser `Accept-Language` | Result |
| --- | --- | --- | --- | --- | --- |
| **1. First-time visitor from Germany** | `https://www.rukon.dev/` | None | `DE` | `en-US,en;q=0.9` *(ignored)* | `307` -> `/de` (`Cache-Control: private, no-store`) |
| **2. First-time visitor from Malaysia** | `https://www.rukon.dev/` | None | `MY` | `en-GB` *(ignored)* | `307` -> `/ms` (`Cache-Control: private, no-store`) |
| **3. First-time visitor from Bangladesh** | `https://www.rukon.dev/` | None | `BD` | `bn-BD,bn;q=0.9` *(ignored)* | `307` -> `/en` (admin mapped `BD -> en`; browser `bn` does NOT override) |
| **4. Visitor from unmapped country (e.g., US / SG / JP)** | `https://www.rukon.dev/` | None | `US` (not in table) | `de-DE` *(ignored)* | `307` -> `/en` (global fallback) |
| **5. Visitor manually selects English while in Germany** | Clicks `English` in Header on `/de/work` -> next visit to `/` | `portfolio_locale=en` | `DE` | `de-DE` | Switch navigates directly to `/en/work` & sets `portfolio_locale=en`. Next visit to `/` -> `307` to `/en` (Priority 2 beats Priority 3 `DE -> de`). |
| **6. Visitor opens explicit `/de/` URL from Bangladesh** | `https://www.rukon.dev/de/work/rpoms` | `portfolio_locale=en` (or none) | `BD` | `en-US` | Serves `/de/work/rpoms` (`200 OK`) directly. Priority 1 beats cookie and country detection. Cookie is NOT overwritten unless user clicks the selector. |
| **7. Admin turns off `visitor_preference_enabled`** | `https://www.rukon.dev/` | `portfolio_locale=en` | `DE` | Any | Cookie ignored -> Priority 3 applies -> `307` -> `/de`. |
| **8. Admin turns off `auto_detection_enabled`** | `https://www.rukon.dev/` | None | `DE` | Any | GeoIP skipped -> Priority 4 applies -> `307` -> `/en` (global fallback). |

---

## 3. Trusted IP Extraction & GeoLite2 Pipeline (Self-Hosted Ubuntu)

### 3.1 Ingress & Header Sanitization
Confirmed against `/etc/nginx/sites-available/gpm.neksdev.tech` on this Ubuntu host:

```text
Browser ──HTTPS──► Cloudflare Edge (sets CF-Connecting-IP)
        ──Tunnel──► cloudflared (127.0.0.1)
        ──HTTP────► Nginx (127.0.0.1:<vhost_port>)
        ──HTTP────► Next.js (127.0.0.1:<app_port>)
```

In `/etc/nginx/sites-available/rukon.dev`:
```nginx
server {
    listen 127.0.0.1:3106;
    server_name www.rukon.dev rukon.dev;

    # Trust Cloudflare Tunnel on loopback ONLY
    set_real_ip_from 127.0.0.1;
    set_real_ip_from ::1;
    real_ip_header CF-Connecting-IP;

    location / {
        proxy_pass http://127.0.0.1:3105;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        # Unconditionally overwrite client-supplied forwarding headers with trusted $remote_addr
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-Host $host;
    }
}
```

### 3.2 Next.js IP & GeoIP Modules
- **`src/lib/geo/client-ip.ts`:**
  - Reads `x-real-ip` (which Nginx overwrote from `$remote_addr`). Falls back to the **last** trusted hop only if running behind a single local dev proxy, rejecting malformed strings and private/loopback/link-local/CGNAT IPs (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `::1`, `fc00::/7`, `fe80::/10`).
  - Also shared by `clientAddress()` in `src/lib/rate-limit.ts` so brute-force rate limiting uses the same verified IP.
- **`src/lib/geo/country-lookup.ts`:**
  - Uses `maxmind` (pure Node reader, zero native addons) reading `process.env.GEOIP_DB_PATH || "/var/lib/GeoIP/GeoLite2-Country.mmdb"`.
  - Singleton cached reader (`watchForUpdates: true` or periodic mtime reload) so weekly `geoipupdate` refreshes load automatically with zero downtime.
  - Fails soft to `null` if the file is absent or IP is invalid/private.
  - Zero external HTTP calls at request time.

---

## 4. Integration With `src/proxy.ts` & Dual-Tree Caching

Currently, `src/proxy.ts` runs **only** when `portfolio_auth_session` or `portfolio_admin_session` cookies exist, keeping public `(site)` pages statically cached.

### Updated Proxy Architecture
Extend `src/proxy.ts` `config.matcher` cleanly without losing static caching on `/[locale]/...`:
1. **Unprefixed Entry & Legacy Paths** (`/` and `/work`, `/blog`, `/cv`, `/access` without a locale prefix):
   - `/` -> Run Priority 2->3->4 resolver -> `307` to `/{locale}` with `Cache-Control: private, no-store, max-age=0` and `Vary: Cookie`.
   - Legacy `/work/*`, `/blog/*`, `/cv`, `/access` -> `308 Permanent Redirect` to `/en/...` (handled in `next.config.ts` or `proxy.ts`).
2. **Prefixed Anonymous Page Requests** (`/{locale}/...` without session cookies):
   - Excluded from `proxy.ts` matcher! Served straight from Next.js static/ISR cache (`Cache-Control` public) with **zero proxy execution and zero GeoIP/DB overhead**.
3. **Prefixed Signed-In Page Requests** (`/{locale}/...` **with** `portfolio_auth_session` or `portfolio_admin_session`):
   - `sessionRouteFor(pathname, hasSessionCookie)` rewrites `/{locale}/work/rpoms` -> `/{locale}/private/work/rpoms` with `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`.
   - Direct requests to `/private*` or `/{locale}/private*` continue returning 404 (`/_private-route-not-found`).
4. **System/Asset Paths (`/api/*`, `/admin/*`, `/_next/*`, files with extensions like `/sitemap.xml`, `/robots.txt`, `/feed.xml`):**
   - Never geo-redirected; always pass directly.
