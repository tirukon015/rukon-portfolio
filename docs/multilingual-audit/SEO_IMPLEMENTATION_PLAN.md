# Multilingual SEO Implementation Plan

This plan defines the exact technical SEO rules for `rukon.dev` across `en`, `de`, `ms`, and `bn` so search engines discover, crawl, and index every genuinely translated page without duplicate-content or geo-redirect traps.

---

## 1. Locale-Prefixed URL & Canonical Architecture

- **Canonical Host:** `https://www.rukon.dev` (`site.canonicalHost`). Apex `rukon.dev` `308`-redirects to `www.rukon.dev`.
- **Locale-Prefixed URLs:** Every public indexable page resides under `/en/...`, `/de/...`, `/ms/...`, or `/bn/...`.
- **Self-Referencing Canonicals:**
  - Every genuinely translated page sets `alternates.canonical` to its own locale URL:
    - `/en/work/rpoms` -> `https://www.rukon.dev/en/work/rpoms`
    - `/de/work/rpoms` -> `https://www.rukon.dev/de/work/rpoms`
    - `/ms/work/rpoms` -> `https://www.rukon.dev/ms/work/rpoms`
    - `/bn/work/rpoms` -> `https://www.rukon.dev/bn/work/rpoms`
- **404 Pages:** Keep `robots: { index: false, follow: true }` and **no canonical** (`src/app/(site)/not-found.tsx` rule preserved).

---

## 2. Indexing Rules for Untranslated Fallback Content (Critical Rule)

**Rule:** Never index untranslated English fallback content under `/de/...`, `/ms/...`, or `/bn/...`.

When a visitor opens `/{locale}/blog/<slug>` (or a case study) whose translation does not yet exist in `src/content/locales/{locale}/`:
1. Render the English article body inside the localized header/footer chrome with a visible notice (*"This article is currently available in English only."*), so visitors never hit a broken 404.
2. **SEO Metadata for untranslated fallback pages:**
   - Set `robots: { index: false, follow: true }`.
   - Point `alternates.canonical` to the English canonical (`/en/blog/<slug>`), NOT to the untranslated `/de/...` URL.
   - Omit that untranslated locale from `hreflang` and from `sitemap.xml` until the translation is marked complete.
3. **Result:** Google never penalizes `/de/` or `/bn/` for thin/duplicate English content, while human visitors still enjoy uninterrupted browsing.

---

## 3. Bidirectional `hreflang` & `x-default`

Every translated page's `generateMetadata()` emits `alternates.languages` strictly for `(enabledLocales ∩ translatedLocalesForThisPath)` plus `"x-default"` -> `https://www.rukon.dev/en/...`:

```ts
// Example output for a page translated in en and de (while ms/bn are disabled or untranslated):
alternates: {
  canonical: `https://www.rukon.dev/${locale}${subpath}`,
  languages: {
    en: `https://www.rukon.dev/en${subpath}`,
    de: `https://www.rukon.dev/de${subpath}`,
    "x-default": `https://www.rukon.dev/en${subpath}`,
  },
}
```

- **Bidirectional symmetry:** If `/en/work/rpoms` links `hreflang="de"` to `/de/work/rpoms`, then `/de/work/rpoms` MUST link `hreflang="en"` back to `/en/work/rpoms` and `hreflang="de"` to itself.
- **`x-default`:** Always points to the canonical `/en/...` URL (not to `/`, which performs a `307` geo/cookie redirect).

---

## 4. HTML Language, Localized Metadata & JSON-LD

| Signal | Implementation |
| --- | --- |
| `<html lang>` | Dynamic per `[locale]` layout: `"en"`, `"de"`, `"ms"`, `"bn"` (Decision 4). |
| `<title>` | Localized via `brandedTitle()` (`<= 60` chars target; also trim current 72-char English home `seoTitle` during SEO cleanup). |
| `<meta name="description">` | Localized via `fitDescription()` (`<= 160` chars target, sentence/clause safe). |
| Open Graph | `openGraphFor()` sets localized `title`, `description`, `url: "/{locale}..."`, `locale` (`en_US`, `de_DE`, `ms_MY`, `bn_BD`), and `alternateLocale` for other enabled+translated locales. |
| JSON-LD `@graph` | `WebSite`, `ProfilePage`, `CollectionPage`, `CreativeWork`, `TechArticle`, `BlogPosting`, `BreadcrumbList`, `FAQPage` emit localized labels/copy, locale-specific `@id` URLs, and matching `inLanguage` (`"en"`, `"de"`, `"ms"`, `"bn"`). `Person` node remains unified via `@id: BASE_URL/#person`. |

