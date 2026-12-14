# Phase 0 Architecture Decisions — `rukon.dev`

**Status:** Finalized Blueprint for Owner Sign-off (Phase 0)  
**Baseline:** `main` at commit `4153d1a` (plus uncommitted `CLAUDE.md`, `CLAUDE_LANGUAGE_POLICY.md`, `docs/CHANGELOG.md`, `docs/translation/`, `docs/multilingual-audit/`)  
**Constraint:** Planning-only specification. Zero code, database, infrastructure, or translation changes have been executed.

This document resolves the six core architectural decisions identified in the [Multilingual Audit](README.md) before Phase 1 implementation begins.

---

## Decision 1 — English URL Strategy

### Final Direction
Adopt explicit locale prefixes for **all four supported languages**, with English (`en`) as the canonical source-of-truth locale:

- English: `https://www.rukon.dev/en` (`/en/work`, `/en/blog`, `/en/cv`, `/en/access`)
- German: `https://www.rukon.dev/de` (`/de/work`, `/de/blog`, `/de/cv`, `/de/access`)
- Malay: `https://www.rukon.dev/ms` (`/ms/work`, `/ms/blog`, `/ms/cv`, `/ms/access`)
- Bangla: `https://www.rukon.dev/bn` (`/bn/work`, `/bn/blog`, `/bn/cv`, `/bn/access`)

