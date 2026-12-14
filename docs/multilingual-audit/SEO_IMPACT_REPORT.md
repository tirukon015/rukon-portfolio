# SEO & Google Indexing Impact Report

This report separates **verified existing SEO implementation and open issues** from **new multilingual SEO requirements**, and defines the exact technical specification so Google indexes every language cleanly.

---

## 1. Existing SEO Baseline (Verified in Repository)

### 1.1 Verified Working Architecture
- **Canonical Host:** `https://www.rukon.dev` (`site.canonicalHost` in `src/content/site.ts`), used by `BASE_URL` and `metadataBase`.
- **Sitemap (`src/app/sitemap.ts`):** Generates **229 URLs** (4 static routes + 4 `/blog/page/*` + 16 project overviews + 16 case studies + 6 categories + 183 articles), `revalidate = 3600`, accurate `lastmod` policy.
- **Robots (`src/app/robots.ts`):** Allows `/`, disallows `["/api/", "/admin", "/access/verify"]`, points to `https://www.rukon.dev/sitemap.xml`.
- **Noindex Discipline (`next.config.ts` & page metadata):** `/access` is crawlable (`robots.ts` allows it) with `<meta name="robots" content="noindex">` + `X-Robots-Tag: noindex`, while `/access/:path+`, `/admin/:path*`, `/api/:path*`, `/private/:path*` send `X-Robots-Tag: noindex, nofollow`. Unknown URLs return 404 with `noindex` and **no canonical**.
- **Structured Data (`src/lib/seo.ts`, `src/components/seo/json-ld.tsx`):** Single `@graph` pattern referencing `@id` (`#person`, `#website`, page URL, `#article`), `ProfilePage`, `CollectionPage`, `CreativeWork`, `TechArticle`, `BlogPosting`, `BreadcrumbList`, and `FAQPage` (only when >= 2 question headings with prose answers exist).
- **GA4 (`src/components/analytics/google-analytics.tsx`):** Conditional `@next/third-parties/google` loaded only when `NEXT_PUBLIC_GA_ID` is set and only in `app/(site)`, never on `/admin` or `app/private`.

### 1.2 Existing SEO Problems & Unverified State (Separate From Multilingual Work)
1. **Indexing Status Is Unverified:** `docs/SEARCH_CONSOLE.md` §8 explicitly records `Not verified` across all 8 rows (property ownership, sitemap submission, `/` indexed, project/article indexed, GA4 Realtime). *No claim can be made from the repository that Google has indexed the site yet.*
2. **Oversized Titles & Descriptions (`docs/SEO_AUDIT.md`, `docs/SEARCH_CONSOLE.md`):** Homepage `<title>` is 72 characters (`site.seoTitle`, exceeding 60 chars) and 16 article titles are 61–69 chars.
3. **404 Rendering:** `notFound()` renders with a client-side shell/component boundary as noted in `docs/SEO_AUDIT.md` §5.
4. **Hardcoded Malaysian English Signals Everywhere:**
   - `<html lang="en-MY">`
   - `og:locale` = `en_MY`
   - JSON-LD `inLanguage: "en-MY"`
   - RSS `<language>en-my</language>`
   - *Note:* If targeting international clients and Germany (`DE`) even in English, `en-MY` signals Malaysian-regional English specifically; changing the English locale tag or keeping `en` neutral vs `en-MY` should be reviewed deliberately.

---

## 2. Target Multilingual SEO Architecture

### 2.1 Independent Indexable URLs per Locale
Every enabled language gets clean, crawlable, static URLs:
- `https://www.rukon.dev/en`, `/en/work`, `/en/work/rpoms`, `/en/blog`, `/en/cv`
- `https://www.rukon.dev/de`, `/de/work`, `/de/work/rpoms`, `/de/blog`, `/de/cv`
- `https://www.rukon.dev/ms`, ...
- `https://www.rukon.dev/bn`, ...

**Critical Rule:** Never render translated content at the same URL based on IP or cookies. Every language version must have its own permanent URL.

### 2.2 `hreflang`, `x-default`, and Self-Referencing Canonicals
Every localized page's `generateMetadata()` must emit:
1. **Self-referencing canonical:**
   - `/de/work/rpoms` -> `<link rel="canonical" href="https://www.rukon.dev/de/work/rpoms" />`
   - `/en/work/rpoms` -> `<link rel="canonical" href="https://www.rukon.dev/en/work/rpoms" />`
   *(Exception: if a specific blog post is NOT yet translated into `de` and falls back to English copy at `/de/blog/<slug>`, set `robots: { index: false, follow: true }` and canonical to `/en/blog/<slug>`, and omit `de` from `hreflang` for that slug until translated.)*
2. **Bidirectional `hreflang` annotations (`alternates.languages`):**
   Only list locales where:
   - the language is `enabled` in config, AND
   - a genuine translation exists for that route/slug.
   Include `"x-default"` pointing to the canonical English URL (`https://www.rukon.dev/en/...`).
   Example for a fully translated page `/work/rpoms`:
   ```html
   <link rel="alternate" hreflang="en" href="https://www.rukon.dev/en/work/rpoms" />
   <link rel="alternate" hreflang="de" href="https://www.rukon.dev/de/work/rpoms" />
   <link rel="alternate" hreflang="ms" href="https://www.rukon.dev/ms/work/rpoms" />
   <link rel="alternate" hreflang="bn" href="https://www.rukon.dev/bn/work/rpoms" />
   <link rel="alternate" hreflang="x-default" href="https://www.rukon.dev/en/work/rpoms" />
   ```

