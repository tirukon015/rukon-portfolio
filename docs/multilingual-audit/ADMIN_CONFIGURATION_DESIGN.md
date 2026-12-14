# Administrator Configuration Design (*Language & Regional Settings*)

This document designs the database-backed, runtime-configurable **Language & Regional Settings** administration module integrated into `rukon.dev`'s existing admin security boundary.

---

## 1. Existing Admin Architecture Audit

Verified in `src/app/(site)/admin/access-requests/page.tsx`, `src/components/admin/admin-dashboard-view.tsx`, and `src/app/api/admin/*`:

- **Authentication:** Single owner password (`ADMIN_PASSWORD`, ≥ 12 chars) checked in constant time -> mints `portfolio_admin_session` (`HttpOnly`, `Secure`, `SameSite=Lax`, 24h) signed with `ADMIN_SECRET` and backed by `admin_sessions` in PostgreSQL.
- **Verification:** Server page calls `verifyAdminSession(token)`; API routes verify `verifyAdminSession(readCookie(request, ADMIN_COOKIE_NAME))` AND `isSameOrigin(request, "strict")`.
- **Route protection:** `/admin/:path*` carries `X-Robots-Tag: noindex, nofollow` (`next.config.ts`), `robots.txt` disallows `/admin`, and `src/proxy.ts` routes admin cookies to `app/private` for public pages (no GA4 analytics).
- **UI integration point:** The existing console at `/admin/access-requests` renders `<AdminDashboardView />` when authenticated or `<AdminLoginForm />` when unauthenticated. Adding a navigation header or sub-route `/admin/language-settings` (and linking both tabs inside the admin console) reuses the exact authentication, layout, and `noindex` guarantees.

---

## 2. Proposed PostgreSQL Schema (`db/migrations/002_i18n_settings.sql`)

Following `docs/DATABASE.md` §3 rules (forward-only, backward-compatible, explicit constraints, checksum-verified by `scripts/db-migrate.mjs`):

```sql
-- 002_i18n_settings: administrator-controlled languages, regional mappings,
-- global runtime settings, and configuration audit history.

CREATE TABLE supported_languages (
  locale              text PRIMARY KEY CHECK (locale ~ '^[a-z]{2}(-[a-z]{2})?$'),
  native_name         text NOT NULL CHECK (char_length(native_name) BETWEEN 1 AND 80),
  english_name        text NOT NULL CHECK (char_length(english_name) BETWEEN 1 AND 80),
  bcp47_tag           text NOT NULL CHECK (char_length(bcp47_tag) BETWEEN 2 AND 20),
  enabled             boolean NOT NULL DEFAULT true,
  sort_order          integer NOT NULL DEFAULT 0,
  updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE i18n_settings (
  id                          smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  auto_detection_enabled      boolean NOT NULL DEFAULT true,
  visitor_preference_enabled  boolean NOT NULL DEFAULT true,
  global_fallback_locale      text NOT NULL REFERENCES supported_languages (locale),
  updated_at                  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE country_language_mappings (
  country_code    char(2) PRIMARY KEY CHECK (country_code ~ '^[A-Z]{2}$'),
  country_name    text NOT NULL CHECK (char_length(country_name) BETWEEN 1 AND 120),
  locale          text NOT NULL REFERENCES supported_languages (locale),
  enabled         boolean NOT NULL DEFAULT true,
  is_priority     boolean NOT NULL DEFAULT false,
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX country_language_mappings_enabled_idx
  ON country_language_mappings (enabled) WHERE enabled = true;

CREATE TABLE i18n_audit_logs (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  action        text NOT NULL CHECK (action IN (
                  'settings_updated',
                  'language_updated',
                  'country_created',
                  'country_updated',
                  'country_deleted')),
  target        text NOT NULL CHECK (char_length(target) BETWEEN 1 AND 64),
  before_state  jsonb,
  after_state   jsonb,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX i18n_audit_logs_created_idx ON i18n_audit_logs (created_at DESC);
```

### 2.1 Database-Enforced Invariants
- `i18n_settings` singleton constraint (`id = 1`) guarantees exactly one global configuration row.
- Foreign key `global_fallback_locale -> supported_languages(locale)` + application/trigger check ensures the global fallback can **never** point to a disabled language (`en` cannot be disabled while it is the active fallback).
- `country_code ~ '^[A-Z]{2}$'` guarantees valid uppercase ISO 3166-1 alpha-2 codes.
- `i18n_audit_logs` captures `before_state` and `after_state` JSONB snapshots for every change (kept separate from `access_audit_logs`, which has a strict `CHECK` constraint tied to visitor access requests).

