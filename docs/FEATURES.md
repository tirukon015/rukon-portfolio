# Features

Implemented functionality, as of the date in the last CHANGELOG entry. Update
this list whenever a feature is added, removed or changed.

Status: **Live** = in production code; **Partial** = works with a stated limitation.

## Navigation and layout

| Feature | Status | Where |
| --- | --- | --- |
| Sticky header with anchor nav and active-section highlight on `/` | Live | `layout/header.tsx`, `lib/use-active-section.ts` |
| Route-based active nav on inner pages | Live | `layout/header.tsx` |
| Mobile menu (below 768 px) | Live | `layout/header.tsx` |
| Three themes (Light, Dark, Premium Black) chosen from a header menu, system default for new visitors, no flash | Live | `theme-provider.tsx`, `theme-toggle.tsx` |
| Language in every address; old addresses redirect permanently | Live | `app/[locale]/`, `next.config.ts` |
| First visit to `/` goes to the visitor's language | Live (Germany gets German by default; everyone else English) | `app/route.ts`, `lib/i18n/config.ts` |
| German, Malay, Bangla | Live: all 18 projects and 184 articles translated (2026-12-24) | `content/locales/`, `lib/i18n/` |
| Language menu in the header | Live (all four languages enabled) | `layout/language-switcher.tsx` |
| Language settings for the owner | Built; saving needs `DATABASE_URL` | `/admin/language-settings` |
| Breadcrumbs on inner pages (with BreadcrumbList schema) | Live | `ui/breadcrumbs.tsx` |
| Custom 404 (noindex, no canonical) | Live | `next.config.ts` rewrite to `app/[locale]/(site)/[...rest]` (unknown addresses), `app/[locale]/(site)/not-found.tsx` (a page calling `notFound()`) |

## Homepage

| Feature | Status | Where |
| --- | --- | --- |
| Hero: statement, CTA, Resume link, verifiable "now" facts | Live | `sections/hero.tsx`, `content/site.ts` |
| Hero cursor grid | Live | `cursor-grid.tsx` |
| Hero portrait spotlight (soft resting glimpse, a focused spot once the pointer is within 72 px of the portrait, tap toggle on touch) | Live | `hero-spotlight.tsx` |
| Tiered Selected Work: flagship with facts, workflow and ecosystem (no screenshot since 2026-10-01); featured blocks always show the project mark (screenshot stays on the project page and `/work`); "Other work" rows | Live | `sections/featured-work.tsx` |
| Live GitHub contribution heatmap with tooltip | Live (needs `GITHUB_TOKEN`) | `sections/github-activity.tsx` |
| GitHub stats under the heatmap: active days, longest streak, language count, previous-year commits, language bar (top 5 + Other; each repository counts once, split by its own language mix, not summed bytes). Hidden when the query fails; private-repo languages need the token's `repo` scope | Live (needs `GITHUB_TOKEN`) | `sections/github-activity.tsx`, `lib/github/stats.ts` |
| Repository strip under the stats: total (only when the token can see private repositories), public, stars, forks, three public repositories, link to `/github` | Not shown since 2026-12-21: the homepage GitHub section is back to d47516d. Component kept for reuse | `components/github/repository-summary.tsx`, `lib/github/repositories.ts` |
| Work section in the original design (d47516d): RPOMS flagship block, then alternating featured blocks (mark beside name, tagline, summary, role, tech) for ITMS, Print Engine, BBTech Laptop Tool, ERTH E-Waste Recycling Platform and ResearchForge, then the "Other work" list (professional and university projects, including Inspection Hub and Router Retest & Distribution) and a "Personal & hobby projects" list in the same row style | Live | `sections/featured-work.tsx` |
| "What I Build": five capabilities, each with project evidence links | Live | `sections/capabilities.tsx`, `content/skills.ts` |
| Experience, About, Latest writing (3 newest) | Live | `sections/*` |
| Contact form → email | Live (needs `RESEND_API_KEY`) | `sections/contact.tsx`, `api/contact` |

## GitHub directory

| Feature | Status | Where |
| --- | --- | --- |
| `/github`: every public repository, server-rendered, with search, language filter and sort (updated, stars, name); private repositories counted, never named, with links to the case studies | Live, cached 6 h | `app/[locale]/(site)/github/page.tsx`, `components/github/repository-directory.tsx` |
| Company repositories listed under neutral names without their GitHub name or address; an unknown public repository naming a company is withheld automatically | Live | `content/repositories.ts` |

## Projects

