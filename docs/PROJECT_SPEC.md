# Project specification: rukon.dev

The functional specification of the portfolio as it is. The current code is the
source of truth; this file says what it does and what must not change by
accident. Baseline: `main` @ `ac88d39` (2026-09-25).

Related: [DESIGN_SYSTEM](DESIGN_SYSTEM.md) · [ARCHITECTURE](ARCHITECTURE.md) ·
[COMPONENT_MAP](COMPONENT_MAP.md) · [FEATURES](FEATURES.md) · [CHANGELOG](CHANGELOG.md)

---

## 1. Purpose

A personal portfolio and technical blog for Touhidul Islam Rukon. It should let a
recruiter or hiring manager understand quickly who the owner is (IT Systems &
Operations Lead, web and software), what was built, what the owner personally did,
and how the systems work, backed by evidence (real screenshots, status tables,
tests, links), never by unverified claims.

Production host: `https://www.rukon.dev` (apex redirects to `www`; see
`site.canonicalHost`). Deployed on Vercel from `main`.

## 2. Routes

Pages are under their language: `/work` below is `/en/work`, and the homepage
is `/en`. Languages: ARCHITECTURE §3a.

| Route | Type | Content |
| --- | --- | --- |
| `/` | per request | Redirects a visitor to the homepage in their language |
| `/en` | static | Homepage (sections in §3) |
| `/work` | static | All projects as HR cards, filterable by category |
| `/work/[slug]` | SSG | Level 1: HR project overview |
| `/work/[slug]/case-study` | SSG | Level 2: full technical case study |
| `/blog` | static | Article index with category filter |
| `/blog/[slug]` | SSG | Article; per-article OG image at `/blog/[slug]/opengraph-image` |
| `/work/[slug]/opengraph-image` | SSG | Share image of a project without `shareImage` |
| `/blog/category/[slug]` | SSG | Category page (6 categories) |
| `/cv` | static | CV request-access gate and viewer |
| `/feed.xml` | static | RSS feed of articles |
| `/sitemap.xml`, `/robots.txt` | static | Generated from content |
| `/llms.txt` | static (hourly) | Plain-text site map for language models, from public data only |
| `/llms-full.txt` | static (hourly) | Long form of `/llms.txt`: projects in full, all articles listed. Both send `noindex` |
| `/BingSiteAuth.xml` | static | Bing ownership file from `BING_SITE_AUTH`; 404 without it |
| `/index.md` | static (hourly) | The homepage as Markdown (canonical header points at `/`) |
| `/opengraph-image`, `/icon` | static | Generated site images |
| `/api/contact` | POST | Contact form → Resend email |
| `/api/cv/request-access` | POST | Issues a signed CV access grant |
| `/api/cv/contact` | GET | Gated contact details (needs a grant) |
| `/api/cv/document` | GET | Gated CV PDF (needs a grant) |

Project slugs today: `rpoms`, `rpoms-print-engine`, `erth`, `researchforge`,
`rpoms-ai`, `itms`, `drivekeep`, `spendrop`, `rukon-link`. Both project routes are generated from
`src/content/projects.ts`; adding a project there creates both pages, the sitemap
entries and the homepage card.

Old blog URLs permanently redirect (`next.config.ts` `permanentRedirects`). **Never
delete a redirect**; indexed links depend on them. Convenience aliases for
guessed URLs (`/about`, `/resume`, `/rss.xml`, …) are `aliasRedirects`, deliberately
temporary (307) so a real page can replace one later.

## 3. Homepage structure (in order, `src/app/[locale]/(site)/page.tsx`)

1. **Hero** (`#hero`): statement headline, paragraph, CTA "See the work" and a
   Resume link, "now" facts (Role / Shipped / Live / Status), and the portrait
   spotlight.
2. **Selected Work** (`#work`): three visual tiers from project data:
   flagship (RPOMS: copy, facts row, workflow + ecosystem panel; the
   full-width screenshot was removed on request on 2026-10-01), featured (alternating screenshot/mark + copy), then an
   "Other work" list.
3. **GitHub activity**: live contribution heatmap (server-fetched, cached 1 h), with a stats
   block under it (cached 24 h) that is left out when its query fails. No hardcoded numbers.
4. **What I Build** (`#capabilities`): five capability areas, each naming the
   projects that evidence it, then the stack as one sentence.