---

## 5. Multilingual XML Sitemap (`src/app/sitemap.ts`)

Update `src/app/sitemap.ts` (`revalidate = 300` or `revalidateTag("i18n-config")`):
- Query `getI18nRuntimeConfig()` for currently **enabled** locales.
- For each content route (`/`, `/work`, `/work/<slug>`, `/work/<slug>/case-study`, `/blog`, `/blog/page/<n>`, `/blog/category/<slug>`, `/blog/<slug>`, `/cv`, `/privacy`):
  - Check which enabled locales have genuine translations (`isTranslated(contentId, locale)`).
  - Emit a `<url>` entry per translated locale URL, attaching `alternates: { languages: { ...translatedLocales, "x-default": enUrl } }`.
- Exclude untranslated fallback pages, `/access`, `/admin`, `/private`, `/api`, `/llms.txt`, `/llms-full.txt`, and `/index.md` (preserving existing exclusion policy in `docs/SEARCH_CONSOLE.md` §3).
- Maximum scale across all 4 languages when 100% translated: ~920 URLs (well under the 50,000-URL single-sitemap cap).

---

## 6. Crawler Discovery Without Country Redirect Interference

1. **Country Redirect Isolation:** Only root `/` performs the `307` (`Cache-Control: private, no-store`) country/preference lookup. Direct fetches to `/en/...`, `/de/...`, `/ms/...`, `/bn/...` return `200 OK` directly with **zero IP-based redirects**.
2. **Crawlable Switcher Links:** `<LanguageSelector>` renders standard `<a href="/de/...">` / Next `<Link>` anchors in the DOM so search crawlers discover every locale variant on-page without relying on `onClick` JS state.
3. **`robots.ts`:**
   - `allow: "/"` (covers `/en/`, `/de/`, `/ms/`, `/bn/`).
   - `disallow: ["/api/", "/admin", "/access/verify", "/*/access/verify"]`.
   - `sitemap: "https://www.rukon.dev/sitemap.xml"`.
4. **`X-Robots-Tag` (`next.config.ts`):**
   - Keep `/:locale/access` as `noindex` (crawlable so `noindex` is read!).
   - Set `/:locale/access/:path+`, `/:locale/private/:path*`, `/admin/:path*`, `/api/:path*`, `/private/:path*` to `noindex, nofollow`.

---

## 7. Legacy Redirects & Search Console Verification

### Legacy Unprefixed English Redirects (`308 Permanent`)
Preserve existing Search Console authority and external backlinks with single-hop `308` redirects:
- `/work` -> `/en/work`, `/work/:path*` -> `/en/work/:path*`
- `/blog` -> `/en/blog`, `/blog/:path*` -> `/en/blog/:path*`
- `/cv` -> `/en/cv`, `/access` -> `/en/access`
- Update the 19 existing `permanentRedirects` in `next.config.ts` to target `/en/work/...` and `/en/blog/...` directly (1 hop instead of 2).

### Google Search Console Verification Plan
*(Current status in `docs/SEARCH_CONSOLE.md` §8 is `Not verified` across all items.)*
1. Verify domain property `rukon.dev` (DNS TXT record in Cloudflare) + URL-prefix `https://www.rukon.dev`.
2. Submit `https://www.rukon.dev/sitemap.xml`.
3. Run URL Inspection -> *Test Live URL* on `/`, `/en`, `/de`, `/en/work/rpoms`, `/de/work/rpoms`, and one translated article: verify `200 OK`, self-canonical, rendered localized HTML, and `hreflang` detection.
4. Monitor *Pages* report 2–4 weeks post-cutover: confirm legacy `/work/*` & `/blog/*` settle as redirected, `/*/access` as excluded by `noindex`, and zero `Duplicate without user-selected canonical` errors on localized URLs.
5. Verify Rich Results (`BreadcrumbList`, `BlogPosting`, `TechArticle`, `FAQPage`) per active locale.