| Feature | Status | Where |
| --- | --- | --- |
| `/work` index with category filter (Systems / Web Apps / Websites / iOS & Mobile) | Live | `work/work-filter.tsx` |
| Project cards with screenshot thumbnail, badges, highlights, stack | Live | `work/hr-project-card.tsx` |
| Experiments & personal tools list under the project cards (lightweight rows, not filtered by category) | Live | `work/experiments-list.tsx` |
| Level 1 overview page per project, with optional preview screenshot | Live | `app/[locale]/(site)/work/[slug]/page.tsx`, `components/pages/project-overview.tsx` |
| Level 2 case study: workflow strip, related systems, sections with figures (normal / wide, click for full size), notes, status table, tech groups, limitations, roadmap, source links, confidentiality notice | Live | `app/work/[slug]/case-study/page.tsx` |
| Per-project social image (`shareImage`) | Live | both project routes |
| Project count | 14 listed: RPOMS (flagship); RPOMS Print Engine, ERTH, ResearchForge, BBTech Laptop Tool, ERTH Router Retest & Distribution (featured); RPOMS AI, ITMS, DriveKeep, SpenDrop, rukon-link, BBTech Laptop Inspection Tool, Startup Research Hub, LinkNest (secondary). WiFi Router Diagnostic Tool is written up but `hidden: true` (no listing, route or sitemap entry) until it is ready to show | `content/projects.ts` |

## Blog

| Feature | Status | Where |
| --- | --- | --- |
| 173 articles (28 baseline + 133 added 2026-10-02 + 6 engineering deep dives added 2026-10-13 + 6 added 2026-10-20), six categories, category pages | Live | `content/posts`, `app/blog/*` |
| Scheduled publishing: an article dated in the future is hidden from every listing, route, feed and sitemap until its date (Malaysia time); blog and work routes revalidate hourly | Live | `publishedPosts()` in `content/posts/index.ts`, `revalidate = 3600` |
| Rich blocks: code, callout, flow, image, table, list | Live | `blog/post-body.tsx` |
| Reading time | Live | `lib/reading-time.ts` |
| Per-article OG image | Live | `app/[locale]/blog/[slug]/opengraph-image.tsx` (outside the route group, so its URL has no hash) |
| Per-project OG image (projects without artwork of their own) | Live | `app/[locale]/work/[slug]/opengraph-image.tsx`, `lib/share-card.tsx` |
| Author card with contact, LinkedIn, GitHub; share links (LinkedIn, Facebook, X, WhatsApp, device share sheet), also on the homepage | Live | `ui/author-card.tsx`, `ui/share-links.tsx`, `lib/campaign.ts` |
| Related projects ↔ articles | Live | `relatedProjects` in posts |
| RSS feed | Live | `app/feed.xml/route.ts` |
| `/llms.txt`: plain-text site map for language models and answer engines (profile, every public project with role, period and stack, topics, all articles), built from the same public projections as the sitemap and checked by `check:site` | Live | `app/llms.txt/route.ts` |
| `/llms-full.txt` (every public project in full, every article listed) and `/index.md` (the homepage as Markdown), reachable and linked from the footer, deliberately not in the sitemap (alternative views, not pages to index) | Live | `lib/site-markdown.ts`, `app/llms-full.txt/route.ts`, `app/index.md/route.ts` |
| Footer: "Ask your AI about me" links (ChatGPT, Claude, Gemini, Perplexity, Grok, Copilot, Le Chat) with a prefilled question, copy-prompt button, Projects / Pages / For AI tools columns | Live | `layout/footer.tsx`, `lib/ask-ai.ts` |
| Keep reading: every hand-picked `relatedPosts` entry is shown (up to 5), filled to 3 with same-category posts | Live | `getRelatedPosts()` in `content/posts/index.ts` |
| Convenience aliases (307): `/about`, `/contact` → homepage sections; `/resume`, `/cv.pdf` → `/cv`; `/projects` → `/work`; `/articles` → `/blog`; `/rss`, `/rss.xml`, `/blog/feed` → `/feed.xml` | Live | `aliasRedirects` in `next.config.ts` |
| Permanent redirects for retired categories and merged article | Live | `next.config.ts` |

## Confidentiality and Access Control