5. **Experience**: roles from `src/content/experience.ts`.
6. **About** (`#about`).
7. **Latest writing**: most recent articles.
8. **Contact** (`#contact`): form to `/api/contact`, email link, socials.

Header nav: Work · About · Blog · Resume · Contact, plus the theme selector (Light, Dark, Premium Black). Anchor
items highlight by scroll position on `/`, route items by pathname elsewhere.

## 4. Project pages: the two-level model

- **Level 1, `/work/[slug]`**: scannable in 10–20 seconds. Value proposition,
  summary, optional `previewFigure` screenshot, role / context / period /
  category, key highlights, technologies, CTA to the case study, links,
  confidentiality notice if confidential, related articles.
- **Level 2, `/work/[slug]/case-study`**: header with role, affiliation,
  timeline; workflow strip; related-systems band (if `ecosystem`); numbered
  sections with paragraphs, figures (normal or `wide`) and notes; "What's live,
  and what isn't" status table; grouped tech stack; limitations; "What's next"
  (roadmap); source links; confidentiality notice; related writing.

Content rules for every project (enforced by review, not code):

- **Status honesty.** `status` states are `implemented` (live), `available`
  (built, not live) and `not-connected`. Never mark planned, demo, local-only or
  unreleased work as `implemented`.
- **Evidence.** Every number in `summary`, `facts` or highlights must be
  checkable in the project's repository or case study. No invented metrics.
- **Screenshots** are of the real application. For confidential work (RPOMS)
  they are taken on synthetic demo data only; `confidentialNotice` says so.
- **Private repositories** link to the GitHub profile with the label
  "GitHub profile (X repository is private)", never to a URL that 404s for
  visitors.

## 5. Blog

173 articles in `src/content/posts/articles/*.ts` (all published, see `publishedPosts()`), registered in
`src/content/posts/index.ts`. Six categories (`src/content/categories.ts`):
Building Real Systems, Full-Stack Development, AI & Automation, UI/UX & Product,
Developer Journey, Malaysia & Cyberjaya. Articles can list `relatedProjects`,
which feeds "Writing from this work" on project pages. Body blocks: paragraphs,
list, code, callout, flow, image, table.

## 6. CV access

`/cv` is a request-access gate: name + email → `/api/cv/request-access` issues an
HMAC-signed grant (`CV_ACCESS_SECRET`). With the grant, the page can fetch the
contact details (`/api/cv/contact`, from `CV_CONTACT_*` env vars, never in client
bundles) and the PDF (`/api/cv/document`, from the `private_documents` table,
else `CV_DOCUMENT_URL`). The owner uploads the PDF in the admin dashboard.
Requests are recorded in PostgreSQL (`cv_access_requests`). No phone number
is released unless `CV_CONTACT_PHONE` is set.

> **Historical exposure:** the PDF was tracked in this **public** repository
> until 2026-12-09. History was rewritten that day to remove it; what the
> rewrite could not reach is listed in SECURITY §6.

## 6a. Portfolio access, admin sign-in and their secrets

Confidential names are shown only to a visitor with an approved access request
(`/access` → owner approves by email link or in `/admin/access-requests` →
magic link → session cookie). The owner signs in to the admin dashboard with a
password.

Exception (owner decision, 2026-12-21): two project titles match the names in
their own logos and are public, exactly as written: "BBTech Laptop Tool" and
"ERTH E-Waste Recycling Platform" (`OWNER_APPROVED_PUBLIC_NAMES` in
`lib/confidentiality/registry.ts`). Every other mention of either business is
still anonymized, and the leak scans strip only those exact strings.

| Secret | Protects | Minimum | If missing or invalid in production |
| --- | --- | --- | --- |
| `ACCESS_SECRET` | Decision links, magic links, visitor session cookies (HMAC-SHA256) | 32 chars | `/api/access/request` answers 503; approvals answer 503; no link or session verifies |
| `ADMIN_SECRET` | Admin session cookie (HMAC-SHA256) | 32 chars | `/api/admin/login` answers 503; no admin session verifies |
| `ADMIN_PASSWORD` | Admin sign-in | 12 chars | `/api/admin/login` answers 503 |
| `CV_ACCESS_SECRET` | CV grant cookie (§6) | 16 chars | `/api/cv/request-access` answers 503; no grant verifies |

Rules, all enforced in `src/lib/access/secrets.ts` and tested by `npm test`:

- **No fallbacks.** A missing, too-short or retired-default value means the
  feature is closed. Nothing is ever signed or checked with a built-in value.
