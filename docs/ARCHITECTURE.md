# Architecture

How the portfolio is built. Baseline `ac88d39`.

## 1. Stack

| | |
| --- | --- |
| Framework | Next.js **16.3.2**, App Router (read `node_modules/next/dist/docs/` before using an API; it differs from older Next) |
| UI | React 19.2.8, TypeScript 5 (strict), Tailwind CSS v4 via `@tailwindcss/postcss` |
| Runtime deps | `next`, `react`, `react-dom`, `next-themes`, `lucide-react` only |
| Lint | ESLint 9 with `eslint-config-next` (core-web-vitals + typescript) |
| Tests | `npm test` (confidentiality suite + auth/session-routing suite), `audit:articles`, `check:site`, `check:browser` |
| Hosting | Vercel, deploys `main`; canonical host `www.rukon.dev` |

Keep the dependency list this short. Add a package only when the platform
cannot do the job.

## 2. Directory structure

```
src/
  app/                    routes (App Router)
    layout.tsx            document shell: fonts, ThemeProvider, site metadata, Person + WebSite JSON-LD. No cookie
    (site)/               the PUBLIC tree (a route group: no URL segment). Prerendered
      layout.tsx          SiteChrome with analytics
      page.tsx            homepage: composes section components
      work/ blog/ cv/     /work, /work/[slug], /work/[slug]/case-study, /blog…, /cv
      access/ admin/      request form + token route; admin dashboard (authenticates itself)
    private/              the SESSION tree: the same pages, session verified per request
    api/                  contact, cv/*, access/*, admin/*, media
  proxy.ts                rewrites a request with a session cookie to private/; 404s /private/*
    feed.xml/ llms.txt/ llms-full.txt/ index.md/ sitemap.ts robots.ts opengraph-image.tsx icon.svg apple-icon.png not-found.tsx globals.css
  components/
    layout/               header, footer
    sections/             homepage and page sections
    pages/                views shared by both trees (work index, project, case study, article)
    work/                 project cards and filter
    blog/                 post list and body renderer
    ui/                   primitives (Container, Reveal, Button, Tag, …)
    seo/json-ld.tsx
  content/                ALL site content as typed TS modules (no CMS)
  lib/                    seo, cv-access/, github/, hooks, utils
public/images/            project screenshots, diagrams, marks, social images
db/migrations/            forward-only SQL migrations (see DATABASE.md)
private/                  git-ignored; local-only files (a CV copy for development)
docs/                     this documentation
```

## 3. Rendering model

- **Server components by default.** Pages and sections render on the server
  and read content modules directly. Only these are client components:
  `layout/header.tsx` (mobile menu, active section), `sections/contact.tsx`
  (form), `sections/cv-access.tsx` (gate flow), `work/work-filter.tsx`,
  `ui/reveal.tsx`, `hero-spotlight.tsx`, `cursor-grid.tsx`,
  `heatmap-tooltip.tsx`, `copy-prompt-button.tsx`, `theme-provider.tsx`, `theme-toggle.tsx`, and hooks in
  `lib/use-*.ts`.
- **Rule:** make a component client-side only for interaction or browser APIs.
  Keep data and copy in server components and pass plain props down.
- **Static generation:** every public page is prerendered. `/work/[slug]`, the
  case studies, articles and categories use `generateStaticParams` from the
  content modules; pages that list articles revalidate hourly (the editorial
  schedule). `/cv` is static (the `?from=` label is read in the browser).
  `/feed.xml` is `force-static`.
- **Two route trees, one set of URLs.** Confidential names are shown only to a
  visitor with an approved session, and a page that reads a cookie cannot be
  prerendered or cached. So the pages exist twice:
  - `app/(site)` reads no cookie, always renders the public projection, and is
    served from the cache. Never add a session check here.
  - `app/private` renders the same views after `isAuthorizedSession()`, per
    request, never cached. Its layout shows the session bar and no analytics.
  - `src/proxy.ts` rewrites a page request to `/private/...` when it carries
    the visitor or admin session cookie, and answers 404 to any direct request
    for `/private`. Its matcher uses `has: cookie`, so it does not run at all
    for an anonymous visitor.
  - The proxy checks only that a cookie is **present**. It grants nothing: the
    signature, expiry and revocation are checked in the private tree, and a
    cookie that does not verify gets the public projection. The failure mode of
    the routing is "signed-in visitor sees the public page", never the reverse.
  - The four session-dependent pages live in `components/pages/*` as views that
    take `isAuthorized` as a prop; both trees' route files are thin wrappers.
    Pages that are the same for everyone are re-exported into `app/private` so
    the session bar stays on every page. A new page needs a file in both trees
    and an entry in `MIRRORED` (`lib/access/session-routing.ts`).
  - Metadata is always built from the public projection, in both trees.
  - Signing out is a full page load, which also drops the router's cached
    pages from the signed-in session.
  - `scripts/verify-auth-config.ts` asserts all of this (no session read in the
    public tree, the root layout or the views; routing table; cookie names).
