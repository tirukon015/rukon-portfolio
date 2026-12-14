# Database

PostgreSQL holds everything the site has to remember: access requests and
their decisions, the audit log, CV access records, admin sessions, rate-limit
counters and the CV PDF itself. Content (projects, articles) is still typed
TypeScript in the repository and is not in the database.

No secret value appears in this file. Variable names only.

## 1. Connection

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. Read first. |
| `POSTGRES_URL` | Read when `DATABASE_URL` is absent (the name some Vercel integrations set). |

- Driver: `pg` (node-postgres), a pool of at most 3 connections per server
  instance. Use the provider's **pooled** connection string on Vercel.
- TLS follows the connection string (`sslmode=require` for hosted providers).
- The only module that opens a connection is `src/lib/db/client.ts`. Every
  query goes through `Db.query(text, params)` with numbered parameters; no
  SQL is built by string concatenation from request input.
- Without a connection string `getDb()` returns `null`. The site still builds
  and serves every public page; the features that need storage answer `503`
  (see §6).

## 2. Schema (`db/migrations/001_initial.sql`)

| Table | Primary key | Holds |
| --- | --- | --- |
| `access_requests` | `id` (text, `req_<ms>_<8 hex>`) | name, email, company, role, reason, `status`, `created_at`, `updated_at`, `approved_at`, `expires_at`, `decision_reason`, `magic_token_hash`, `magic_consumed_at`, `session_nonce` |
| `access_audit_logs` | `id` (identity) | `request_id` → `access_requests(id)` `ON DELETE SET NULL`, `action`, `details`, `created_at` |
| `cv_access_requests` | `id` (uuid) | `full_name`, `email`, `cv_version`, `source`, `accessed_at` |
| `admin_sessions` | `id_hash` | SHA-256 of the session id, `created_at`, `expires_at` |
| `rate_limits` | (`bucket`, `window_start`) | `count` |
| `private_documents` | `name` | `content_type`, `bytes` (bytea, at most 5 MB), `sha256`, `updated_at` |
| `schema_migrations` | `version` | `checksum`, applied time (created by the migration runner) |

Constraints that carry rules, so the database refuses bad state even if the
application has a bug:

- `status` is one of `pending`, `approved`, `rejected`, `revoked`.
- An approved request must have an expiry (`approved_has_expiry`).
- Length limits on every text column that comes from a visitor.
- A partial unique index allows **one pending request per email address**
  (case-insensitive).
- `action` in the audit log is one of a fixed list.

Indexes: `access_requests(created_at)`, `access_requests(lower(email))`, the
partial unique index above, and the primary keys.

### Language settings (`db/migrations/002_i18n_settings.sql`)

| Table | Primary key | Holds |
| --- | --- | --- |
| `supported_languages` | `locale` | `enabled`; a CHECK keeps English on |
| `i18n_settings` | `id` (always 1) | `country_detection`, `fallback_locale` |
| `country_language_mappings` | `country_code` | `locale`, `automatic`; the key allows one rule per country |
| `i18n_audit_logs` | `id` | what changed, before and after; no visitor data |

The migration seeds the same defaults as `lib/i18n/config.ts`;
`npm run test:i18n` fails if they drift apart.

What is deliberately **not** stored: magic-link tokens (only their SHA-256),
session cookies (only a nonce), admin session ids (only their SHA-256), IP
addresses (rate-limit subjects are stored as a truncated SHA-256).

## 3. Migrations

Forward-only SQL files in `db/migrations/`, applied in file-name order by
`scripts/db-migrate.mjs`.

| Command | Does |
| --- | --- |
| `npm run db:migrate` | Applies pending migrations to `DATABASE_URL` |
| `node scripts/db-migrate.mjs --status` | Lists applied and pending migrations, changes nothing |
| `node scripts/db-migrate.mjs --if-configured` | Same as `db:migrate`, but exits 0 when no database is configured |

- Each migration runs in its own transaction under an advisory lock, so two
  deployments cannot apply the same file at once.
- A checksum of every applied file is recorded. The runner **refuses to
  continue if an applied file has been edited**. Never edit an applied
  migration; add a new file.
- The runner never prints the connection string.
- On Vercel, the `vercel-build` script runs the migrations before
  `next build`, and only for a Production build (`VERCEL_ENV=production`).
  Preview builds do not touch the database. A failed migration fails the
  build, so the previous deployment keeps serving.
- Write migrations to be backward compatible with the deployment that is
  still live while the new one builds: add columns and tables first, remove
  in a later release.

## 4. Importing the old JSON store

Before this release requests were written to `private/data/access-requests.json`.
On Vercel that file could not be written (read-only file system), so **no
production requests were ever stored**; there is nothing to migrate from
production. A development machine may have a file.

```
node scripts/db-import-json.mjs <path-to-json> --dry-run   # counts only
node scripts/db-import-json.mjs <path-to-json>             # import
```

- Idempotent: rows are inserted with `ON CONFLICT DO NOTHING`, so a second
  run imports nothing.
- The JSON file is read, never changed or deleted. Keep it as the backup.
- Old magic-link and session tokens are not imported. An approved visitor
  from the old store needs a new link (admin dashboard, "New link").
- Prints counts (read, imported, skipped), never the records themselves.

## 5. Backup and recovery

The database is small (a few rows per visitor request, plus one PDF).

- **Provider backups.** Use the provider's point-in-time recovery or daily
  backups. Confirm the retention period of the plan in use.
- **Manual backup** before any risky change:
  `pg_dump --no-owner --format=custom "$DATABASE_URL" > backup.dump`
  Run it from a trusted machine; the dump contains visitor names and email
  addresses and the CV, so store it like a secret and never commit it.
- **Restore:** `pg_restore --no-owner --clean --if-exists -d "$DATABASE_URL" backup.dump`
  into an empty database, then `node scripts/db-migrate.mjs --status` to
  confirm the schema version.
- **Losing the database entirely** loses the request history, signs every
  visitor and the admin out, and removes the stored CV. Recovery: create a
  database, set `DATABASE_URL`, redeploy (migrations run), upload the CV again
  in the admin dashboard. Approved visitors need new links.
- The CV PDF also exists outside the database, on the owner's own machine.
  Keep that copy; the database is not its only home.

## 6. Behaviour without a database

| Feature | Without `DATABASE_URL` |
| --- | --- |
| Public pages, sitemap, feed | unaffected |
| `/api/access/request`, approvals, magic links | `503` with a plain message; nothing is pretended to be saved |
| Visitor sessions | none verify |
| Admin sign-in | works; the session is a signed cookie that cannot be revoked before it expires (24 hours). The dashboard shows a storage warning. |
| CV request form | grants access; the request is not recorded |
| CV download | `503` in production (no stored document), unless `CV_DOCUMENT_URL` is set |
| Language settings | the built-in defaults apply; the admin page shows them read-only |
| Rate limits | per server instance, in memory |

## 7. Tests

`npm run test:db` (`scripts/verify-database.ts`) runs the schema, repository,
service and route tests against a real PostgreSQL. It refuses to run unless
the database name contains `test`, because it truncates tables. CI starts a
`postgres:17` service for it. Locally, without `DATABASE_URL`, the suite
prints that it was skipped; it does not report a pass.