- **Four separate values.** The password is not a signing key and the keys are
  not shared between purposes.
- **Development** generates a random signing key per process when one is
  unset, so local flows work with no setup. The admin password is never
  generated: set `ADMIN_PASSWORD` in `.env.local` to use the dashboard locally.
- **Expiry.** Admin session 24 h; visitor session until the approval expires
  (1 to 90 days, default 7); CV grant 12 h. Expiry is inside the signed payload
  and is checked on every request. A visitor session is also checked against
  the stored request, so revoking takes effect immediately.
- **Rotation.** Changing a secret in Vercel and redeploying invalidates every
  token that secret signed. There is no grace key: rotate `ADMIN_SECRET` to
  sign the owner out everywhere, `ACCESS_SECRET` to end every visitor session
  and outstanding link.
- **Logs and responses** name a variable at most; they never contain a value.

## 7. Responsive behaviour

- Designed mobile-first; verified at 390, 834 and 1440 px with no horizontal
  overflow.
- Header collapses to a menu button below `md` (768 px).
- Hero: one column below `lg`, portrait under the copy; two columns from `lg`.
- Case-study figures marked `wide` break out of the 768 px reading column to up
  to 1152 px from `md`, always keeping a 2 rem margin.
- Heatmap scrolls horizontally inside its own container on narrow screens.

## 8. External integrations

| Integration | Used for | Env | If missing |
| --- | --- | --- | --- |
| Resend | Contact form, owner notifications, visitor links | `RESEND_API_KEY`, `EMAIL_FROM` | `/api/contact` answers 503; links are shown in the dashboard only |
| GitHub GraphQL | Contribution heatmap and stats | `GITHUB_TOKEN` (`repo` scope for private-repo languages) | section shows an "unavailable" state; stats block is omitted |
| PostgreSQL | Access requests, audit log, sessions, rate limits, CV PDF | `DATABASE_URL` | storage features answer 503; public pages unaffected |
| CV storage (optional remote) | Gated PDF when none is in the database | `CV_DOCUMENT_URL`, `CV_DOCUMENT_TOKEN` | `/api/cv/document` answers 503 in production |
| Google Analytics 4 | Visitor analytics (property "Portfolio", stream "Rukon Portfolio") | `NEXT_PUBLIC_GA_ID`, Production only | the tag is not rendered; nothing is sent |
| Vercel | Hosting | n/a | n/a |

**Analytics rules.** The Google tag is rendered once per document, by
`SiteChrome` in the public route tree only, through
`components/analytics/google-analytics.tsx`. The session tree (`app/[locale]/private`)
never renders it, and `src/proxy.ts` sends every request that carries a
visitor or admin session cookie to that tree, so it is left out for an
authorized session (unlocked pages show confidential names, and Enhanced
Measurement reports outbound link URLs) and for the owner's admin session. It
is also left out on any document loaded under `/admin`. A session that began
on a public page which had already loaded the tag is switched off with
Google's `ga-disable-<id>` flag (`AnalyticsOptOut`). Page titles are always built from
the public projection (`generateMetadata` never passes `isAuthorized`), so a
title cannot carry a confidential name. Page views come from GA4 Enhanced
Measurement ("Page changes based on browser history events"), not from code.

## 9. Constraints: do not change by accident

1. **Two-level project flow** and its URLs (`/work/[slug]`, `/work/[slug]/case-study`).
2. **Status honesty** (§4). This is the site's credibility.
3. **Dark is the foundation theme**; light is `[data-theme="light"]`. Theme is set
   before paint by `next-themes`; do not add a client-side theme read that
   causes a flash.
4. **Canonical host is `www.rukon.dev`**; all absolute URLs come from `src/lib/seo.ts`.
5. **Structured data mirrors visible content.** Remove the JSON-LD when a section is removed.
6. **Redirects in `next.config.ts` are permanent**; add, never remove.
7. **No client-side exposure of contact details**; they stay server-side behind the CV grant.
8. **Next.js 16 conventions**: read `node_modules/next/dist/docs/` before using an
   API; for example `next/image` `priority` is deprecated in favour of `preload`.
9. **One design system** (see DESIGN_SYSTEM). No second palette, font or button style.
10. **One analytics tag, no manual `page_view`, never for authorized sessions**
    (§8). Do not add a second Google tag or GTM container, do not send page
    views from a `usePathname` effect, and keep `generateMetadata` on the
    public projection.
