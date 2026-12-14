# Internationalization (i18n) Architecture

This document specifies how `rukon-portfolio` should transition from a single-language English Next.js 16 codebase to a localized multi-locale architecture without breaking static generation, confidentiality projection, or the existing design system.

---

## 1. URL Structure & Route Tree Design

### 1.1 Target Locale Routing
Every localized public and session route sits under a dynamic `[locale]` segment supporting enabled locales (`en`, `de`, `ms`, `bn`):

```text
src/app/
  layout.tsx                     Minimal shell (fonts, globals.css, ThemeProvider; NO fixed lang="en-MY")
  [locale]/
    layout.tsx                   Sets <html lang={bcp47}> (or body wrapper + localized JsonLd Person/WebSite)
    (site)/                      Prerendered public tree per locale
      layout.tsx                 SiteChrome analytics + active locale
      page.tsx                   /{locale}
      work/                      /{locale}/work, /{locale}/work/[slug], /{locale}/work/[slug]/case-study
      blog/                      /{locale}/blog, /{locale}/blog/page/[page], /{locale}/blog/category/[slug], /{locale}/blog/[slug]
      cv/                        /{locale}/cv
      access/                    /{locale}/access, /{locale}/access/verify
    private/                     Dynamic session-verified tree per locale
      layout.tsx                 Verifies isAuthorizedSession(), renders SiteChrome with no analytics
      page.tsx, work/..., blog/..., cv/..., access/...
  admin/                         Unprefixed owner-only console (/admin/access-requests, /admin/language-settings)
  api/                           Unprefixed API endpoints (localized error messages via Accept/locale param if desired)
  sitemap.ts, robots.ts, ...     Site-wide root endpoints
```

*(Implementation Note on Next.js 16 `<html lang>`):* In Next.js App Router, `<html>` and `<body>` normally live in root `src/app/layout.tsx`. Because root `layout.tsx` does not receive `[locale]` route params, moving `<html>` into `src/app/[locale]/layout.tsx` (while giving `admin/`, `not-found.tsx`, and root redirects their own `<html>` layout via route groups `(root)/layout.tsx` and `[locale]/layout.tsx`) allows `<html lang="en">`, `<html lang="de">`, `<html lang="ms">`, `<html lang="bn">` to be rendered **statically at build time** without reading `headers()` or `cookies()`! This preserves full static prerendering and matches the existing `docs/ARCHITECTURE.md` rule.

### 1.2 Updating Dual-Tree Session Routing (`src/lib/access/session-routing.ts`)
`sessionRouteFor(pathname, hasSessionCookie)` and `scripts/verify-auth-config.ts` must be updated cleanly:
- Direct requests to `/private` or `/{locale}/private` -> `{ action: "not-found" }`.
- Unprefixed `/` or legacy unprefixed paths -> handled by locale resolution before/alongside session routing.
- Prefixed `/{locale}/...` paths matching `MIRRORED` (regex updated to `^\/(en|de|ms|bn)(?:\/...)?$`) when `hasSessionCookie` is true -> rewrite to `/{locale}/private/...`.
- Unprefixed `/admin/*`, `/api/*`, `/_next/*`, and file extensions continue to bypass session rewrites.

### 1.3 Alias Redirects (`next.config.ts`) & Route Naming Gap
Currently, `next.config.ts` maps `/about -> /#about`, `/contact -> /#contact`, `/projects -> /work`, `/resume -> /cv`.
- The prompt gives examples `/de/projects`, `/ms/about`, `/en/blog`, `/bn/contact`.
- **Proposed handling:** Keep the portfolio's existing canonical route structure (`/{locale}/work`, `/{locale}/blog`, `/{locale}/cv`, and homepage sections `/{locale}/#about`, `/{locale}/#contact`), and add locale-aware aliases in `next.config.ts` (`/:locale/projects -> /:locale/work`, `/:locale/about -> /:locale/#about`, `/:locale/contact -> /:locale/#contact`, `/:locale/resume -> /:locale/cv`) so both forms work seamlessly without duplicating pages or redesigning the homepage. *(Flagged for owner confirmation in [RISKS_AND_DECISIONS.md](RISKS_AND_DECISIONS.md)).*

---

## 2. Complete Content Category Audit & Localization Strategy

Every content unit identified in `src/content/`, `src/components/`, `src/app/`, and `src/lib/` falls into one of six categories:

| Category | Verified Inventory in Repo | Localization Mechanism |
| --- | --- | --- |
| **1. Static UI Text** | `Header` nav labels, `Footer` headings/AI section, `Hero` buttons/labels, `About`/`Capabilities`/`Experience`/`Contact` headings & form labels/validation, `WorkFilter`, `HRProjectCard`, `ProjectOverviewView` ("Core Value Proposition", "Technologies Used", etc.), `ProjectCaseStudyView` ("What's live...", `stateLabel`), `BlogArticleView` ("In this article", "Keep reading"), `CVAccess`, `AccessRequestForm`, `not-found.tsx`, `error.tsx`, `reading-time.ts` (`"min read"`) | Typed JSON/TS dictionary per locale (`src/content/locales/{locale}/ui.ts`) typed against English `UiDictionary` schema. TypeScript compiler guarantees 100% key parity across locales. |
| **2. Structured TS Content Modules** | `site.ts`, `about.ts`, `skills.ts`, `experience.ts`, `education.ts`, `cv.ts`, `categories.ts`, `project-categories.ts`, `projects.ts` (16 public projects + 4 experiments) | Locale overlay modules (`src/content/locales/{locale}/site.ts`, `projects/<slug>.ts`, `experience.ts`, etc.) merged with English canonical base by slug/ID. Missing fields/entries fall back to English (with `isTranslated` flag). |
| **3. Structured Block Articles (183 Posts)** | `src/content/posts/articles/*.ts` (each post is a typed `BlogPost` with `sections: PostSection[]`, `Block` types: `string`, `list`, `code`, `callout`, `flow`, `image`, `table`) | Note: repo uses typed TS `PostSection[]` blocks rather than MDX files. Localized articles stored per locale (`src/content/locales/{locale}/posts/<slug>.ts`) preserving `slug`, `date`, `updated`, `code.code` snippets, `image.src`, and `[label](href)` link structure. Un-translated posts fall back cleanly (see §4). |
| **4. Dynamic / Server-Generated Copy** | API JSON error/success responses (`src/app/api/contact`, `access/request`, `cv/request-access`), emailed approval/rejection messages (`src/lib/access/service.ts`, `src/lib/email.ts`), HTML interstitial confirmation pages (`src/lib/access/interstitial.ts`), `/llms.txt`, `/llms-full.txt`, `/index.md`, `/feed.xml` | Accept optional `locale` (from URL/cookie/body) in public API routes to return localized validation messages; keep admin-only emails/dashboard in English. Generate localized `/feed.xml` (or `/{locale}/feed.xml`) and localized markdown views if enabled. |
| **5. SEO & Share Metadata** | `generateMetadata` in every page, `src/lib/seo.ts` (`openGraphFor`, `twitterFor`, `personSchema`, `websiteSchema`, `breadcrumbSchema`, `knowsAbout`), `opengraph-image.tsx` | Localized `title`, `description`, `openGraph.locale`, `inLanguage`, `BreadcrumbList` labels, and `knowsAbout` terms from `src/content/locales/{locale}/seo.ts`. |
| **6. External / Runtime Data** | GitHub GraphQL contribution calendar & language mix (`src/lib/github/*`), GA4 tag, user-submitted contact/access form inputs | User inputs remain in whatever language the visitor wrote them. GitHub stats stay numeric/repo-language data, with **labels, dates, and numbers** formatted via `Intl.DateTimeFormat(bcp47)` and `Intl.NumberFormat(bcp47)`. |

---

## 3. Critical Code & Typography Fixes Required

Direct code inspection identified five English-only technical assumptions that must be refactored during Phase 2:

1. **Non-Latin Script Fonts (`src/app/layout.tsx`):**
   - Currently loads `Geist` and `Geist_Mono` with `subsets: ["latin"]`.
   - **Bangla (`bn`)** requires `Noto_Sans_Bengali` via `next/font/google` (self-hosted at build time by Next.js, preserving CSP `font-src 'self' data:`!). Apply `--font-bengali` conditionally on `[data-locale="bn"]` or `<html lang="bn">` as primary fallback after Geist/Mono.
   - **German (`de`)** uses `ä, ö, ü, ß` — verify `Geist` (`latin` / `latin-ext`) renders diacritics cleanly without system fallback flash.
2. **Heading Anchor IDs (`src/content/posts/index.ts:676`):**
   - Current `headingId(heading)` uses `.replace(/[^a-z0-9]+/g, "-")`. For a Bangla heading, this returns `""` (empty string), breaking every Table of Contents `#anchor` link!
   - **Fix:** Use Unicode-aware slugification `.replace(/[^\p{L}\p{N}]+/gu, "-")` or index-prefixed/English-keyed stable section IDs (`s-01`, `s-02`, or `enHeadingId`) so cross-language anchor links stay identical.
