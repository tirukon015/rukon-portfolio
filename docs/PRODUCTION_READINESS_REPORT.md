# Production readiness report

State of `https://www.rukon.dev` on 2026-12-09. The release was commit
`6069225`; history was rewritten later the same day, so that commit is now
a different SHA on `main` with identical files (section C). Every result below was produced by a command that was
run; anything not run is listed as not run. No secret value appears here.

## Verdict

**NOT READY FOR PRODUCTION**, for reasons that only the owner can
clear. The code is complete and released; the public site is live and passes
every check.

1. **GitHub still serves the removed CV by old commit SHA.** History was
   rewritten and every branch and tag is clean, but the old commits stay
   reachable by SHA and through closed pull-request refs until GitHub
   Support purges them, and a release asset still contains the phone number
   (SECURITY §6).
2. **No database is connected in Production.** Until `DATABASE_URL` is set,
   access requests answer 503 and the CV download answers 503
   (DEPLOYMENT §2). Creating a database means accepting a provider's terms on
   the owner's account.
3. **No email provider is configured.** Until `RESEND_API_KEY` is set the
   contact form answers 503 (DEPLOYMENT §3).

When 2 and 3 are done and the CV is uploaded, the state becomes "production
ready with documented limitations". Item 1 is a disclosure that has already
happened; rewriting history reduces it but cannot undo it.

## A. GitHub

- Repository `tirukon015/rukon-portfolio`, public, 0 forks.
- `main` at `6069225` (merge of PR #16). PR #14 closed as superseded. No
  open pull requests from this work.
- CI on PR #16: passed (typecheck, lint, three test suites with a PostgreSQL
  17 service, `npm audit`, build, site check, function check).
- No force-push and no history rewrite in this release.

## B. Production

- Vercel deployment for `6069225`: Ready, target production, aliased to
  `www.rukon.dev` and `rukon.dev`.
- `https://rukon.dev/` → 308 → `https://www.rukon.dev/`.
- Environment variables present in Production (names only):
  `ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD`, `CV_ACCESS_SECRET`,
  `GITHUB_TOKEN`, `NEXT_PUBLIC_GA_ID`.
