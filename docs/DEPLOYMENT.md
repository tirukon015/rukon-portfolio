# Deployment

Hosting is Vercel (project `rukon-portfolio`). A push to `main` builds and
releases Production; other branches build previews. No secret value appears
in this file.

## 1. Environment variables (Vercel > Settings > Environment Variables, Production)

| Name | Needed for | Notes |
| --- | --- | --- |
| `ACCESS_SECRET` | access requests, magic links, visitor sessions | at least 32 characters; keep stable |
| `ADMIN_SECRET` | admin session cookie | at least 32 characters; keep stable |
| `ADMIN_PASSWORD` | admin sign-in | at least 12 characters |
| `CV_ACCESS_SECRET` | CV grant cookie | at least 16 characters |
| `DATABASE_URL` | all stored data (see [DATABASE](DATABASE.md)) | pooled PostgreSQL connection string; `POSTGRES_URL` is read as a fallback |
| `RESEND_API_KEY` | contact form, owner notifications, visitor emails | without it `/api/contact` answers 503 and links are shown only in the dashboard |
| `EMAIL_FROM` | emails to visitors | an address on a domain verified in Resend. Without it only the owner can be emailed. |
| `CV_CONTACT_PHONE`, `CV_CONTACT_EMAIL`, `CV_CONTACT_ADDRESS` | details released by the CV gate | no phone is shown unless `CV_CONTACT_PHONE` is set; email falls back to the public address, address to the public city |
| `CV_DOCUMENT_URL`, `CV_DOCUMENT_TOKEN` | optional remote CV source | used only when no CV is stored in the database |
| `GITHUB_TOKEN` | contribution heatmap and stats | |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 | public value, inlined at build time; Production only |

A changed variable takes effect on the next deployment. Template for local
work: `.env.example` → `.env.local` (git-ignored).

## 2. First-time setup of storage

Do once. Until it is done, access requests and the CV download answer 503.

1. Create a PostgreSQL database. In Vercel: Storage > Create Database > a
   Postgres provider (Neon is offered there with a free plan; check the
   current plan limits before choosing). Connect it to this project for the
   **Production** environment. That sets `DATABASE_URL` (or `POSTGRES_URL`).
   Any other PostgreSQL 14+ works: add its pooled connection string as
   `DATABASE_URL` by hand.
2. Redeploy Production (Deployments > latest > Redeploy). The build applies
   `db/migrations/` before `next build`.
3. Open `/admin/access-requests`, sign in. The storage warning should be
   gone. Use "Upload PDF" to store the PDF.
4. Request the CV on `/cv` and download it; submit a test request on
   `/access` and approve it.

## 3. Email setup

1. Create a Resend API key; add it as `RESEND_API_KEY`.
2. To email visitors (approval links), verify `rukon.dev` in Resend and set
   `EMAIL_FROM` to an address on it.
3. Redeploy, then send one message through the contact form to yourself.

## 4. Release procedure

1. Branch, change, and run locally: `npm run typecheck`, `npm run lint`,
   `npm test`, `npm run build`.
2. Against the started build: `npm run check:site`, `npm run check:functions`,
   `npm run check:browser`. With a throwaway database and `VERCEL=1`, also
   `npm run check:languages` (it changes language settings; local only).
3. Open a pull request. CI (`.github/workflows/build.yml`) runs the same
   checks with a PostgreSQL service and `npm audit`. Do not merge on red.
4. Merge to `main`. Vercel builds; a Production build runs pending
   migrations first. A failed migration or build leaves the previous
   deployment live.
5. Confirm the deployment is Ready and that `www.rukon.dev` serves the new
   commit, and that GitHub Actions "Verify production" is green. It runs
   `check:site`, `check:functions` and `check:analytics` against the live site.

## 5. Rollback

- Code: Vercel > Deployments > previous deployment > Promote (Instant
  Rollback). Migrations are forward-only and written to be compatible with
  the previous release, so a code rollback does not need a schema rollback.
- Data: see DATABASE §5.

## 6. Caching model

- `app/[locale]/(site)`: prerendered, served with a shared-cache lifetime. These pages
  never read a cookie.
- A request with a session cookie is rewritten by `src/proxy.ts` to
  `app/[locale]/private`, which verifies the session per request and answers
  `Cache-Control: private, no-store`.
- `/` and the addresses of a disabled language are redirects sent `no-store`.
  Language settings reach cached pages through the tag `i18n-config`.
- API routes that read a cookie or return private data send `no-store`.

## 7. After a deploy: quick manual check

Home page in the three themes; `/work`, one project, one article; `/cv`
request and download; `/access` request; admin sign-in, approve, sign-out;
contact form; no console errors.
