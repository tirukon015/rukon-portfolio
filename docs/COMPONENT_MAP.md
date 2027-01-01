# Component map

Where each piece of the UI lives and what uses it. Paths are relative to `src/`.
"(client)" marks client components.

## Page composition

Page addresses below are given without their language: `/work` is `/en/work`.

| Route | File | Composed of |
| --- | --- | --- |
| all pages | `app/[locale]/layout.tsx` → `components/layout/document.tsx` | document shell only: `<html lang>`, fonts, `ThemeProvider`, `LocaleProvider`, `JsonLd` (Person, WebSite). Reads no cookie |
| public tree | `app/[locale]/(site)/layout.tsx` | `SiteChrome analytics`: `Header`, `<main>`, `Footer`, `GoogleAnalytics` (when an ID is set) |
| session tree | `app/[locale]/private/layout.tsx` | verifies the session, then `SiteChrome isAuthorized`: `AccessStatusIndicator`, `Header`, `<main>`, `Footer`, no analytics. Its pages mirror the public ones (see ARCHITECTURE §3) |
| `/<locale>` | `app/[locale]/(site)/page.tsx` | `Hero` → `FeaturedWork` → `GithubActivity` → `Capabilities` → `Experience` → `About` → `LatestWriting` → `Contact` |
| `/work` | `app/[locale]/(site)/work/page.tsx` → `components/pages/work-index.tsx` | `Breadcrumbs`, `WorkFilter` (client), which renders the `HRProjectCard` list and `UpcomingProjectCard` (when upcoming items exist), then `ExperimentsList` |
| `/work/[slug]` | `app/[locale]/(site)/work/[slug]/page.tsx` → `components/pages/project-overview.tsx` | page-local layout: badges, `ProjectMark`, value proposition, `previewFigure`, meta grid, highlights, `Tag`, CTA, related posts |
| `/work/[slug]/case-study` | `app/[locale]/(site)/work/[slug]/case-study/page.tsx` → `components/pages/project-case-study.tsx` | page-local: header meta, workflow strip, ecosystem band, sections with figures and notes, status table, tech groups, limitations, roadmap, links, notice |
| `/blog` | `app/[locale]/(site)/blog/page.tsx` | `BlogIndex` |
| `/blog/category/[slug]` | `app/[locale]/(site)/blog/category/[slug]/page.tsx` | `PostList` |
| `/blog/[slug]` | `app/[locale]/(site)/blog/[slug]/page.tsx` → `components/pages/blog-article.tsx` | `PostBody`, related links, Keep reading (`getRelatedPosts`: all curated `relatedPosts` up to 5, filled to 3); share image in `app/[locale]/blog/[slug]/opengraph-image.tsx` |
| `/llms.txt` | `app/llms.txt/route.ts` | plain text from `projects`, `sortedPosts()`, `site`, `about` |
| `/llms-full.txt`, `/index.md` | `app/llms-full.txt/route.ts`, `app/index.md/route.ts` | long-form text and homepage-as-Markdown from `lib/site-markdown.ts` (public projections only) |
| `/cv` | `app/[locale]/(site)/cv/page.tsx` | `Breadcrumbs`, `CVAccess` (client) |

## Layout

| Component | File | Notes |
| --- | --- | --- |
| Header (client) | `components/layout/header.tsx` | nav from `content/site.ts` `nav`; active section via `lib/use-active-section.ts`; mobile menu below `md`, its links rendered only while open; `LanguageSwitcher`; `ThemeToggle` |
| LanguageSwitcher (client) | `components/layout/language-switcher.tsx` | links to this page in each published language and remembers the choice; the phone copy renders its links only when opened (`linksWhenOpen`); nothing while only one is published |
| Footer | `components/layout/footer.tsx` | "Ask your AI" band (`lib/ask-ai.ts`, `CopyPromptButton`), Projects column from `footer.projectSlugs` resolved against public `projects`, Pages from `nav`, AI and social links from `footer` in `content/site.ts` |

## Homepage sections (`components/sections/`)