### 2.3 Localized Metadata, Open Graph, and JSON-LD
- `<html lang="...">`: `"en"`, `"de"`, `"ms"`, `"bn"` (or BCP-47 region tags if preferred).
- `openGraph.locale`: `"en_US"` (or `"en_MY"` / `"en_GB"`), `"de_DE"`, `"ms_MY"`, `"bn_BD"`, plus `openGraph.alternateLocale` listing the other active translated locales.
- Localized `title` and `description`: Keep translated titles near `<= 60` chars and descriptions `<= 160` chars. Note that German words are typically **15–30% longer** than English, and `fitDescription()` / `brandedTitle()` in `src/lib/seo.ts` must enforce limits on every locale!
- JSON-LD (`src/lib/seo.ts` + page schemas):
  - `WebSite`, `ProfilePage`, `CollectionPage`, `CreativeWork`, `TechArticle`, `BlogPosting` each carry localized `name`, `headline`, `description`, `abstract`, `articleSection`, `keywords`, and matching `inLanguage` (`"en"`, `"de"`, `"ms"`, `"bn"`).
  - `@id` for the localized page must match that locale's URL (e.g., `https://www.rukon.dev/de/work/rpoms`), while `author: { "@id": PERSON_ID }` continues referencing the single `Person` entity.

### 2.4 Multilingual XML Sitemap (`src/app/sitemap.ts`)
Next.js `MetadataRoute.Sitemap` natively supports `alternates: { languages: { en, de, ms, bn, "x-default" } }` (emits `<xhtml:link rel="alternate" hreflang="..." href="..." />` inside each `<url>` entry).
- **Scale calculation:** 229 base URLs × 4 languages = **916 URLs** max (well below the 50,000 URL / 50 MB single-sitemap protocol limit).
- **Inclusion rule:** Only include URLs for **enabled** languages and **actually translated** items (untranslated fallback pages stay out of `sitemap.xml` so Google never indexes duplicate English pages under `/de/...` or `/bn/...`).
- **Dynamic visibility:** Since admin can toggle languages without redeploying, `sitemap.ts` should read enabled locales (short revalidate, e.g., `revalidate = 300` or `revalidateTag("i18n-config")`) rather than hardcoding all 4.

### 2.5 Robots & Indexing Discovery Without Country Redirects
- Googlebot must discover `/en/...`, `/de/...`, `/ms/...`, `/bn/...` via:
  1. `https://www.rukon.dev/sitemap.xml` (submitted in Google Search Console).
  2. Direct `<a href="/de/...">` links in the Header language selector (so crawlers can traverse language variants from any page without executing JS-only click handlers).
  3. `<link rel="alternate" hreflang="...">` tags in `<head>`.
- `robots.ts` keeps allowing `/`, `/en/`, `/de/`, `/ms/`, `/bn/`, and keeps disallowing `/api/`, `/admin`, `/*/access/verify` (or `/access/verify`).
- `next.config.ts` `noIndexSources` must be updated to cover locale prefixes:
  - `/:locale/access` -> `X-Robots-Tag: noindex`
  - `/:locale/access/:path+` -> `X-Robots-Tag: noindex, nofollow`
  - `/:locale/private/:path*` -> `X-Robots-Tag: noindex, nofollow`
  (plus existing `/admin/:path*`, `/api/:path*`, `/private/:path*`).

### 2.6 Legacy URL Migration (`/` and Existing 229 Unprefixed URLs)
Moving English from `/` and `/work/...` to `/en` and `/en/work/...` requires careful handling:
- **Root `/`:** Uses `307 Temporary Redirect` (with `Cache-Control: private, no-store`) based on Priority 2->3->4 (saved cookie -> GeoIP country mapping -> fallback `en`). Googlebot (typically US IP, no cookie) resolves to `/en` (`200 OK`), and `x-default` points to `https://www.rukon.dev/en`.
- **Legacy Subpaths (`/work`, `/work/*`, `/blog`, `/blog/*`, `/cv`, `/access`):**
  - If Google or external backlinks already point to `https://www.rukon.dev/work/rpoms` or `/blog/...`, unprefixed subpaths should redirect **permanently (`308`)** to `/en/work/rpoms` (or if visitor has an explicit saved preference cookie, handle via proxy, though for SEO link equity `308 -> /en/...` on unprefixed subpaths is cleanest!).
  - Update `scripts/check-site.mjs` to validate `hreflang` symmetry, `x-default`, self-canonicals, `<html lang>`, and `noindex` on untranslated fallbacks across all enabled locales.

### 2.7 RSS Feed & AI Text Endpoints (`/feed.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md`)
- Keep `/feed.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md` working in English (updating internal links to `/en/...` if English moves to `/en/`), and optionally expose localized feeds (`/{locale}/feed.xml`, `/{locale}/index.md`) with `Link: <canonical>; rel="canonical"` headers so AI tools and RSS readers stay accurate.
