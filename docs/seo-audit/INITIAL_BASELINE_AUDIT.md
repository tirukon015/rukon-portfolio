# Baseline before any change, 2027-01-01

Production at commit `cae9ff2` (deployed 24 December 2026). Measured, not
copied from earlier reports.

## Scope
Repository, git history, 29 merged pull requests, all existing docs, Vercel
project, and every one of the 940 production URLs in the sitemap. Search
Console and GA4 reports were not accessible
([why](GOOGLE_SEARCH_CONSOLE_AUDIT.md)). Supabase was not touched: no SEO issue
involves it.

The local folder was on an old branch (`feat/ga4-analytics-integration`, before
the history rewrite). Work was done in a separate copy from `origin/main`; that
branch and its files were left alone.

## Results

| Area | Baseline |
| --- | --- |
| Sitemap | 940 URLs (235 per language), valid, all 200 |
| Canonical, `lang`, one `<h1>`, description, share tags | correct on 940 of 940 |
| `noindex` on a sitemap page | 0 |
| Duplicate titles within a language | 0 |
| English titles over 60 characters | 17 (reviewed earlier, kept: the cut part is a trailing qualifier) |
| Images without `alt` | 0 |
| Broken internal links or images | 0 |
| Share images | 743 of 743 load at the declared size |
| Article length, English | median 1,271 words, shortest 637 |
| Functional checks | 314 of 314 |
| Crawler access | Googlebot, Bingbot and the main AI crawlers all get 200 |

## Lighthouse, mobile, production, median of three (lab)

| Page | Score | LCP | Blocking time | CLS | SEO / Accessibility / Best practices |
| --- | ---: | ---: | ---: | ---: | --- |
| `/en` | 82 | 2.66 s | 587 ms | 0 | 100 / 100 / 100 |
| `/en/work` | 76 | 2.50 s | 972 ms | 0 | 100 / 100 / 100 |

Lower than the 15 December figures (88 to 92). Both were taken on a busy
desktop machine and vary between runs, so they are only comparable with the
"after" figures taken the same way.

## Priorities set from this

| | Finding |
| --- | --- |
| P0 | none |
| P1 | 13 projects (104 URLs) shared with the site's generic card |
| P1 | Readers who land on an article or project find no introduction, LinkedIn or contact link near the end of the text |
| P2 | Every page fetches the whole homepage in the background while loading |
| P2 | `/github` has no site-wide link; titles "Work", "Blog", "CV" say nothing |
| P2 | `og:title` ends in the site name; LinkedIn links use a non-canonical host |
| P3 | Unreviewed translations, consent, external references: owner decisions |