- Absent: `DATABASE_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `CV_CONTACT_PHONE`.
- Migrations: not applied to any production database, because none exists.

## C. Security

| Item | State |
| --- | --- |
| CV PDF in the current tree | removed; `/private/` ignored |
| CV PDF at a static URL on production | 404 (checked) |
| CV PDF, resume PDF, phone number in branches and tags | removed by history rewrite; fresh clone scanned clean |
| Same content by old commit SHA and `refs/pull/*` on GitHub | **still served** until GitHub Support purges it |
| Release `v1.0.0` bundle asset | **contains the phone number** in two compiled files |
| Phone number released by production | none (variable not set; checked) |
| Magic links single use, hashed at rest | verified in tests and in a browser locally |
| Emailed links act only on POST | verified |
| Server-side sign-out and revocation | verified locally with a database |
| Cross-site POST refused | verified on production |
| CSP and other headers | present on production; unlisted script and request origins blocked in a browser |
| Forged, expired, tampered cookies | refused (156 + 195 scripted checks) |
| Admin wrong password | 401 on production |
| Admin correct password on production | **not tested**: the password is not available to automation, by instruction |
| `npm audit --omit=dev` | 0 vulnerabilities |

Limitations kept on purpose: CSP allows inline scripts; one admin password
without a second factor; the CV grant is not an identity check; no consent
banner (SECURITY §5, §7).

## D. Database

- Schema, migrations, repository and services: implemented, tested against
  PostgreSQL 17 locally and in CI (195 checks).
- Production: no database connected. Nothing was created on the owner's
  account.
- Old JSON store: never writable on Vercel, so there were no production
  records. The development file (2 records, 8 log lines) was left untouched;
  `scripts/db-import-json.mjs` can import it.

## E. SEO

- Sitemap: 200, 229 URLs; each answers 200 with a self-referencing canonical,
  one `<h1>`, Open Graph and Twitter tags, parsable structured data, no
  `noindex`. No duplicate titles or descriptions.
- Meta descriptions: 13 were over 160 characters; now 0.
- Titles: 17 over 60 characters (16 articles, the home page). Reviewed one by
  one and kept (SEARCH_CONSOLE §6).
- Unknown URL: 404 with `noindex`.
- **Google indexing: not verified.** Search Console was not accessible.
  Sitemap submission: not verified. Steps and a record table are in
  SEARCH_CONSOLE §4 and §8.

## F. Analytics (GA4 `G-QVREJM3Q1C`)

Tested in a browser on production with every hit intercepted, so nothing
reached the real property.

- One tag, initialised once.
- One `page_view` on first load, on each client-side navigation, on back, on
  forward and on reload.
- No `page_view` on theme switching.
- `/admin` loads no tag and sends nothing.
- Authorized session sends nothing: verified locally only (needs a database).
- GA4 Realtime: not verified (needs the owner's Google account).

## G. Performance

- Public pages are still prerendered; production answers from the edge cache
  (`X-Vercel-Cache: HIT`). Session and grant responses are `private, no-store`.
- Local lab numbers, production build, phone profile with 4× CPU throttle:
  LCP 1.2 to 1.5 s, CLS 0, blocking time 1.0 to 2.5 s (noisy between runs).
  Desktop: LCP about 0.2 s, blocking time 0.
- Loading the Google tag later (`lazyOnload`) was tried and measured. It did
  not improve blocking time consistently (two pages better, two worse), so
  the official component was kept. Field data (Core Web Vitals) is not yet
  available.

## H. UI

- Production, 3 themes × 10 widths (320 to 1920) × 8 page types: 240 of 240
  with no horizontal overflow, no console error, correct theme; Premium Black
  background is `rgb(0, 0, 0)`.
- Local production build: 229 routes on desktop and mobile, 11 widths, axe
  with no violations in the three themes.
- No visual design change in this release apart from the admin dashboard
  (CV upload, notices, new-link button).

## I. Tests run

| Suite | Where | Result |
| --- | --- | --- |
| `tsc --noEmit` | local, CI | clean |
| ESLint | local, CI | clean |
| Confidentiality suite | local, CI | 91 passed, 0 failed |
| Authentication suite | local, CI | 156 passed, 0 failed |
| Database suite (PostgreSQL 17) | local, CI | 195 passed, 0 failed |
| Article audit | local | 0 errors |
| `next build` | local, CI, Vercel | succeeded |
| `check:site` | local, CI, **production** | 229 pages OK |
| `check:functions` | local, CI, **production** | 209 passed, 0 failed |
| `check:browser` | local | OK |
| End-to-end browser run, full | local with database | 60 passed, 0 failed |
| End-to-end browser run, read-only | **production** | 23 passed, 0 failed, 2 skipped |
| Layout matrix | **production** | 240 passed, 0 failed |

Skipped or not run, and why:

- Production admin sign-in, approval, magic link, CV upload and download:
  need the admin password and a database.
- Production contact submission and real email delivery: no provider key.
  Local delivery was not tested either; the 503 path was.
- `check:browser` against production: it does not intercept analytics, so it
  was not pointed at the live property.
- Search Console and GA4 Realtime: need the owner's Google account.

## J. Owner actions, in order

1. Ask GitHub Support to purge the old commits and pull-request refs, and
   delete or replace the `v1.0.0` release asset (SECURITY §6).
2. Connect a PostgreSQL database to Production and redeploy (DEPLOYMENT §2).
3. Sign in at `/admin/access-requests` and upload the CV.
4. Set `RESEND_API_KEY`, and `EMAIL_FROM` on a verified domain (DEPLOYMENT §3).
5. Set `CV_CONTACT_PHONE` if the phone number should be released by the gate.
6. Submit the sitemap and fill in SEARCH_CONSOLE §8.
