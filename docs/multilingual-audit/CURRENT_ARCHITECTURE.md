# Current Portfolio Architecture Audit

This document records the **verified** current state of `rukon-portfolio` based on direct inspection of `package.json`, `next.config.ts`, `src/`, `db/`, `scripts/`, `docs/`, and `.github/workflows/build.yml`.

---

## 1. Technology Stack (`package.json`)

| Layer | Verified Implementation | Source |
| --- | --- | --- |
| Framework | Next.js `16.4.6` (App Router) *(Note: `docs/ARCHITECTURE.md` still notes `16.3.2`)* | `package.json` |
| UI Runtime | React `19.2.8`, React DOM `19.2.8` | `package.json` |
| Language | TypeScript `^5` (strict mode) | `package.json`, `tsconfig.json` |
| Styling | Tailwind CSS `^4` (`@tailwindcss/postcss`), CSS-first tokens in `src/app/globals.css` | `package.json`, `src/app/globals.css` |
| Theme Switching | `next-themes` `^0.4.6` (`light`, `dark`, `black` via `data-theme`) | `src/app/layout.tsx`, `src/components/theme-toggle.tsx` |
| Icons | `lucide-react` `^1.34.0` | `package.json` |
| Database Driver | `pg` `^8.23.1` | `package.json`, `src/lib/db/client.ts` |
| Analytics | `@next/third-parties` `16.4.6` (`GoogleAnalytics` component for GA4) | `src/components/analytics/google-analytics.tsx` |
| Server Guard | `server-only` `0.0.1` | `src/content/projects.ts`, `src/lib/seo.ts`, etc. |
| Verification Tooling | `tsx`, `eslint` 9, `playwright-core`, `axe-core` | `package.json`, `.github/workflows/build.yml` |
| Current Hosting Target | Vercel (`vercel-build` script, canonical host `www.rukon.dev`) | `package.json`, `docs/DEPLOYMENT.md`, `src/content/site.ts` |

---

## 2. Routing & Dual-Tree Confidentiality Architecture

The application uses a **two-tree route mirror** so public pages remain 100% static/ISR-cacheable while authenticated visitors with an approved access session see unredacted project/company names:

1. **Root Layout (`src/app/layout.tsx`):**
   - Renders `<html>`, `Geist` + `Geist_Mono` fonts (`subsets: ["latin"]`), `<JsonLd>` (`Person` + `WebSite`), and `ThemeProvider`.
   - Intentionally reads **no cookies and no headers** so public routes stay prerenderable.
   - Hardcodes `<html lang="en-MY">`.
2. **Public Tree (`src/app/(site)/`):**
   - Wrapped by `src/app/(site)/layout.tsx` -> `<SiteChrome analytics>`.
   - Pages:
     - `/` (`page.tsx` — Hero, FeaturedWork, GithubActivity, Capabilities, Experience, About, LatestWriting, Contact)
     - `/work` (`work/page.tsx`)
     - `/work/[slug]` (`work/[slug]/page.tsx`)
     - `/work/[slug]/case-study` (`work/[slug]/case-study/page.tsx`)
     - `/blog` (`blog/page.tsx`, `revalidate = 3600`)
     - `/blog/page/[page]` (`blog/page/[page]/page.tsx`)
     - `/blog/category/[slug]` (`blog/category/[slug]/page.tsx`)
     - `/blog/[slug]` (`blog/[slug]/page.tsx`)
     - `/cv` (`cv/page.tsx`)
     - `/access` (`access/page.tsx`), `/access/verify` (`access/verify/route.ts` or `page`)
     - `/admin/access-requests` (`admin/access-requests/page.tsx`)
   - Passes `isAuthorized={false}` unconditionally to shared views in `src/components/pages/`.
3. **Session Tree (`src/app/private/`):**
   - Wrapped by `src/app/private/layout.tsx`, which calls `await isAuthorizedSession()` and renders `<SiteChrome isAuthorized={isAuthorized}>` (disabling GA4 analytics and rendering `AnalyticsOptOut`).
   - Mirrors the 10 route patterns listed in `MIRRORED` inside `src/lib/access/session-routing.ts`.
   - Never cached (`Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`).
4. **Request Proxy (`src/proxy.ts`):**
   - Note: Next.js 16 convention (`src/proxy.ts` exporting `proxy` and `config.matcher`).
   - Matcher ONLY triggers when `portfolio_auth_session` or `portfolio_admin_session` cookies are present, or when `/private` is requested directly.
   - Anonymous visitors bypass `proxy.ts` completely, keeping public pages statically cached.
   - Direct requests to `/private/*` are rewritten to `/_private-route-not-found` (404).