| Component | Anchor | Data | Notes |
| --- | --- | --- | --- |
| `hero.tsx` | `#hero` | `site.headline`, `statement`, `now`, `cvHref` | uses `CursorGrid`, `HeroSpotlight` |
| `featured-work.tsx` | `#work` | flagship tier, then the slugs in `FEATURED_ORDER`, then the secondary tier as two `SecondaryList`s: Other work (professional and university) and Personal & hobby projects (`kind: "personal-project"`) | internal `Flagship`, `FlagshipVisual`, `Featured`, `SecondaryList`. The file as it was at d47516d (the original design, restored in full on 2026-12-21); the only change is `FEATURED_ORDER`. Featured blocks show the `ProjectMark`, tagline, summary, role and tech |
| `github-activity.tsx` | n/a | `lib/github/contributions.ts`, `lib/github/stats.ts` | server fetch; `HeatmapTooltip` (client); stats block (4 cards, language bar) renders only when its query succeeds |
| `capabilities.tsx` | `#capabilities` | `content/skills.ts` `capabilities`, `stack` | evidence links resolve through `getProject()` |
| `experience.tsx` | n/a | `content/experience.ts` | |
| `about.tsx` | `#about` | `content/about.ts` | |
| `latest-writing.tsx` | n/a | posts index | |
| `contact.tsx` (client) | `#contact` | posts to `/api/contact` | |
| `blog-index.tsx` | n/a | posts + categories | used by `/blog` |
| `cv-access.tsx` → `CVAccess` (client) | n/a | `/api/cv/*` | used by `/cv` |
| `access-status-indicator.tsx` (client) | Header | `src/components/access/` | authorized banner indicator |
| `access-request-form.tsx` (client) | `/access` | `src/components/access/` | visitor access request form |
| `admin-login-form.tsx` (client) | `/admin/access-requests` | `src/components/admin/` | password gate for admin dashboard |
| `admin-header.tsx` (client) | both admin pages | `src/components/admin/` | title, sign out, links between the admin pages |
| `language-settings-view.tsx` (client) | `/admin/language-settings` | `src/components/admin/` | languages, fallback, country rules, history |
| `admin-dashboard-view.tsx` (client) | `/admin/access-requests` | `src/components/admin/` | approve, reject, new link, revoke; audit log; CV upload; storage warning |

## Work components (`components/work/`)

| Component | Used by | Notes |
| --- | --- | --- |
| `hr-project-card.tsx` | `/work` (via `WorkFilter`) | thumbnail from `previewFigure`, badges (NDA-Safe, University/Personal Project), value proposition, up to 5 highlights, 6 technologies |
| `upcoming-project-card.tsx` | `/work` (via `WorkFilter`) | renders `upcomingProjects` (empty at baseline) |
| `work-filter.tsx` (client) | `/work` | category filter from `projectCategories` |
| `experiments-list.tsx` | `/work`, under the cards | `experiments` from `content/projects.ts`: plain rows for hobby tools, no cards or case studies; renders nothing when the list is empty |

## Blog components (`components/blog/`)

| Component | Notes |
| --- | --- |
| `post-body.tsx` | renders section blocks: list, code, callout, flow, image, table |
| `post-list.tsx` | article rows |

## UI primitives (`components/ui/`): extend these, don't duplicate

| Component | Props | Use |
| --- | --- | --- |
| `Container` | `className` (a `max-w-*` overrides the 6xl default) | every section's horizontal frame |
| `Reveal` (client) | `delayMs`, `as: div\|li`, `className` | scroll-in animation wrapper |
| `SectionHeading` | `eyebrow`, `title`, `description?` | section titles |
| `Button`, `ButtonLink` | `variant: primary\|secondary\|ghost`, `external`, `download` | all buttons |
| `Tag` | children | technology chips |
| `Breadcrumbs` | `items: Crumb[]` | inner pages (pair with `breadcrumbSchema`) |
| `AuthorCard` | `path`, `className?` | end of every article, project overview and case study: bio, contact, LinkedIn, GitHub, `ShareLinks` |
| `ShareLinks` | `locale`, `path` | author card and the end of the homepage: LinkedIn, Facebook, X and WhatsApp share dialogs as plain links, screen-reader words from `ui.share`; `NativeShare` (client) adds the device's share sheet where there is one |
| `PostLinks` (`components/blog/`) | `posts` | related reading and a project's writing: title-only link, whole row clickable |
| `ProjectMark` | `project`, size, classes | project logo with dark/light variants and text fallback |

## Other shared components

