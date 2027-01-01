# Technical SEO audit

Each item: problem, evidence, cause, what was done, result. Production results
after the release are in [FINAL_PRODUCTION_VERIFICATION](FINAL_PRODUCTION_VERIFICATION.md).

## Fixed

### 1. One share image for 13 projects
- Evidence: 26 English project pages (104 with languages) named
  `/opengraph-image`.
- Cause: only five projects have a `shareImage`; the rest fell back.
- Solution: `app/[locale]/work/[slug]/opengraph-image.tsx`, drawn by
  `lib/share-card.tsx`, which the article cards now use too.
- Guard: `check:site` fails if a project or article uses the default card.

### 2. Hub page titles
- Evidence: "Work | …", "Blog | …", "CV | …".
- Solution: "Software Projects & Case Studies", "Software Engineering Blog",
  "Resume & CV". English only.
- Limit: no Search Console data was available to compare click rates; check in
  a month. One-word titles had little to lose.

### 3. `/github` nearly orphaned
- Evidence: linked from 0 of 234 other English pages.
- Cause: it is not in the header list the footer reuses.
- Solution: footer link on every page, with the existing translated label.

### 4. Structured data gaps
- Evidence: `/cv` and `/github` show breadcrumbs without `BreadcrumbList`.
- Solution: added. `WebSite` also lists `alternateName` ("Rukon", "rukon.dev"),
  which Google documents as the fallback for the site name in results.

### 5. Share titles and profile links
- `og:title` of articles and projects no longer ends in " | Touhidul Islam
  Rukon" (the site name is already in `og:site_name`).
- LinkedIn links and `sameAs` use `https://www.linkedin.com/in/tirukon015`.

## Checked and left as it is

| Area | Finding |
| --- | --- |
| robots.txt | allows everything but `/api/`, `/admin`, `/access/verify`; names the sitemap |
| Hosts | `http` and apex redirect permanently to `https://www`; the `vercel.app` production address redirects too |
| `/` | temporary redirect to the visitor's language. Correct: it differs per visitor |
| Trailing slashes | redirect to the address without |
| Old addresses | one hop, with query strings kept |
| `lastmod` | only where a real date is known. `priority` and `changefreq` are ignored by Google and harmless |
| `FAQPage` on 21 articles | Google stopped showing FAQ results in May 2026. The markup describes visible text and stays valid, so it was not removed; expect no rich result from it |
| `keywords` meta tag | absent, correctly: search engines ignore it |
| `Organization`, ratings, reviews | none, correctly: nothing genuine to describe |

## Not validated
Google's Rich Results Test and LinkedIn's Post Inspector need a signed-in
browser. The markup was parsed and checked on all pages by `check:site`.
