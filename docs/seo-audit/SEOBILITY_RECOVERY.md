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