| Component | File | Notes |
| --- | --- | --- |
| `HeroSpotlight` (client) | `components/hero-spotlight.tsx` | portrait reveal, one image per theme; tunables at top (`PROXIMITY_RANGE`, `REST_RADIUS`, `SPOT_RADIUS`, `TAP_RADIUS`, `RESTING_STRENGTH`, opacity) |
| `CopyPromptButton` (client) | `components/copy-prompt-button.tsx` | copies the footer's AI prompt; the footer's only client piece |
| `CursorGrid` (client) | `components/cursor-grid.tsx` | hero background grid glow |
| `HeatmapTooltip` (client) | `components/heatmap-tooltip.tsx` | contribution calendar: tooltip, keyboard movement |
| `HeatmapGrid` (client) | `components/heatmap-grid.tsx` | the cells, drawn from one compact string; why it is a client component is explained in the file |
| `ThemeProvider`, `ThemeToggle` (client) | `components/theme-*.tsx` | `next-themes`, `attribute="data-theme"`, default system, three themes (`light`, `dark`, `black`). `ThemeToggle` is an icon button opening a three-item menu |
| `JsonLd` | `components/seo/json-ld.tsx` | structured data script |
| `GoogleAnalytics` (client) | `components/analytics/google-analytics.tsx` | wraps the `@next/third-parties` Google tag; renders nothing under `/admin`. `SiteChrome` decides whether to render it at all: ID set, public tree only. The same file exports `AnalyticsOptOut`, rendered by the session tree |
| `SiteChrome` | `components/layout/site-chrome.tsx` | session bar, `Header`, `<main>`, `Footer`, analytics. Used by both tree layouts and the root `not-found.tsx` |
| page views | `components/pages/*.tsx` | the four pages whose content depends on the session (`WorkIndexView`, `ProjectOverviewView`, `ProjectCaseStudyView`, `BlogArticleView`) plus their metadata builders. They take `isAuthorized` as a prop and never read a cookie |
| Icons | `components/icons.tsx` | brand icons not in lucide |

## Libraries (`lib/`)

| File | Provides |
| --- | --- |
| `seo.ts` | `BASE_URL`, `absoluteUrl`, schema builders, `openGraphFor`, `twitterFor`, `OG_IMAGE` |
| `cv-access/*` | CV grant, gated contact and document, access-request service |
| `access/secrets.ts` | the only reader of the authentication secrets: `getSecret`, `requireSecret`, `MissingSecretError`; no fallbacks (server-only) |
| `access/service.ts`, `access/store.ts` | portfolio access requests, approvals, magic links, visitor and admin sessions, admin password check |
| `github/graphql.ts` | the one GitHub GraphQL client: token, timeout, soft failure (server-only) |
| `github/contributions.ts` | contribution calendar fetch (GraphQL, revalidate 1 h) |
| `github/repositories.ts` | public repositories and totals (GraphQL `privacy: PUBLIC`, REST fallback, revalidate 6 h); company repositories mapped through `content/repositories.ts` |
| `github/stats.ts` | last year's commits and language mix (GraphQL, revalidate 24 h); active days and streak from the calendar |
| `ask-ai.ts` | the footer's AI prompt and provider URLs |
| `campaign.ts` | UTM convention for links placed on other sites; the share dialogs |
| `snippet.ts` | pixel width of a meta description; every description is fitted to 985 px |
| `share-card.tsx` | draws the share image of an article or project (text only; cannot shape Bengali) |
| `site-markdown.ts` | builders for `/llms-full.txt` and `/index.md` (server-only) |
| `use-active-section.ts`, `use-media-query.ts`, `use-mounted.ts` | client hooks |
| `reading-time.ts`, `utils.ts` (`cn`) | helpers |

## Where to change common things

| Change | File |
| --- | --- |
| Hero text, facts, nav, meta description, socials | `content/site.ts` |
| Add or edit a project (cards, both project pages, sitemap) | `content/projects.ts` + `public/images/<slug>/` (server-only; name images by the *public* slug) |
| Work categories (also used by the client-side `/work` filter) | `content/project-categories.ts` |
| Blog index pages | `components/sections/blog-index.tsx`, `app/[locale]/(site)/blog/page.tsx`, `app/[locale]/(site)/blog/page/[page]/page.tsx` |
| Site and browser checks | `scripts/check-site.mjs`, `scripts/browser-check.mjs` |
| Authentication secrets, session lifetimes | `lib/access/secrets.ts`, `lib/access/service.ts`; tests in `scripts/verify-auth-config.ts` |
| Capabilities or stack | `content/skills.ts` |
| Experience / About / CV page data | `content/experience.ts`, `about.ts`, `cv.ts`, `education.ts` |
| New article | `content/posts/articles/<slug>.ts` + register in `content/posts/index.ts` |
| Blog categories | `content/categories.ts` (+ a redirect if a slug changes) |
| Colours, type scale, motion | `app/globals.css` |
| Security headers, redirects | `next.config.ts` |
