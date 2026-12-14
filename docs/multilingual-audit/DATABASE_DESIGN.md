# Multilingual & Regional Settings — Database Design

**Target Migration:** `db/migrations/002_i18n_settings.sql`  
**Existing Schema:** `db/migrations/001_initial.sql` (untouched; forward-only rule per `docs/DATABASE.md` §3)  
**Driver & Client:** `pg` (`^8.23.1`) via `src/lib/db/client.ts` (`Db.query` / `Db.transaction`, parameterized queries only)

---

## 1. PostgreSQL Architecture Recommendation (Decision 5)

**Recommended Setup:** A **dedicated `postgres:17-bookworm` container** (`rukon-portfolio-db`) on the Ubuntu host bound strictly to loopback `127.0.0.1:5433:5432` (or an isolated Docker internal network with the Next.js service), completely separate from `neks-cloud-db-1` (`postgres:17`) and `bbcare-staging-db-1` (`pgvector/pgvector:pg16`).

- **Why dedicated:**
  - Host capacity is ample (25 GiB free RAM, 12 cores, 36 GiB free disk); a dedicated Postgres 17 instance uses ~30–60 MB RAM idle.
  - Zero cross-app downtime during upgrades/restarts of `neks-cloud` or `bbcare`.
  - Clean security boundary (separate credentials, separate `pg_dump` lifecycle, matches `.github/workflows/build.yml` `postgres:17`).
- **Pool tuning (`src/lib/db/client.ts`):** Keep `max: 3` safe for serverless/CI or raise to `max: 10` for long-lived self-hosted Node 22 via optional `DB_POOL_MAX` env var (default `5`).

---

## 2. Schema Specification (`db/migrations/002_i18n_settings.sql`)

All rules are enforced in PostgreSQL constraints so invalid state is unrepresentable even if an API handler has a bug:

```sql
-- 002_i18n_settings: administrator-controlled languages, global routing
-- behavior, country-to-language mappings, and configuration audit history.
-- Forward-only and backward-compatible with 001_initial.sql.

CREATE TABLE supported_languages (
  locale        text PRIMARY KEY CHECK (locale ~ '^[a-z]{2}(-[a-z]{2})?$'),
  native_name   text NOT NULL CHECK (char_length(native_name) BETWEEN 1 AND 80),
  english_name  text NOT NULL CHECK (char_length(english_name) BETWEEN 1 AND 80),
  bcp47_tag     text NOT NULL CHECK (char_length(bcp47_tag) BETWEEN 2 AND 20),
  enabled       boolean NOT NULL DEFAULT false,
  sort_order    integer NOT NULL DEFAULT 0,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE i18n_settings (
  id                          smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  auto_detection_enabled      boolean NOT NULL DEFAULT true,
  visitor_preference_enabled  boolean NOT NULL DEFAULT true,
  global_fallback_locale      text NOT NULL REFERENCES supported_languages (locale),
  updated_at                  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE country_language_mappings (
  country_code  char(2) PRIMARY KEY CHECK (country_code ~ '^[A-Z]{2}$'),
  country_name  text NOT NULL CHECK (char_length(country_name) BETWEEN 1 AND 120),
  locale        text NOT NULL REFERENCES supported_languages (locale),
  enabled       boolean NOT NULL DEFAULT true,
  is_priority   boolean NOT NULL DEFAULT false,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX country_language_mappings_active_idx
  ON country_language_mappings (country_code)
  WHERE enabled = true;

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

CREATE INDEX i18n_audit_logs_created_idx
  ON i18n_audit_logs (created_at DESC);

-- Initial seed data (all values freely mutable via Admin UI without redeployment)
INSERT INTO supported_languages (locale, native_name, english_name, bcp47_tag, enabled, sort_order)
VALUES
  ('en', 'English', 'English', 'en', true, 1),
  ('de', 'Deutsch', 'German', 'de', false, 2),
  ('ms', 'Bahasa Melayu', 'Malay', 'ms', false, 3),
  ('bn', 'বাংলা', 'Bangla', 'bn', false, 4)
ON CONFLICT (locale) DO NOTHING;

INSERT INTO i18n_settings (id, auto_detection_enabled, visitor_preference_enabled, global_fallback_locale)
VALUES (1, true, true, 'en')
ON CONFLICT (id) DO NOTHING;

INSERT INTO country_language_mappings (country_code, country_name, locale, enabled, is_priority)
VALUES
  ('DE', 'Germany', 'de', true, true),
  ('MY', 'Malaysia', 'ms', true, true),
  ('BD', 'Bangladesh', 'en', true, true)
ON CONFLICT (country_code) DO NOTHING;
```