### Compatibility & Legacy Redirects
Currently, `rukon.dev` serves English at unprefixed paths (`/`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/cv`, `/access`), generating 229 URLs in `src/app/sitemap.ts`.

1. **Root `/`:** Serves as the dynamic first-visit entry router (`307 Temporary Redirect` with `Cache-Control: private, no-store, max-age=0` and `Vary: Cookie`) resolving Priority 2 (saved preference) -> Priority 3 (admin country mapping) -> Priority 4 (admin global fallback). Never use `301`/`308` on `/` because the destination depends on visitor context.
2. **Legacy Unprefixed Content Paths:** Issue **`308 Permanent Redirect`** (preserving HTTP method and Search Console link equity) to `/en/...`:
   - `/work` -> `/en/work`
   - `/work/:path*` -> `/en/work/:path*`
   - `/blog` -> `/en/blog`
   - `/blog/:path*` -> `/en/blog/:path*`
   - `/cv` -> `/en/cv`
   - `/access` -> `/en/access` (keep `X-Robots-Tag: noindex`)
3. **Unprefixed Non-HTML & System Routes (Unchanged):**
   - `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md`, `/opengraph-image`, `/api/*`, `/admin/*` remain unprefixed at root so crawlers, AI tools, API clients, and owner sign-in do not break.
4. **Update Note for `docs/translation/TRANSLATION_HANDOVER.md`:** Once Phase 1 is approved and built, update §5.1 of `TRANSLATION_HANDOVER.md` (which currently lists unprefixed English as an unapproved draft idea) to reflect the approved `/en/`, `/de/`, `/ms/`, `/bn/` URL scheme.

---

## Decision 2 — Existing URL Structure & Localized Aliases

### Assessment of Current Routes vs. Example Slugs
Inspection of `next.config.ts` (`aliasRedirects`, lines 116–127) and `src/app/(site)/` shows:
- Canonical pages are `/work`, `/work/[slug]`, `/work/[slug]/case-study`, `/blog`, `/blog/page/[page]`, `/blog/category/[slug]`, `/blog/[slug]`, `/cv`, `/access`.
- About and Contact are homepage sections (`/#about`, `/#contact`), not standalone routes.
- `next.config.ts` already redirects `/about -> /#about`, `/contact -> /#contact`, `/projects -> /work`, `/projects/:slug -> /work/:slug`, `/resume -> /cv`, `/cv.pdf -> /cv`, `/articles -> /blog` as `307` aliases.

### Recommendation
1. **Preserve canonical content slugs** (`work`, `blog`, `cv`, `access`, plus project and article slugs) under every locale (`/en/work`, `/de/work`, `/de/work/rpoms`, `/ms/blog/...`, `/bn/cv`). Never translate URL slugs (`rpoms` stays `rpoms` in `de`, `ms`, `bn`), matching `TRANSLATION_HANDOVER.md` §5.2.
2. **Preserve homepage anchor sections** (`/{locale}/#about`, `/{locale}/#contact`) without redesigning the homepage into separate pages.
3. **Add locale-prefixed alias redirects (`307`) in `next.config.ts`** so intuitive URLs work cleanly in every language:
   - `/:locale/projects` -> `/:locale/work`
   - `/:locale/projects/:slug` -> `/:locale/work/:slug`
   - `/:locale/about` -> `/:locale/#about`
   - `/:locale/contact` -> `/:locale/#contact`
   - `/:locale/resume` -> `/:locale/cv`
   - `/:locale/articles` -> `/:locale/blog`
4. **Keep all 19 `permanentRedirects` in `next.config.ts` (lines 70–105)** pointing directly to `/en/work/...` and `/en/blog/...` in a single hop (avoiding 2-hop redirect chains!).

---

## Decision 3 — Initial Country-to-Language Mappings

### Initial Database Seed Configuration
The PostgreSQL migration (`db/migrations/002_i18n_settings.sql`) will seed the following **initial, administrator-mutable** values:

| Country | ISO 3166-1 Alpha-2 | Initial Assigned Language | Priority Pin | Editable/Removable in Admin? |
| --- | --- | --- | --- | --- |
| Germany | `DE` | German (`de`) | Yes | Yes (assign any enabled language or disable) |
| Malaysia | `MY` | Malay (`ms`) | Yes | Yes (assign any enabled language or disable) |
| Bangladesh | `BD` | English (`en`) | Yes | Yes (assign any enabled language or disable) |

### Operational Rollout Rule (Zero Hardcoding)
- **No permanent country-language rules in code:** Application code contains zero `if (country === "DE") return "de"` logic. All country rules live strictly in PostgreSQL `country_language_mappings`.
- **Safe Activation Guard:** If `de` or `ms` is disabled in `supported_languages` during early phases before Wave 1 translations exist, the resolver skips disabled languages and falls through cleanly to `global_fallback_locale` (`en`). Once German/Malay Wave 1 translations are complete, the owner enables `de` / `ms` in `/admin/language-settings` and the seeded mappings (`DE -> de`, `MY -> ms`) activate immediately without redeploying.

---

## Decision 4 — HTML Language Attributes (`lang`)

### Recommendation
Use primary ISO 639-1 language subtags matching each route's locale slug:

| Locale Route | `<html lang>` | JSON-LD `inLanguage` | Open Graph `og:locale` |
| --- | --- | --- | --- |
| `/en/...` | `en` | `"en"` | `"en_US"` (or `"en_GB"`) |
| `/de/...` | `de` | `"de"` | `"de_DE"` |
| `/ms/...` | `ms` | `"ms"` | `"ms_MY"` |
| `/bn/...` | `bn` | `"bn"` | `"bn_BD"` |

### Rationale (Why `en` Instead of `en-MY`)
- Currently `src/app/layout.tsx` and `src/lib/seo.ts` hardcode `en-MY` and `en_MY`.
- The portfolio now targets international clients—especially **Germany**—alongside Bangladesh (`BD -> en`) and global audiences. Using neutral `en` for `<html lang="en">`, `hreflang="en"`, and `inLanguage: "en"` avoids signaling to search engines that English pages are geo-restricted to Malaysia, while Cyberjaya/Malaysia biographical context remains accurately stated in page copy and `Person.address`.
- **Future regional variants:** If region-specific content differentiation (e.g., `de-AT`, `de-CH`, `en-DE`, `bn-IN`) is ever introduced later, `supported_languages.bcp47_tag` in PostgreSQL already stores the full BCP-47 tag per locale, so regional tags can be added without schema changes.

---

## Decision 5 — PostgreSQL Architecture

### Verified Host & Repository Baseline
- This Ubuntu `26.04.1` LTS host has **30 GiB RAM (25 GiB available)**, **12 CPU cores**, and **36 GiB free disk** on `/`.
- Currently, native `postgresql` is not installed/running (`dpkg -l | grep postgres` is empty), while Docker runs two project-specific containers: `neks-cloud-db-1` (`postgres:17-bookworm`) and `bbcare-staging-db-1` (`pgvector/pgvector:pg16`).
- `rukon-portfolio` uses `pg` `^8.23.1` with forward-only SQL migrations (`db/migrations/`).

### Recommendation: **Dedicated PostgreSQL 17 Instance for `rukon.dev`**
Provision a **dedicated `postgres:17` instance** (e.g., Docker container `rukon-portfolio-db` using `postgres:17-bookworm`, bound strictly to `127.0.0.1:5433:5432` or a dedicated Docker bridge network, with a named persistent volume) rather than sharing `neks-cloud-db-1` or `bbcare-staging-db-1`.

| Criterion | Dedicated PostgreSQL 17 (`rukon-portfolio-db`) | Sharing Existing Project DB Container |
| --- | --- | --- |
| **Fault & Maintenance Isolation** | Upgrades, restarts, or schema maintenance on `neks-cloud` or `bbcare` never affect `rukon.dev` (and vice versa). | Restarting or upgrading another app's DB container takes down `rukon.dev` admin/access/i18n. |
| **Security & Credential Blast Radius** | Separate PostgreSQL superuser/app role, separate volume, separate network. Zero cross-app access risk. | Shared cluster increases credential/extension/config blast radius. |
| **Backup & Restore** | Clean per-app `pg_dump --format=custom` of `rukon_portfolio` without touching unrelated apps. | Mixed cluster complicates maintenance/major version upgrades. |
| **Resource Overhead** | Idle Postgres 17 container consumes ~30–60 MB RAM on a host with 25 GiB free RAM—negligible (<0.25%). | Negligible savings (~40 MB). |
| **CI Alignment** | `.github/workflows/build.yml` already tests against `postgres:17`. | `bbcare` uses `pg16`; `neks-cloud` uses `pg17`. |

*(Fallback option: If the owner keeps an existing external managed PostgreSQL 14+ instance like Neon exclusively for `rukon.dev`, `DATABASE_URL` works identically—though local dedicated Postgres 17 eliminates external network latency and free-tier sleep pauses.)*

---

## Decision 6 — Cookie Consent, Analytics & Privacy (Germany / EU Readiness)

### Current Cookie & Storage Inventory (Verified)
1. `portfolio_auth_session` (`HttpOnly`, `SameSite=Lax`, 7–90d) — strictly necessary for visitor access session.
2. `portfolio_admin_session` (`HttpOnly`, `SameSite=Lax`, 24h) — strictly necessary for owner admin session.
3. `cv_access` (`HttpOnly`, `SameSite=Lax`, 12h) — strictly necessary for requested CV download grant.
4. `theme` (`localStorage` via `next-themes`) — purely functional UI preference.
5. **GA4 (`_ga`, `_ga_*`)** via `GoogleAnalytics` (`src/components/analytics/google-analytics.tsx`) — **non-essential analytics/tracking cookies**, currently loaded unconditionally in `app/(site)` without consent (`docs/SECURITY.md` §7).
6. **Proposed `portfolio_locale` cookie** (`SameSite=Lax`, 1y) — strictly necessary/functional cookie set **only** when visitor manually selects a language and `visitor_preference_enabled` is `true`.

### Recommendation for Germany (`DE`) / EU Compliance (GDPR & German TDDDG §25)
Under German TDDDG §25 (formerly TTDSG) and GDPR, non-essential analytics cookies (`_ga`) require prior opt-in consent, whereas strictly necessary cookies (`portfolio_auth_session`, `portfolio_admin_session`, `cv_access`, and user-requested `portfolio_locale`) do **not** require a consent banner.

**Recommended Practical Architecture (Zero Unnecessary Data Collection):**
1. **Stateless GeoIP Processing:** Resolve country in RAM from local `GeoLite2-Country.mmdb` solely to route `/` (and optionally decide whether to show an EU/DE consent prompt). **Never** store raw visitor IP addresses or GeoIP logs in PostgreSQL (`rate_limits` already hashes subjects with truncated SHA-256).
2. **Consent-Gated GA4 (`portfolio_consent` cookie):**
   - Replace unconditional `<GoogleAnalytics />` loading in `SiteChrome` with a lightweight `<AnalyticsGate>` client component.
   - Until the visitor explicitly clicks **Accept** in a compact, non-intrusive bottom consent bar, **do not load the `gtag.js` script or set `_ga` cookies**.
   - **Accept** stores `portfolio_consent=analytics` (cookie or `localStorage`) and loads GA4. **Decline** stores `portfolio_consent=necessary` and never loads GA4.
   - Include a footer link (*Privacy / Cookie Settings*) allowing visitors to reopen or withdraw consent anytime.
   - *(Alternative if zero banner is strongly preferred: Disable GA4 entirely in production or switch to a cookieless first-party hit counter, eliminating `_ga` cookies and consent banners altogether. See [PRIVACY_AND_CONSENT_PLAN.md](PRIVACY_AND_CONSENT_PLAN.md) for both options.)*
3. **Localized `/[locale]/privacy` Page:** Add a concise, accurate Privacy Notice (available in `en`, `de`, `ms`, `bn`) explaining:
   - Controller identity (owner contact details)
   - Purpose & legal basis for Contact form / Access request / CV gate data (Resend & PostgreSQL)
   - Ephemeral GeoIP country lookup (local MMDB, no IP stored, no third-party GeoIP provider)
   - Functional `portfolio_locale` cookie & GA4 consent choice
   - Cloudflare Tunnel edge transit disclosure.