- **Revalidation:** the GitHub fetches revalidate: the heatmap every 3600 s (tag
  `github-contributions`), the stats every 86400 s (tag `github-stats`). Both go
  through `lib/github/graphql.ts`, the only module that reads `GITHUB_TOKEN`.

## 4. Content and data flow

```
src/content/*.ts  ──►  page / section components  ──►  HTML at build time
   projects.ts         (typed props)                    + metadata + JSON-LD
   posts/…             sitemap.ts, feed.xml, llms.txt, robots.ts read the same modules
```

- **projects.ts** is the single source for project cards, `/work`, both project
  pages, the sitemap and the homepage tiers. Types (`Project`,
  `CaseStudySection`, `CaseStudyFigure`, `ProjectStatusItem`, …) are declared at
  the top of the file; optional fields render only when present.
- **posts/** holds one file per article plus `index.ts` registering them;
  `types.ts` defines the block types.
- **site.ts** holds identity, hero copy, the meta description, nav and links.
  `skills.ts` holds capabilities and the stack; `experience.ts`, `about.ts`,
  `cv.ts` and `education.ts` hold their sections.
- **Server-only content.** `projects.ts`, `experience.ts`, `posts/index.ts`,
  `lib/seo.ts` and `lib/confidentiality/*` start with `import "server-only"`.
  They hold the full project data, so a client component that imports a value
  from them fails the build instead of shipping that data to the browser.
  Client components import types only (`import type`), or small data-free
  modules such as `content/project-categories.ts` (the `/work` filter's
  categories). Scripts that import these modules run with
  `npx tsx --conditions=react-server …`.
- **Lists render on the server.** `/work` renders every card on the server and
  hands the client filter only `{slug, categories, card}`; the blog index is
  paginated (`BLOG_PAGE_SIZE`). `publishedPosts()` caches the projected list
  per Malaysian day, so listings do not re-run the projection per request.
- **Verification.** `npm run check:site` and `npm run check:browser` run
  against a started build (CI does both); public images are OCR-checked when
  screenshots change (see the private update-system repo for the procedure).
- **Public slugs only.** Projects with a confidential affiliation are served at
  their public slugs. `next.config.ts` redirects older aliases and original
  slugs *to* the public slug, never the reverse.
- Content has no database and no CMS: content changes are code changes.
  PostgreSQL holds only operational data (access requests, audit log,
  sessions, rate limits, the CV PDF); see [DATABASE](DATABASE.md).

## 5. API routes

| Route | Method | Behaviour |
| --- | --- | --- |
| `/api/contact` | POST | Same-origin only. Validates name/email/subject/message, drops trap-field submissions, rate limit and duplicate suppression → `sendEmail` (Resend REST). 400 validation, 429 limit, 503 when unconfigured, 502 on provider failure |
| `/api/cv/request-access` | POST | Validates name/email → records in `cv_access_requests` when a database is configured → sets the signed grant cookie |
| `/api/access/request` | POST | Stores a pending request; one generic answer whatever the outcome; 503 without secret or database |
| `/api/access/decision` | GET, POST | GET shows a confirmation page; POST approves or rejects a pending request from a signed owner link |
| `/access/verify` | GET, POST | GET shows a confirmation page; POST consumes the single-use magic link and sets the session cookie |
| `/api/access/logout`, `/api/admin/logout` | POST | End the session server-side and clear the cookie |
| `/api/admin/login` | POST | Password check with shared rate limits; creates an admin session row |
| `/api/admin/requests/[id]/action` | POST | approve, reissue, reject, revoke; admin session and exact origin required |
| `/api/admin/cv` | GET, PUT | Stored CV status; upload a PDF (at most 4 MB) to `private_documents` |
| `/api/cv/contact` | GET | 401 without a valid grant; returns `CV_CONTACT_*` values; `no-store` |
| `/api/cv/document` | GET | 401 without a valid grant; serves the PDF from `private_documents`, else `CV_DOCUMENT_URL`; a local `private/cv/` file is read only outside production |

`lib/cv-access/` is the only server library with its own structure: `grant.ts`
(HMAC token and cookie), `protected-contact.ts`, `document.ts`, `types.ts`,
`postgres-service.ts`, and `index.ts` (chooses the implementation).

`lib/access/` holds portfolio access and admin sign-in: `secrets.ts` (the
only reader of `ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD` and
`CV_ACCESS_SECRET`; no fallbacks, values read per call so a build needs none),
`service.ts` (requests, approvals, token signing and verification), `store.ts`
(the PostgreSQL repository; the only file with access-request SQL),
`interstitial.ts` (the confirmation page for emailed links).
`lib/db/client.ts` owns the connection pool, `lib/rate-limit.ts` the shared
limits, `lib/request-origin.ts` the cross-site check, `lib/email.ts` delivery.
See [SECURITY](SECURITY.md). Functions that create a token throw
`MissingSecretError` without their secret and the routes answer 503; functions
that verify a token answer false. See PROJECT_SPEC §6a.

## 6. SEO architecture (`src/lib/seo.ts`)

- `BASE_URL` / `absoluteUrl()` build every absolute URL from `site.canonicalHost`.
- `openGraphFor()` / `twitterFor()` always re-apply site defaults (a child
  route's `openGraph` replaces the parent's rather than merging); both accept an
  optional per-page image (projects pass `shareImage`).
- Titles: the root template appends the full name. Articles, project pages and
  case studies use `brandedTitle()` as an absolute title instead: " | Rukon"
  when the whole fits in 60 characters, the page's own words alone when not.
  Projects take `seoTitle` from `projects.ts`.
- The root layout sets no canonical and no `og:url` (a 404 would inherit
  them); every page declares its own, the homepage in `app/(site)/page.tsx`.
- `Person` carries one `jobTitle` (`site.jobTitle`) and no `worksFor`: the
  employer is confidential, and an organisation that cannot be named is
  left out. The node is identical for every visitor.
- Ids: a page keeps its URL as `@id` (`WebPage`, `CollectionPage`,
  `CreativeWork` for a project); an article on it is `<url>#article`.
- Dates in structured data and sitemap `lastmod` come from real records only:
  an article's `date` / `updated`, a project's `published` / `updated` (read
  from git history). Pages with no such record carry none.
- `/llms.txt`, `/llms-full.txt` and `/index.md` are not in the sitemap.
- `/access` is crawlable but `noindex` (meta + `X-Robots-Tag`), so the
  directive can be read; `/access/verify`, `/admin`, `/api/` are disallowed.
- JSON-LD through `components/seo/json-ld.tsx`: `Person` + `WebSite` in the
  layout, `ProfilePage` on `/`, `CreativeWork` / `TechArticle` + `BreadcrumbList`
  on project pages, article schema on posts. Structured data must mirror visible content.
- Meta descriptions: homepage `site.metaDescription`; project overview uses
  `hrOverview.valueProposition`. Keep them near or under 160 characters.

## 7. Styling architecture

Tailwind v4 with CSS-first config: tokens in `globals.css` (`:root`, the light
override, and `@theme inline` mapping to utilities). No `tailwind.config`.
Component-specific CSS (hero portrait mask, heatmap, CV reveal) lives in
`globals.css` under clear comments. `cn()` in `lib/utils.ts` is a plain class
join (no tailwind-merge), except `Container`, which checks for `max-w-*` itself.
See [DESIGN_SYSTEM](DESIGN_SYSTEM.md).

## 8. Environment variables (names only)

| Name | Required | Purpose |
| --- | --- | --- |
| `CV_ACCESS_SECRET` | production | HMAC key for CV grants (≥16 chars) |
| `ACCESS_SECRET` | production | HMAC key for portfolio-access decision links, magic links and visitor sessions (≥32 chars) |
| `ADMIN_SECRET` | production | HMAC key for the admin session cookie (≥32 chars) |
| `ADMIN_PASSWORD` | for admin sign-in, every environment | Password for `/admin/access-requests` (≥12 chars) |
| `DATABASE_URL` (or `POSTGRES_URL`) | production | PostgreSQL connection string; without it storage features answer 503 |
| `CV_CONTACT_EMAIL`, `CV_CONTACT_PHONE`, `CV_CONTACT_ADDRESS` | for the gate | Gated contact details; no phone is released unless set |
| `CV_DOCUMENT_URL`, `CV_DOCUMENT_TOKEN` | optional | Remote CV PDF source, used when none is stored in the database |
| `RESEND_API_KEY` | for contact form and notifications | Email delivery |
| `EMAIL_FROM` | to email visitors | Sender on a domain verified in Resend |
| `GITHUB_TOKEN` | for heatmap and stats | GitHub GraphQL contributions; `repo` scope lets the language mix include private repositories |
| `NEXT_PUBLIC_GA_ID` | optional, Production only | GA4 measurement ID; analytics loads only when set. Public value, inlined at build time |

Template: `.env.example`. Real values live in `.env.local` (git-ignored) and in
Vercel. Changing a Vercel variable needs a redeploy.

## 9. Deployment assumptions

- Vercel builds `main` on push (production). Other branches build previews.
- A Production build runs `scripts/db-migrate.mjs --if-configured` before
  `next build` (`vercel-build` script). See [DEPLOYMENT](DEPLOYMENT.md).
- Security headers (CSP, nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN,
  COOP, Permissions-Policy, HSTS) come from `next.config.ts`. The CSP has no
  nonces because public pages are prerendered, so it allows inline scripts
  and restricts sources instead (SECURITY §5).
- Images: default `next/image` optimiser (Next 16 default quality 75), no remote patterns.

## 10. Architectural decisions (keep unless deliberately revisited)

1. **Content as typed TS, not a CMS**: type errors catch broken content at build time.
2. **Two-level project model** (overview → case study), driven by one `Project` type.
3. **Optional fields render only when present**, so projects can be as deep as their evidence.
4. **Theme swap in CSS, not JS**, so there is no flash and components stay server components.
5. **Integrations chosen by environment variables** and failing soft (the
   heatmap hides, contact answers 503) rather than breaking the page.
6. **CSP without nonces**: static pages cannot carry one, so sources are
   restricted and inline is allowed. Revisit only if pages stop being static.
7. **PostgreSQL for operational data only**, reached through one client
   module and one repository per feature; the site still serves without it.
