# International SEO, 2027-01-01

## 1. State

The plan in the brief (`/en/`, `/de/`, `/ms/`, `/bn/`) is already live, all four
with real text. 235 pages in each, 940 in the sitemap. Nothing was activated.

| Check, all 940 production pages | Result |
| --- | --- |
| `<html lang>` matches the address | 940 of 940 |
| Self-referencing canonical | 940 of 940 |
| hreflang complete, reciprocal, `x-default` = English | 940 of 940, and equal to the sitemap |
| A page without a translation | served in English, `noindex`, canonical to English, not in the sitemap (none today) |
| Language chosen by location | only at `/`, temporary redirect, never cached. Every other address answers everyone alike, so crawlers reach all languages |
| Language switcher | links to the same page in the other language |

## 2. Found and changed

- Problem: shared project links in every language showed the same generic card.
  Solution: LINKEDIN_SOCIAL_SHARING_AUDIT §2.
- Translated text was not edited (`CLAUDE_LANGUAGE_POLICY.md`). The new English
  text has row T-0021 in the handover; the words a screen reader adds to share links are English
  until translated.

## 3. Open risk: 705 unreviewed translated pages

- Problem: 705 of 940 indexable pages are AI translations that no native
  speaker has reviewed (stated in the handover, rows T-0001 to T-0003, T-0020).
- Why it matters: Google's spam policy names automated translation at scale
  "where little value is provided to users" as scaled content abuse. Good
  translations are allowed; the risk is in quality nobody has checked, and in
  crawl attention spread over four times the pages on a young site.
- Not changed: there is no evidence of harm, and removing languages would be a
  large, owner-level decision. The evidence to decide with is in Search
  Console: Pages report, filtered by `/de/`, `/ms/`, `/bn/`.
- Recommendation, in order:
  1. Have a German speaker review `/de`, `/de/work`, `/de/work/rpoms`, `/de/cv`
     and the five most visited German articles.
  2. If after three months most `bn` and `ms` articles are "Crawled, currently
     not indexed", set those articles to `noindex` and keep home, work and
     projects.

## 4. Is German an opportunity?

Not established. Two visitors show nothing, and the German pages already
exist, so there is nothing further to build. Judge it after 90 days on: Search
Console impressions from Germany for `/de/` pages against `/en/` pages. German
developers commonly search in English for error-level problems, so the English
articles may be what they find; the German project pages and CV matter more for
recruiters.

## 5. Bengali share images

- Problem: share images of Bangla articles show vowel signs in the wrong place.
- Evidence: `/bn/blog/csv-formula-injection-in-exports/opengraph-image`, viewed.
- Root cause: the image renderer (Satori, in `next/og`) does not shape complex
  scripts.
- Solution: the new project cards print only the project name and technologies
  in Bangla. The 184 article cards were left: showing the English title there
  would replace translated text, which needs the owner's permission.
