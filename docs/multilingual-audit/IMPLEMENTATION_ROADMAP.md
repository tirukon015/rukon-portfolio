# Phased Implementation Roadmap (Phase 0 -> Phase 9)

This roadmap aligns all phases cleanly from **Phase 0 (Architecture Decisions & Planning — current stage)** through **Phase 9 (Self-Hosted Ubuntu Deployment & Cutover)**. No implementation phase begins without explicit owner approval.

---

## Phase 0: Audit, Architecture Decisions & Implementation Blueprint *(Current Stage — Complete)*
- **Objective:** Inspect existing repository and Ubuntu host; finalize the 6 core architecture decisions (`ARCHITECTURE_DECISIONS.md`) and produce concrete database, GeoIP/routing, SEO, privacy/consent, and Phase 1 checklists.
- **Files Changed:** `docs/multilingual-audit/*` documentation only.
- **Database / Code / Server Impact:** None.
- **Acceptance Criteria:** Owner reviews and approves Decisions 1–6 and authorizes Phase 1.

---

## Phase 1: Internationalization Foundation & Locale Routing
*(See [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md) for the exact execution checklist.)*
- **Objective:** Introduce `[locale]` routing across `(site)` and `private` dual trees (`en`, `de`, `ms`, `bn`), extract static UI copy into typed dictionaries, build content overlay resolution with English fallback, fix `headingId` / Bengali `।` / `Noto_Sans_Bengali` / `Intl` formatters, and configure legacy `308` redirects + `next.config.ts` CSP HTTPS fix.
- **Files Likely to Change:** `src/app/[locale]/...`, `src/lib/i18n/*`, `src/content/locales/en/ui.ts`, `src/lib/access/session-routing.ts`, `src/proxy.ts`, `src/content/posts/index.ts`, `src/lib/reading-time.ts`, `src/components/**`, `next.config.ts`, `scripts/verify-auth-config.ts`, `scripts/check-functions.mjs`, `docs/translation/TRANSLATION_HANDOVER.md`.
- **Database Impact:** None.
- **Dependencies:** Phase 0 owner sign-off.
- **Risks:** Breaking dual-tree session isolation or static prerendering; leaking `server-only` content into client bundles.
- **Estimated Complexity:** High.

---

## Phase 2: Administrator-Controlled Country-Language Mapping (*Language & Regional Settings*)
- **Objective:** Add PostgreSQL schema (`db/migrations/002_i18n_settings.sql`), config repository with 30s TTL memory cache + instant invalidation, protected `/admin/language-settings` UI, and `/api/admin/i18n/*` routes.
- **Files Likely to Change:** `db/migrations/002_i18n_settings.sql`, `src/lib/i18n/config-store.ts`, `src/app/admin/language-settings/page.tsx`, `src/components/admin/*`, `src/app/api/admin/i18n/**`, `scripts/verify-database.ts`.
- **Database Impact:** Creates `supported_languages`, `i18n_settings`, `country_language_mappings`, and `i18n_audit_logs` with initial seed (`DE -> de`, `MY -> ms`, `BD -> en`, fallback `en`).
- **Dependencies:** Phase 1 + PostgreSQL 17 test/dev instance.
- **Risks:** Cache staleness or invalid fallback/mapping state (mitigated by DB FKs/`CHECK` constraints and immediate `revalidateTag` + memory cache clear).
- **Estimated Complexity:** Medium.

---

## Phase 3: Self-Hosted GeoIP Detection & First-Visit Entry Routing
- **Objective:** Implement trusted client IP extraction (`CF-Connecting-IP` via Nginx -> `X-Real-IP`), local MaxMind `GeoLite2-Country.mmdb` lookup, and strict 4-step visitor resolution on `/` (`307`, `Cache-Control: private, no-store`).
- **Files Likely to Change:** `package.json` (`maxmind`), `src/lib/geo/client-ip.ts`, `src/lib/geo/country-lookup.ts`, `src/lib/i18n/resolve-request-locale.ts`, `src/lib/rate-limit.ts`, `src/proxy.ts` / `src/app/page.tsx`, unit tests.
- **Database Impact:** Read-only cached access to `config-store.ts` (zero raw IP/GeoIP persistence).
- **Dependencies:** Phase 2 + local `GeoLite2-Country.mmdb` file for integration testing.
- **Risks:** Spoofed forwarding headers if Nginx proxy sanitization is skipped; CDN caching of `/` geo-redirects if `no-store` is omitted.
- **Estimated Complexity:** Medium.

---

