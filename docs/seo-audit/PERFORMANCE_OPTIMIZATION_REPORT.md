# Performance

Lighthouse 12, mobile, production, same machine, same day, median of three
with the range in brackets. Lab figures. No real-visitor data was available:
the free PageSpeed API answered "quota exceeded".

| | `/en` before | `/en` after | `/en/work` before | `/en/work` after |
| --- | ---: | ---: | ---: | ---: |
| Score | 82 (75-87) | 83 (82-85) | 76 (75-79) | 82 (79-85) |
| Blocking time, ms | 586 (439-969) | 561 (470-568) | 972 (778-1098) | 603 (483-759) |
| LCP, s | 2.66 | 2.68 | 2.50 | 2.51 |
| CLS | 0 | 0 | 0 | 0 |
| Background page data, decoded | 434 KB | 203 KB | 369 KB | 133 KB |
| Total transferred | 679 KB | 657 KB | 576 KB | 539 KB |

The "after" columns are release #30. Measured again after the image release
(#32), mobile:

| | Runs | Score | LCP | Blocking time | Transferred |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/en` | 5 | 82 (76-85) | 2.66 s | 578 ms (451-902) | 615 KB |
| `/en/work` | 3 | 81 (76-82) | 2.53 s | 655 ms (585-1014) | 522 KB |

Just before those five, a first attempt at `/en` gave two usable runs (74 and
83, blocking 1,030 and 507 ms) and one that crashed.

**Reading it:** `/en/work` improved: median blocking time 972 ms before, about
630 ms over all six runs since. Single runs still reach 1,014 ms, so judge by
medians. `/en` did not change measurably in score; it downloads 64 KB less.
LCP did not change on either page.

## Other pages and desktop, after release #30

Median of three, range in brackets. No usable "before" exists for these: the
RPOMS page has a single earlier run (90, blocking 352 ms), too few to compare.

| | Score | LCP | Blocking time | CLS |
| --- | ---: | ---: | ---: | ---: |
| `/en/work/rpoms`, mobile | 84 (84-89) | 2.41 s | 522 ms | 0 |
| An article, mobile | 86 (84-87) | 2.30 s | 481 ms | 0 |
| `/en`, desktop | 100 (100) | 0.58 s | 35 ms | 0 |
| `/en/work`, desktop | 100 (100) | 0.54 s | 20 ms | 0 |

SEO, accessibility and best practices: 100 on all of them.

**Mobile LCP of 2.3 to 2.7 s against 0.3 to 0.65 s below:** Lighthouse
simulates a slow phone on a slow network. A real browser on this PC's own fast
connection, in the browser suite on production, showed 0.27 to 0.65 s. Neither
is a measurement of your visitors.

## Fixed: every page downloaded the homepage in the background
- Evidence: 3 to 4 requests for `/en` data on each page, about 36 KB (280 KB
  decoded).
- Cause: the header and footer link to homepage sections, and Next.js
  prefetches visible links.
- Solution: `components/ui/link.tsx` prefetches homepage links on hover, focus
  or touch. Section links on the homepage itself are plain anchors.
- Verified: 0 such requests on load, 2 after hovering; clicks and the back
  button work.

## Fixed: images larger than shown
- Evidence: the RPOMS mark was fetched 640 px wide and shown at 56 px
  (29 KB, 28.8 KB of it wasted); the ITMS mark 256 px wide for 44 px; the
  homepage portrait 750 px wide for 364 px on a phone.
- Cause: each mark was requested at the width of its layout box, not its own
  proportions; the portrait's size hint ignored the page margin.
- Solution: `components/ui/project-mark.tsx` works out the width from each
  file's proportions; the hint in `hero-spotlight.tsx` subtracts the margin.
- Result, images loaded on a phone (412 px, light), before and after: the first
  part of `/en` 61 to 34 KB, `/en/work` 114 to 93 KB, `/en/work/rpoms` 46 to
  38 KB. Every image keeps its place and size, within 1 px of rounding.

## Left, with reasons
| Finding | Why |
| --- | --- |
| LCP 2.5 to 2.7 s, at the edge of "good" (2.5 s) | it is the hero paragraph, waiting for the web font on a simulated slow phone. A fix changes how the first screen looks or loads; the design was restored at the owner's request |
| Google Analytics, 182 KB, the largest script; about 300 ms of blocking time in the simulation | it is wanted, and already loads last. Delaying it until a visitor clicks or scrolls would lose visits that only read |
| "Unused JavaScript" 65 to 74 KB, "legacy JavaScript" 7 KB | mostly Analytics and the React and Next.js runtime, not site code |
| Large page (about 1,500 elements) | the homepage and project list show that much |
| INP | needs real visitors; see Search Console > Core Web Vitals |

Not measured: real visitors.