3. **Sentence Splitting & Reading Time (`src/content/posts/index.ts:578`, `src/lib/reading-time.ts`):**
   - `splitSentences()` matches `[.!?]+` only. Bangla ends sentences with `।` (U+0964 Devanagari Danda). Update regex to `[.!?।]+`.
   - `estimateReadingTime()` returns hardcoded `"X min read"` in English; move label formatting into the locale dictionary (`"{n} min read"`, `"{n} Min. Lesezeit"`, `"{n} minit bacaan"`, `"{n} মিনিট পাঠ"`).
4. **Hardcoded Date & Number Locales:**
   - Replace `"en-GB"` and `"en-US"` in `post-list.tsx`, `latest-writing.tsx`, `github-activity.tsx`, and `heatmap-tooltip.tsx` with a locale-aware formatter (`en-MY` / `de-DE` / `ms-MY` / `bn-BD`) while preserving UTC date stability (`timeZone: "UTC"` for date-only `YYYY-MM-DD` strings).
5. **Confidentiality Projector (`src/lib/confidentiality/projector.ts`):**
   - Uses English regexes (`Blue Bee Technologies`, `Malaysian technology company`, English article insertion `asNoun("a", ...)`).
   - **Rule:** Never rely on `projector.ts` to sanitize non-English files. Public translations must be created strictly from the already-sanitized public English outputs (`projects`, `publicExperience`, `publishedPosts()`), and automated verification (`scripts/check-site.mjs` / `npm test`) must scan **all** localized pages and JS chunks against `registry.ts` forbidden literals/patterns.

---

## 4. Missing Translation Fallback Strategy (Zero Broken Pages)

Because translating 183 blog posts + 16 case studies into 3 languages takes time:
- Each locale registry tracks which content IDs exist in that locale.
- **UI & Core Pages (`/`, `/work`, `/cv`, `/access`):** Must be 100% translated before exposing a locale publicly, or fallback per-section to English with a clean, honest notice banner.
- **Blog Posts & Long Case Studies:** When a visitor opens `/de/blog/<slug>` or switches from `/en/blog/<slug>` to `de` when that specific article is not yet translated:
  - **Option A (Recommended for UX + SEO):** Render the English article body inside the localized German chrome (header/footer/nav in German) with a clear top notice (*"This article is currently only available in English."*) AND set `<meta name="robots" content="noindex, follow">` + `canonical` pointing to `/en/blog/<slug>` until the German translation exists (preventing duplicate-content indexing penalties!).
  - Once translated, the page becomes self-canonical, indexable, and joins `hreflang` + `sitemap.xml`.

---

## 5. Language Selector Design (Zero Redesign)

Inspecting `src/components/layout/header.tsx` and `src/components/theme-toggle.tsx`:
- Desktop header currently has: Wordmark on left, 5 nav links + `ThemeToggle` (`h-8 w-8 rounded-full`) on right (`gap-7`).
- Mobile header has: `ThemeToggle` (`h-11 w-11`) + Hamburger button (`h-11 w-11`).
- **Integration plan:**
  - Build a `<LanguageSelector>` client component mirroring `ThemeToggle`'s exact pattern (`Globe` icon + short uppercase code `EN` / `DE` / `MS` / `BN`, `role="menu"` with `menuitemradio`, `aria-checked`, keyboard Arrow/Home/End/Escape handling, `bg-bg-elevated border-border-strong shadow-[var(--shadow-lift)]`).
  - **Desktop:** Place directly beside `ThemeToggle` inside `<nav>` (compact pill button `h-8 px-2.5` showing `Globe` + active code, dropdown showing native names: `English`, `Deutsch`, `Bahasa Melayu`, `বাংলা`).
  - **Mobile:** Place compact trigger next to `ThemeToggle` in the top bar (or inside the top of `#mobile-nav` drawer) so 320px viewports stay overflow-free (`npm run check:browser` tests `320px`).
  - **Navigation behavior:** Switching language computes the equivalent path in the target locale (preserving `/work/<slug>`, `/blog/<slug>`, hash `#about`, etc.), optionally sets `portfolio_locale` cookie (if visitor preference is enabled by admin), and navigates via `router.push` or `<Link>`.
  - **Admin-disabled locales:** `<LanguageSelector>` only lists languages currently `enabled = true` in the server-provided config prop!