### Key Integrity Invariants
1. **Singleton Global Config (`id = 1`):** Only one row can exist in `i18n_settings`.
2. **Valid Fallback Language:** `global_fallback_locale` has a foreign key to `supported_languages(locale)`. Application service + SQL update guard must refuse disabling a language while `i18n_settings.global_fallback_locale` points to it, and refuse setting `global_fallback_locale` to a language with `enabled = false`.
3. **Country Mapping Flexibility:**
   - Any enabled language (`en`, `de`, `ms`, `bn`) can be assigned to any country (`DE`, `MY`, `BD`, or newly added countries like `SG`, `AT`, `CH`, `GB`, `US`).
   - If a country is mapped to a language that is currently `enabled = false` (for instance, during initial rollout before `de` Wave 1 translations are ready), the runtime resolver checks `language.enabled === true` and gracefully falls through to `global_fallback_locale` (`en`). Once the admin enables `de`, `DE -> de` activates automatically.
4. **Separate Audit Table (`i18n_audit_logs`):** `001_initial.sql`'s `access_audit_logs` has a strict `CHECK` constraint tied to `access_requests(id)`. Keeping `i18n_audit_logs` separate preserves `001_initial.sql` unchanged and records structured JSONB `before_state` / `after_state` diffs.
5. **Zero PII Stored:** No visitor IP addresses, user agents, or geolocation queries are ever persisted in PostgreSQL.

---

## 3. Runtime Config Caching & Zero-Redeployment Propagation

Changes saved in `/admin/language-settings` must take effect immediately without rebuilding or restarting Node.js:

```text
Admin clicks Save (PUT /api/admin/i18n/settings or country/language mutation)
   │
   ▼
db.transaction(tx => update table + insert i18n_audit_logs)
   │
   ▼
invalidateI18nConfigCache()
   ├── Clears process-wide singleton cache (`globalThis.__portfolioI18nCache = null`)
   └── Calls `revalidateTag("i18n-config")` (refreshes Header <LanguageSelector> & Sitemap)
   │
   ▼
Next visitor request on `/` or `/[locale]/*` reads fresh DB snapshot (~1 ms)
and caches it in memory for 30 seconds (TTL).
```

### Failure Mode When Database Is Unreachable
Matching `docs/DATABASE.md` §6:
- **Admin mutations:** Fail closed with HTTP `503` (*"Persistent storage is not available"*).
- **Public resolution:** `getI18nRuntimeConfig()` catches DB errors and returns:
  1. Last-known-good in-memory snapshot if present, OR
  2. Safe static defaults (`autoDetectionEnabled: false`, `visitorPreferenceEnabled: true`, `globalFallbackLocale: "en"`, `enabledLocales: ["en"]`).
  Public pages never crash if PostgreSQL is restarting.

---

## 4. Backup, Restore & Migration Testing

- **Migration Runner (`scripts/db-migrate.mjs`):** Automatically verifies SHA-256 checksums; never modify `002_i18n_settings.sql` after it has been applied.
- **Automated Tests (`scripts/verify-database.ts`):** Extend `npm run test:db` to test:
  - Seed state (`DE -> de`, `MY -> ms`, `BD -> en`, `en` enabled)
  - Refusing to disable active `global_fallback_locale`
  - Refusing invalid country codes (`"12"`, `"deu"`) or non-existent locales
  - Audit log creation for `settings_updated`, `language_updated`, `country_created`, `country_updated`, `country_deleted`
  - Immediate cache invalidation on update.
- **Backups:** Daily `pg_dump --no-owner --format=custom "$DATABASE_URL"` cron job on the Ubuntu host (retaining 14–30 days encrypted/off-host), plus manual dump before applying any new migration.