| Feature | Status | Where |
| --- | --- | --- |
| Context-aware confidentiality projection (projects, posts, experience, FAQs, SEO) | Live | `src/lib/confidentiality/projector.ts`, `registry.ts` |
| Authentic project routes preserved (`/work/rpoms`, `/work/rpoms-print-engine`, `/work/rpoms-ai`, `/work/itms`) with 308 redirects from temporary aliases | Live | `next.config.ts`, `src/lib/confidentiality/registry.ts` |
| Approval-based access requests (`/access`) | Live | `src/app/[locale]/(site)/access/page.tsx`, `src/app/api/access/request/route.ts` |
| Email decision links and single-use HMAC magic links, both acting only on a confirmed POST | Built; needs `DATABASE_URL` in production | `src/app/api/access/decision/route.ts`, `src/app/[locale]/(site)/access/verify/route.ts` |
| Admin dashboard (`/admin/access-requests`): approve, reject, new link, revoke, audit log, CV upload; server-side sessions | Built; sign-in live, storage needs `DATABASE_URL` | `src/app/[locale]/(site)/admin/access-requests/page.tsx`, `src/components/admin/*` |
| Protected media streaming with `Cache-Control: private, no-store` | Live | `src/app/api/media/[...path]/route.ts`, `private/media/` |
| Authorized session indicator in site header | Live | `src/components/access/access-status-indicator.tsx` |
| Required secrets with no fallbacks: `ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD`, `CV_ACCESS_SECRET`; routes answer 503 when one is missing, too short or a retired default | Live | `src/lib/access/secrets.ts` |
| Admin sign-in: constant-time password check, 5 failed attempts per address and 60 in total per 15 minutes | Live (shared across instances once `DATABASE_URL` is set) | `src/app/api/admin/login/route.ts`, `src/lib/rate-limit.ts` |
| PostgreSQL storage for requests, audit log, sessions, rate limits and the CV, with checksummed migrations | Built; needs `DATABASE_URL` in production | `db/migrations/`, `src/lib/db/client.ts`, `src/lib/access/store.ts` |
| Cross-site request refusal on every state-changing route | Live | `src/lib/request-origin.ts` |

## CV access

| Feature | Status | Where |
| --- | --- | --- |
| Request-access gate issuing a signed, expiring grant cookie | Live | `api/cv/request-access`, `lib/cv-access/grant.ts` |
| Gated contact details (server-only) | Live | `api/cv/contact` |
| Gated PDF download from private database storage | Built; needs `DATABASE_URL` and an uploaded CV in production (503 until then) | `api/cv/document`, `lib/cv-access/document.ts` |
| Access-request log | Built; needs `DATABASE_URL` | `lib/cv-access/postgres-service.ts` |

## SEO and platform

| Feature | Status | Where |
| --- | --- | --- |
| Per-page metadata, canonical URLs on `www.rukon.dev` | Live | `lib/seo.ts` |
| JSON-LD: Person, WebSite, ProfilePage, CreativeWork, TechArticle, BreadcrumbList, articles | Live | `components/seo/json-ld.tsx` |
| Sitemap (lastmod only where a real date exists), robots, site OG image, icon | Live | `app/sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg`, `apple-icon.png`, `favicon.ico` |
| Functional check of redirects, error statuses, headers and API refusals (`npm run check:functions`), in CI | Built | `scripts/check-functions.mjs` |
| Structure and baseline checks of every page: bold, headings, ambiguous links, orphans, click depth, one identity, page counts (`npm run check:site`), in CI | Built | `scripts/check-site.mjs`, `docs/engineering/BASELINE_METRICS.json` |
| Picture comparison of a build with the live site (`npm run check:design`), by hand before a pull request | Built | `scripts/check-design.mjs` |
| Live site checked after each release, page views counted once, IndexNow | Built | `.github/workflows/verify-production.yml`, `scripts/check-analytics.mjs` |
| Titles with the short brand where the whole fits in 60 characters; meta descriptions cut only at sentence or word boundaries | Built | `lib/seo.ts` (`brandedTitle`), `content/posts/index.ts` (`articleTitleFor`, `metaDescriptionFor`) |
| Security headers including a Content-Security-Policy (sources restricted; inline allowed, see SECURITY §5) | Live | `next.config.ts` |
| Contact form: client and server validation, trap field, rate limit, duplicate suppression | Built; delivery needs `RESEND_API_KEY` | `components/sections/contact.tsx`, `api/contact` |
| Google Analytics 4 via the official Google tag; automatic page views; not loaded for authorized or admin sessions or under `/admin` | Built; live once `NEXT_PUBLIC_GA_ID` is set in Vercel Production | `components/analytics/google-analytics.tsx`, `components/layout/site-chrome.tsx` |
| Public pages prerendered and cached (static / hourly ISR); a visitor with a session cookie is served the same URLs from a per-request tree that verifies the session | Built | `app/[locale]/(site)`, `app/[locale]/private`, `src/proxy.ts`, `lib/access/session-routing.ts` |
| `X-Robots-Tag` noindex on `/access`, `/access/*`, `/admin/*`, `/api/*`, `/private/*` | Built | `next.config.ts` |
| Reduced-motion support for every animation | Live | `app/globals.css` |

## Known gaps

- No component test suite; checks are `tsc`, lint, `npm test` (confidentiality,
  authentication and database scripts), build, and the scripted site,
  function and browser checks.
- Storage features need `DATABASE_URL`; without it they answer 503 (DATABASE §6).
- The CV PDF and phone number were removed from Git history on 2026-12-09.
  GitHub still serves the old commits by SHA and through closed pull-request
  refs until its Support purges them, and one release asset still holds the
  number (SECURITY §6).
- The Content-Security-Policy allows inline scripts (SECURITY §5).
- One admin password, no second factor.
- No cookie-consent banner or Consent Mode; GA4 sets `_ga` cookies for every
  tracked visitor.