### 2.2 Initial Seed Data (Runtime-Editable, Not Hardcoded)
Inside `002_i18n_settings.sql` (applied once on migration, freely editable in admin afterwards):
- `supported_languages`: `en` (English, `en-MY` or `en`), `de` (Deutsch, `de-DE`), `ms` (Bahasa Melayu, `ms-MY`), `bn` (বাংলা, `bn-BD`) — `en` enabled immediately; `de`, `ms`, `bn` seeded as `enabled = false` until initial translations are ready (owner flips them `enabled = true` in Admin when ready!).
- `i18n_settings`: `auto_detection_enabled = true`, `visitor_preference_enabled = true`, `global_fallback_locale = 'en'`.
- `country_language_mappings` (initial priority markets, completely mutable via Admin):
  - `DE` (Germany) -> initially `en` or `de` (per owner's toggle once German translation is live), `is_priority = true`
  - `MY` (Malaysia) -> `en` or `ms`, `is_priority = true`
  - `BD` (Bangladesh) -> `en` or `bn`, `is_priority = true`

---

## 3. Admin UI Specification (`Language & Regional Settings`)

Route: `/admin/language-settings` (linked from `/admin/access-requests` top navigation bar).

### Panels & Controls
1. **Global Routing Behavior Card:**
   - Toggle: *Automatic Country Language Detection* (`auto_detection_enabled`)
   - Toggle: *Save Visitor Manual Language Preference* (`visitor_preference_enabled`)
   - Select: *Global Fallback Language* (`global_fallback_locale`, filtered to enabled languages)
   - Live status indicator: GeoLite2 database presence, file timestamp, and database connection state (read-only status badge, matching existing storage banner pattern).
2. **Supported Languages Matrix:**
   - Lists `en`, `de`, `ms`, `bn` with native name, BCP-47 tag, enabled/disabled toggle (blocked if selected as current global fallback or still mapped by an enabled country without override warning), and **translation coverage summary** (counts of translated core sections, projects, and blog posts computed at build/server render).
3. **Country-to-Language Mappings Table:**
   - Priority markets (`DE`, `MY`, `BD`) pinned/badged at top, plus all custom countries.
   - Per row: ISO code, country name, assigned language dropdown (any enabled language), enabled toggle, delete button (for custom mappings; priority rows can be reassigned or disabled).
   - **Add Country Mapping** form: ISO-2 country picker/input + country name + target language.
4. **Configuration Change History:**
   - Read-only recent audit log table (`created_at`, `action`, `target`, summary of `before -> after`), matching the existing Audit History section in `admin-dashboard-view.tsx`.

---

## 4. Admin API Endpoints & Immediate Zero-Redeploy Activation

All routes set `Cache-Control: no-store, private`, enforce `verifyAdminSession(...)`, and enforce `isSameOrigin(request, "strict")` on mutations:

| Endpoint | Method | Responsibility |
| --- | --- | --- |
| `/api/admin/i18n` | `GET` | Returns current settings, languages, country mappings, GeoLite2 file status, translation coverage, and recent audit logs |
| `/api/admin/i18n/settings` | `PUT` | Updates `auto_detection_enabled`, `visitor_preference_enabled`, `global_fallback_locale`; validates fallback is enabled; writes audit row |
| `/api/admin/i18n/languages/[locale]` | `PATCH` | Enables/disables a language (refuses disabling active fallback or last enabled language); writes audit row |
| `/api/admin/i18n/countries` | `POST` | Adds a new ISO-2 country mapping; writes audit row |
| `/api/admin/i18n/countries/[code]` | `PATCH`, `DELETE` | Updates assigned language / enabled flag or removes a custom country mapping; writes audit row |

### Zero-Redeployment Runtime Propagation
1. A dedicated server repository `src/lib/i18n/config-store.ts` caches the active config in-process (`globalThis.__portfolioI18nConfig`, e.g., 30-second TTL) so GeoIP routing on `/` does not hit PostgreSQL on every request.
2. Every mutation endpoint above immediately calls `invalidateI18nConfigCache()` (clearing the in-process cache) and `revalidateTag("i18n-config")` (updating Next.js ISR/data cache for header `<LanguageSelector>` language lists).
3. **Result:** Saving a mapping change (e.g., `DE: en -> de`) takes effect on the very next visitor request without rebuilding or restarting the Node.js server.

### Behavior When Database Is Unreachable
Matching `docs/DATABASE.md` §6:
- If `getDb()` returns `null` or queries throw:
  - Admin mutations fail closed with `503` (*Storage unavailable*).
  - Public routing safely falls back to `{ autoDetection: false, fallbackLocale: "en", enabledLocales: ["en"] }` so the public site never goes down.