5. **Machine-Readable & Feed Routes (`src/app/`):**
   - `/robots.ts`, `/sitemap.ts`, `/feed.xml/route.ts`, `/llms.txt/route.ts`, `/llms-full.txt/route.ts`, `/index.md/route.ts`, `/opengraph-image.tsx`.
6. **API Routes (`src/app/api/`):**
   - Contact: `POST /api/contact`
   - CV gate: `POST /api/cv/request-access`, `GET /api/cv/contact`, `GET /api/cv/document`
   - Visitor access: `POST /api/access/request`, `GET/POST /api/access/decision`, `POST /api/access/logout`
   - Admin: `POST /api/admin/login`, `POST /api/admin/logout`, `POST /api/admin/requests/[id]/action`, `GET/PUT /api/admin/cv`
   - Media: `GET /api/media/[...path]`

---

## 3. Content Architecture

All portfolio content lives in typed TypeScript modules under `src/content/` — **no CMS and no content tables in PostgreSQL**:

| Module | Contents & Scale (Verified) | Server-only? | Notes |
| --- | --- | --- | --- |
| `src/content/site.ts` | Identity, `nav` (5 items), `footer`, `hero` headline/statement/now facts | No (imported by `Header`, `Hero`, `Contact`) | Contains `locale: "en_MY"`, `canonicalHost: "www.rukon.dev"` |
| `src/content/about.ts` | `profileTitle`, `profileTags`, `short` (3 paras), `paragraphs` (6), `facts` (4) | No | Imported by `About` and `site-markdown.ts` |
| `src/content/skills.ts` | `capabilities` (5 areas) and `stack` (5 tiers) | No | Imported by `Capabilities` |
| `src/content/experience.ts` | Work experience entries | Yes (`server-only`) | Projected via `projector.ts` |
| `src/content/education.ts` | `education` (3 entries), `certifications` (2 entries) | No | Rendered in `llms-full.txt` |
| `src/content/cv.ts` | Public CV summary, proficiencies, experience, education, training, volunteer, skills, languages | No (imported by client `CVAccess`) | Protected phone/email/address held in env vars |
| `src/content/projects.ts` | **17 total projects** (`1` hidden, **16 public projects**, all **16** have case study `sections`), plus `4` `experiments` | Yes (`server-only`) | Projected via `projector.ts` |
| `src/content/project-categories.ts` | 4 work filter categories (`systems`, `web-apps`, `websites`, `ios-mobile`) | No (imported by `WorkFilter`) | Kept separate from `projects.ts` |
| `src/content/posts/` | **183 published articles** across `articles/*.ts`, typed block model (`string`, `list`, `code`, `callout`, `flow`, `image`, `table`) | Yes (`server-only` in `index.ts`) | Projected via `projector.ts` |
| `src/content/categories.ts` | 6 blog category clusters + descriptions | No | Backs `/blog/category/[slug]` |
| `src/content/faq.ts`, `process.ts` | Legacy/unused content modules | No | Only `FaqItem` type is imported by `projector.ts`; not rendered on any page |

Additionally, substantial visitor-facing UI text, validation strings, labels, and dates live **inline inside components, API routes, and lib helpers** (`src/components/layout/*`, `src/components/sections/*`, `src/components/pages/*`, `src/components/work/*`, `src/components/blog/*`, `src/components/access/*`, `src/app/api/*`, `src/lib/email.ts`, `src/lib/access/interstitial.ts`, `src/lib/reading-time.ts`, `src/lib/ask-ai.ts`).

---

## 4. Database & Persistence (`db/migrations/001_initial.sql`, `src/lib/db/client.ts`)

PostgreSQL (`pg` Pool, `max: 3`, parameterized queries only) is used exclusively for operational data:

- `access_requests` — visitor confidentiality access requests, magic-link SHA-256 hash, `session_nonce`, expiry, status (`pending` | `approved` | `rejected` | `revoked`)
- `access_audit_logs` — append-only action log with fixed `CHECK` constraint on `action`
- `cv_access_requests` — CV download grant records
- `admin_sessions` — SHA-256 `id_hash` + `expires_at` (24-hour TTL)
- `rate_limits` — shared fixed-window counters keyed by truncated SHA-256 subject
- `private_documents` — stored CV PDF (`bytea`, max 5 MB schema / 4 MB API)
- `schema_migrations` — migration tracking with SHA-256 file checksum verification (`scripts/db-migrate.mjs`)

