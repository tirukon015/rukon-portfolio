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
| Dark / light theme, system default, no flash | Live | `theme-provider.tsx`, `theme-toggle.tsx` |
| Breadcrumbs on inner pages (with BreadcrumbList schema) | Live | `ui/breadcrumbs.tsx` |
| Custom 404 (noindex, no canonical) | Live | `app/not-found.tsx` (unmatched URLs), `app/(site)/not-found.tsx` (a page calling `notFound()`) |

## Homepage

| Feature | Status | Where |
| --- | --- | --- |
| Hero: statement, CTA, Resume link, verifiable "now" facts | Live | `sections/hero.tsx`, `content/site.ts` |
| Hero cursor grid | Live | `cursor-grid.tsx` |
| Hero portrait spotlight (soft resting glimpse, a focused spot once the pointer is within 72 px of the portrait, tap toggle on touch) | Live | `hero-spotlight.tsx` |
| Tiered Selected Work: flagship with facts, workflow and ecosystem (no screenshot since 2026-10-01); featured blocks always show the project mark (screenshot stays on the project page and `/work`); "Other work" rows | Live | `sections/featured-work.tsx` |
| Live GitHub contribution heatmap with tooltip | Live (needs `GITHUB_TOKEN`) | `sections/github-activity.tsx` |
| GitHub stats under the heatmap: active days, longest streak, language count, previous-year commits, language bar (top 5 + Other; each repository counts once, split by its own language mix, not summed bytes). Hidden when the query fails; private-repo languages need the token's `repo` scope | Live (needs `GITHUB_TOKEN`) | `sections/github-activity.tsx`, `lib/github/stats.ts` |
| "What I Build": five capabilities, each with project evidence links | Live | `sections/capabilities.tsx`, `content/skills.ts` |
| Experience, About, Latest writing (3 newest) | Live | `sections/*` |
| Contact form → email | Live (needs `RESEND_API_KEY`) | `sections/contact.tsx`, `api/contact` |

## Projects

| Feature | Status | Where |
| --- | --- | --- |
| `/work` index with category filter (Systems / Web Apps / Websites / iOS & Mobile) | Live | `work/work-filter.tsx` |
| Project cards with screenshot thumbnail, badges, highlights, stack | Live | `work/hr-project-card.tsx` |
| Experiments & personal tools list under the project cards (lightweight rows, not filtered by category) | Live | `work/experiments-list.tsx` |
| Level 1 overview page per project, with optional preview screenshot | Live | `app/(site)/work/[slug]/page.tsx`, `components/pages/project-overview.tsx` |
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
| Per-article OG image | Live | `app/(site)/blog/[slug]/opengraph-image.tsx` |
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
| Approval-based access requests (`/access`) | Live | `src/app/(site)/access/page.tsx`, `src/app/api/access/request/route.ts` |
| 1-click email approvals & HMAC magic links | Live | `src/app/api/access/decision/route.ts`, `src/app/(site)/access/verify/route.ts` |
| Admin dashboard (`/admin/access-requests`) with instant session revocation and audit logging | Live | `src/app/(site)/admin/access-requests/page.tsx`, `src/components/admin/*` |
| Protected media streaming with `Cache-Control: private, no-store` | Live | `src/app/api/media/[...path]/route.ts`, `private/media/` |
| Authorized session indicator in site header | Live | `src/components/access/access-status-indicator.tsx` |
| Required secrets with no fallbacks: `ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD`, `CV_ACCESS_SECRET`; routes answer 503 when one is missing, too short or a retired default | Live | `src/lib/access/secrets.ts` |
| Admin sign-in: constant-time password check, 5 failed attempts per address per 15 minutes (per server instance) | Live | `src/app/api/admin/login/route.ts` |

## CV access

| Feature | Status | Where |
| --- | --- | --- |
| Request-access gate issuing a signed, expiring grant cookie | Live | `api/cv/request-access`, `lib/cv-access/grant.ts` |
| Gated contact details (server-only) | Live | `api/cv/contact` |
| Gated PDF download | Live | `api/cv/document` |
| Access-request log | Partial: in-memory mock, not durable; Supabase planned | `lib/cv-access/mock-service.ts` |

## SEO and platform

| Feature | Status | Where |
| --- | --- | --- |
| Per-page metadata, canonical URLs on `www.rukon.dev` | Live | `lib/seo.ts` |
| JSON-LD: Person, WebSite, ProfilePage, CreativeWork, TechArticle, BreadcrumbList, articles | Live | `components/seo/json-ld.tsx` |
| Sitemap (lastmod only where a real date exists), robots, site OG image, icon | Live | `app/sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg`, `apple-icon.png`, `favicon.ico` |
| `X-Robots-Tag` noindex on `/access`, `/access/*`, `/admin/*`, `/api/*` | Built | `next.config.ts` |
| Functional check of redirects, error statuses, headers and API refusals (`npm run check:functions`), in CI | Built | `scripts/check-functions.mjs` |
| Titles with the short brand where the whole fits in 60 characters; meta descriptions cut only at sentence or word boundaries | Built | `lib/seo.ts` (`brandedTitle`), `content/posts/index.ts` (`articleTitleFor`, `metaDescriptionFor`) |
| Security headers (no CSP, by decision) | Live | `next.config.ts` |
| Google Analytics 4 via the official Google tag; automatic page views; not loaded for authorized or admin sessions or under `/admin` | Built; live once `NEXT_PUBLIC_GA_ID` is set in Vercel Production | `components/analytics/google-analytics.tsx`, `components/layout/site-chrome.tsx` |
| Public pages prerendered and cached (static / hourly ISR); a visitor with a session cookie is served the same URLs from a per-request tree that verifies the session | Built | `app/(site)`, `app/private`, `src/proxy.ts`, `lib/access/session-routing.ts` |
| `X-Robots-Tag` noindex on `/access`, `/access/*`, `/admin/*`, `/api/*`, `/private/*` | Built | `next.config.ts` |
| Reduced-motion support for every animation | Live | `app/globals.css` |

## Known gaps

- No UI test suite; checks are `tsc`, lint, `npm test` (confidentiality and
  authentication-configuration scripts), build and a browser pass.
- The access-request store is a JSON file under `private/data/`; it is not
  durable on serverless hosting.
- Decision and magic links are plain GET links and can be used more than once
  until the approval expires; the admin sign-in limit is in memory only.
- CV access log is not durable (mock service).
- The CV PDF is tracked in the public repository (see PROJECT_SPEC §6).
- No Content-Security-Policy yet.
- No cookie-consent banner or Consent Mode; GA4 sets `_ga` cookies for every
  tracked visitor.
