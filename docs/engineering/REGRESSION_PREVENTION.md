# What is checked automatically

| Risk | Check | Runs |
| --- | --- | --- |
| Missing or duplicate title or description, too long a description | `check:site` | pull request, live |
| Wrong canonical, unexpected `noindex` (page or header), robots.txt block | `check:site` | pull request, live |
| hreflang incomplete, or different from the sitemap; wrong `<html lang>` | `check:site` | pull request, live |
| Page lost from the sitemap, fewer pages than the baseline | `check:site`, `BASELINE_METRICS.json` | pull request, live |
| Orphan page, or too many clicks from the homepage | `check:site` | pull request, live |
| A project that only the lists link to: fewer than two other pages | `check:site` | pull request, live |
| Invalid structured data, author described differently on two pages, a project claiming to be the author's profile | `check:site` | pull request, live |
| Broken link, redirect chain, broken image or share image, missing alt | `check:site` | pull request, live |
| Empty or excessive bold, skipped or empty heading, one link text for two pages | `check:site` | pull request, live |
| German "Betriebssystem" in a title or description | `check:site` | pull request, live |
| Confidential name in a page, feed or script | `check:site`, `npm test` | pull request, live |
| llms files appearing in search results | `check:site` | pull request, live |
| A late translation taking a main page out of search | `npm test`, `check:site` | pull request |
| Wrong redirect, 404, 5xx, header; API refusals | `check:functions` | pull request, live |
| Console errors, overflow at 11 widths, menus, filters, language switcher, axe accessibility, layout shift | `check:browser` | pull request |
| JavaScript, CSS, HTML, images, Lighthouse score, LCP, blocking time over budget | `check:performance`, `performance-budget.json` | pull request |
| A page view counted twice or not at all | `check:analytics` | live |
| Design changed by accident | `check:design` | by hand, before a pull request |
| Incomplete or malformed translation | `check:translations` | pull request |
| Article without links, metadata or unique text | `audit:articles` | pull request |

"live" is the workflow **Verify production**, after each Production deployment.

## Why some of these exist
- **December 2026, `/de` vanished from Google.** The homepage counted as
  translated only if every main project was. One project waiting for a new
  translation made the German, Malay and Bangla homepages English with
  `noindex`, from 21 to 24 December. Now lists and homepages need most of their
  entries, `npm test` replays the case, and `check:site` refuses a language
  whose homepage is not indexable.
- **62 bold tags, 46 empty.** The contribution calendar used `<b>` as a short
  tag name.
- **`/EN/work` on Windows.** Next.js stores rendered pages as files, and Windows
  does not tell `EN` from `en`, so the test damaged the cached `/en/work`. Local
  runs off Linux use another address; CI and the live check use the real one.
- **CI tested English only.** The database tests switched the other languages
  off, and the site was then built that way: 235 of 940 pages. Found on
  2027-01-01 by the page baseline. The build now gets a fresh database.

## Adding a check
Put it into the script that already visits those pages. It must name the page
and the cause, pass on Windows and Linux, and not depend on timing. Run it once
against https://www.rukon.dev too (`--base`): Vercel changes the HTML slightly,
for example `<html data-dpl-id="…" lang="bn">`. A rule that expected `lang` first
failed on all 235 Bangla pages on 2027-01-01, and none of them was wrong.