## Phase 4: Language Selector, Visitor Preferences & Privacy/Consent Gate
- **Objective:** Integrate `<LanguageSelector>` into `Header` (matching `ThemeToggle` pattern), implement `portfolio_locale` cookie persistence (when admin-enabled), add graceful fallback banners for untranslated content, and implement Decision 6 privacy/consent (`/[locale]/privacy` + opt-in GA4 gate).
- **Files Likely to Change:** `src/components/layout/language-selector.tsx`, `header.tsx`, `footer.tsx`, `site-chrome.tsx`, `src/components/analytics/*`, `src/app/[locale]/(site)/privacy/page.tsx`, shared views in `src/components/pages/*`.
- **Database Impact:** None.
- **Dependencies:** Phase 1 & Phase 2.
- **Risks:** Mobile header horizontal overflow at 320px; hydration mismatch on preference/consent state.
- **Estimated Complexity:** Low–Medium.

---

## Phase 5: Multilingual SEO, `hreflang` & Sitemap
- **Objective:** Implement bidirectional `hreflang` + `x-default`, self-referencing canonicals, untranslated fallback `noindex` + canonical-to-`/en/`, localized Open Graph + JSON-LD `inLanguage`, multilingual `src/app/sitemap.ts`, and `robots.ts` updates.
- **Files Likely to Change:** `src/lib/seo.ts`, `src/app/[locale]/**/page.tsx`, `src/components/pages/*.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/feed.xml/route.ts`, `src/app/llms.txt/route.ts`, `src/app/index.md/route.ts`, `scripts/check-site.mjs`, `scripts/audit-articles.ts`.
- **Database Impact:** None.
- **Dependencies:** Phase 1 & Phase 4.
- **Risks:** Indexing untranslated fallback pages or emitting asymmetric `hreflang` links; German `<title>`/`description` length overflows.
- **Estimated Complexity:** Medium.

---

## Phase 6: Translation Handover Automation & Antigravity Onboarding
- **Objective:** Author `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md`, verify `TRANSLATION_HANDOVER.md` alignment, and add `scripts/check-translations.mjs` to CI.
- **Files Likely to Change:** `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md`, `docs/translation/TRANSLATION_HANDOVER.md`, `scripts/check-translations.mjs`, `package.json`, `.github/workflows/build.yml`.
- **Database Impact:** None.
- **Dependencies:** Phase 1 & Phase 5.
- **Estimated Complexity:** Low.

---

## Phase 7: External Translation Using Google Antigravity
- **Objective:** Delegate translations (`de`, `ms`, `bn`) to Google Antigravity in waves (Wave 1: UI + core site + flagship projects + privacy; Wave 2: remaining projects/categories; Wave 3: 183 blog posts in batches). Enable languages in `/admin/language-settings` once Wave 1 validates cleanly.
- **Files Likely to Change:** `src/content/locales/{de,ms,bn}/**`, `docs/translation/TRANSLATION_HANDOVER.md`.
- **Database Impact:** Admin toggles `enabled = true` in `supported_languages`.
- **Dependencies:** Phase 6 + Owner authorization per wave.
- **Risks:** Confidentiality leakage in non-English copy; layout overflow on German/Bangla strings.
- **Estimated Complexity:** High (volume).

---

## Phase 8: Full Security, Accessibility & Performance Validation
- **Objective:** Run complete verification suite (`typecheck`, `lint`, `npm test` including `verify-database.ts`, `audit:articles`, `check:translations`, `build`, `check:site`, `check:functions`, `check:browser` across 320px–1920px and 3 themes) plus IP-spoofing and GDPR consent checks.
- **Database Impact:** Test DB verification only (`npm run test:db`).
- **Dependencies:** Phases 1–7 (Wave 1).
- **Estimated Complexity:** Medium.

---

## Phase 9: Self-Hosted Ubuntu Deployment & Cutover
- **Objective:** Provision dedicated `postgres:17` container (`rukon-portfolio-db`), migrate existing data (if any), configure `/etc/nginx/sites-available/rukon.dev` (loopback + `CF-Connecting-IP`), add `cloudflared` tunnel route, set up `geoipupdate` timer + `rukon-portfolio.service` systemd unit + daily `pg_dump` backups, cut over DNS/tunnel, and verify Google Search Console.
- **Files Likely to Change:** `docs/DEPLOYMENT.md` (and server-side configs outside git).
- **Database Impact:** Production schema migration (`001` + `002`) and initial data import/verification.
- **Dependencies:** Phase 8 green build.
- **Estimated Complexity:** Medium.
