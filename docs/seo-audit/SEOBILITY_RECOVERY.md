# Seobility audit of /de: causes and fixes (2027-01-01)

Starting point, Seobility on `https://www.rukon.dev/de`: overall 75%, metadata
91, page quality 78, page structure 67, links 37, server 97, external factors 3.
The same checks were then run on all 940 pages in the four languages.

## Findings and fixes

| Problem | Cause | Severity | Where | Fix |
| --- | --- | --- | --- | --- |
| 557 KB of HTML (570 KB measured here) | The contribution calendar sent 365 elements with full class lists and labels twice: as HTML and in React's payload | High | 4 homepages | `heatmap-grid.tsx` draws them from one compact string, still in the server's HTML |
| Description 1,023 px wide | Length was limited by characters, never by width | Medium | 384 pages over 1,000 px: en 37, de 102, ms 134, bn 111 | `lib/snippet.ts` measures width; every description is fitted to 985 px. The German homepage text was rewritten |
| Two images without alternative text | The portrait (one image per theme) was marked as decoration | Medium | 4 homepages; thumbnails on 4 `/work` pages | The existing translated portrait text and figure descriptions |
| Repeated link texts ("Übersicht" 18 times) | Generic labels | Medium | homepages, `/work` | The project's name is added for search engines and screen readers |
| Very long link texts | Whole rows, with date and summary, were the link | Medium | about 870 pages | Only the title is the link; the row stays clickable |
| Links with a query, `/cv?from=hero` | Label for the CV form | Low | homepages | A fragment, which is not a separate address |
| Repeated links to the GitHub profile | Private repositories point there | Low | homepages | Left to each project's own page |
| Headings in the footer | Column titles were `h3` | Low | all pages | Plain labels, still naming their navigation |
| Few sharing options | Only LinkedIn, only in English | Low | all | Plain links to four networks and the device's share sheet |

## Already right on all 940 pages
One `h1`, no skipped heading level, one `main`, canonical, complete reciprocal
hreflang, unique titles and descriptions per language, valid JSON-LD, working
internal links and images, working share images.

## Result on production
Release `74bbed0` ([#34](https://github.com/tirukon015/rukon-portfolio/pull/34)),
deployment `rukon-portfolio-hkxkresbx-rpoms.vercel.app`. Previous, for a rollback: `b26ed65`.

| | Before | After |
| --- | ---: | ---: |
| HTML of `/de` (compressed) | 570 KB (48 KB) | 320 KB (39 KB) |
| HTML of `/en`, `/ms`, `/bn` | 563, 567, 671 KB | 312, 317, 376 KB |
| Description of `/de`, measured at Arial 14 px | 1,028 px | 956 px |
| Pages with a description over 1,000 px | 384 | 0 (widest 985) |
| Images without alternative text, 940 pages | 2 on each homepage, more on `/work` | 0 |
| Links with a query | 4 homepages | 0 |

Lighthouse 12 on production, mobile, three runs each, medians:

| | Score | LCP, ms | Blocking time, ms |
| --- | ---: | ---: | ---: |
| `/de` | 83 / 82 | 2739 / 2537 | 517 / 594 |
| `/en` | 85 / 86 | 2689 / 2514 | 473 / 446 |
| `/ms` | 80 / 84 | 2807 / 2502 | 604 / 525 |
| `/bn` | 73 / 73 | 3076 / 3042 | 855 / 867 |

SEO, accessibility and best practices are 100 and CLS is 0, before and after.
Three runs are too few to call the small differences an improvement.

Also on production: `check:site` OK (940 pages, 996 links, 795 share images),
`check:functions` 314 of 314, 28 pages in Chrome without a console or HTTP
error, all 370 calendar days correct in English and Bangla (they add up to the
total shown). The share row fits one line from 390 px; on narrower phones it can
take two, without overflow.

**Seobility itself was not repeated.** It first answered that the free daily
limit was used up, then asked for a human check. The new score is unknown until
the owner runs it.

## What remains, and why
- **The rest of the HTML.** Next.js sends each page's content twice, as HTML and
  as data for React. That is how the App Router works. Compressed, the page was
  46 to 54 KB before this work.
- **External factors, 3%.** This counts links from other sites. Code cannot
  change it, and buying links breaks Google's rules. Real ones: the LinkedIn
  profile, GitHub repositories, articles published elsewhere that link back.
- **Some long titles.** 106 titles are wider than 580 px (en 16, de 23, ms 51,
  bn 16). Google shortens the display; the words still count. Shortening
  translated titles needs a translator.
- **"Betriebssystem" in the German text**: see T-0022 in
  [the translation handover](../translation/TRANSLATION_HANDOVER.md).

`npm run check:site` now fails if a description is too wide, an image has no
alternative text, an internal link has a query, or a page exceeds 650 KB.