If `DATABASE_URL` / `POSTGRES_URL` is absent, `getDb()` returns `null`; public pages still render, while storage-dependent routes fail closed with `503` (and rate limits fall back to per-process memory).

---

## 5. Authentication & Security Baseline

- **Admin Auth (`/admin/access-requests`):** Single owner password (`ADMIN_PASSWORD` ≥ 12 chars, constant-time compare via HMAC/timingSafeEqual) mints `portfolio_admin_session` cookie (`<id>.<expiry>.<HMAC>` signed with `ADMIN_SECRET`, `HttpOnly`, `Secure` in prod, `SameSite=Lax`, 24h), verified against `admin_sessions` on every request. Rate-limited (5 failures / 15 min per client, 60 / 15 min global).
- **CSRF / Origin Defense (`src/lib/request-origin.ts`):** `isSameOrigin(request, "strict")` on state-changing authenticated routes (`/api/admin/requests/[id]/action`, `PUT /api/admin/cv`, etc.) checks `Origin` against `canonicalHost`, `x-forwarded-host`, and `request.url` origin.
- **Security Headers (`next.config.ts`):** CSP (`'unsafe-inline'` for static Next.js hydration/theme/JSON-LD, restricted origins), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP: same-origin`, `Permissions-Policy`, `HSTS` (2 years), and `X-Robots-Tag` on `/access`, `/admin`, `/api`, `/private`.
  - **Important finding:** `next.config.ts` line 39 gates `"upgrade-insecure-requests"` on `process.env.VERCEL`, which will be falsy on a self-hosted Ubuntu server.

---

## 6. Current Internationalization & Localization Status

**Status: Zero runtime i18n or l10n exists.**

Verified English-only assumptions in the codebase:
1. `<html lang="en-MY">` hardcoded in `src/app/layout.tsx`.
2. `Geist` and `Geist_Mono` loaded with `subsets: ["latin"]` only (no Bengali script font; `latin-ext` not explicitly checked for German if needed, though `Geist` covers basic Latin-1 German characters `ä, ö, ü, ß` — requires verification).
3. `inLanguage: "en-MY"` hardcoded in `src/lib/seo.ts`, `src/app/(site)/page.tsx`, `src/app/(site)/blog/page.tsx`, `src/app/(site)/blog/category/[slug]/page.tsx`, `src/components/pages/work-index.tsx`, `project-overview.tsx`, `project-case-study.tsx`, `blog-article.tsx`.
4. `<language>en-my</language>` hardcoded in `src/app/feed.xml/route.ts`.
5. `locale: "en_MY"` hardcoded in `src/content/site.ts` and `openGraphFor()`.
6. No `hreflang` / `alternates.languages` anywhere; `src/app/sitemap.ts` emits 229 unprefixed English URLs only.
7. Date/number formatting hardcoded to `"en-GB"` or `"en-US"` in `post-list.tsx`, `latest-writing.tsx`, `github-activity.tsx`, `heatmap-tooltip.tsx` (and default runtime locale in `admin-dashboard-view.tsx`).
8. `headingId()` in `src/content/posts/index.ts` strips everything outside `[a-z0-9]`, producing empty `#` anchors for Bengali headings.
9. `splitSentences()` and `estimateReadingTime()` assume ASCII `. ! ?` and whitespace word boundaries (Bengali uses `।` *dari*).
10. `src/lib/confidentiality/projector.ts` matches English regexes only — unsafe for scrubbing confidential terms from translated text.
11. `scripts/verify-auth-config.ts`, `scripts/check-site.mjs`, `scripts/audit-articles.ts` test unprefixed routes and English-only metadata.

**Existing Handover Governance (already present in working tree):**
- `CLAUDE.md` — loads `CLAUDE_LANGUAGE_POLICY.md`.
- `CLAUDE_LANGUAGE_POLICY.md` — permanently restricts Claude Code from translating non-English content without explicit owner authorization.
- `docs/translation/README.md` — defines workflow and 5 statuses (`PENDING`, `IN PROGRESS`, `COMPLETED`, `REVIEW REQUIRED`, `NOT REQUIRED`).
- `docs/translation/TRANSLATION_HANDOVER.md` — establishes baseline (`4153d1a`), §3 English content inventory, and §5 technical rules (currently notes no translation directory or approved languages exist yet).
