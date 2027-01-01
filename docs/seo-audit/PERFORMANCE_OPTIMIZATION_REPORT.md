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

**Reading it:** `/en/work` improved: no "after" blocking time is as high as any
"before". `/en` did not change measurably. LCP did not change on either. Three
runs each is a small sample.

## Fixed: every page downloaded the homepage in the background
- Evidence: 3 to 4 requests for `/en` data on each page, about 36 KB (280 KB
  decoded).
- Cause: the header and footer link to homepage sections, and Next.js
  prefetches visible links.
- Solution: `components/ui/link.tsx` prefetches homepage links on hover, focus
  or touch. Section links on the homepage itself are plain anchors.
- Verified: 0 such requests on load, 2 after hovering; clicks and the back
  button work.

## Left, with reasons
| Finding | Why |
| --- | --- |
| LCP 2.5 to 2.7 s, at the edge of "good" (2.5 s) | it is the hero paragraph, waiting for the web font on a simulated slow phone. A fix changes how the first screen looks or loads; the design was restored at the owner's request |
| Google Analytics, 182 KB, the largest script | it is wanted, and already loads last |
| INP | needs real visitors; see Search Console > Core Web Vitals |

Not measured: desktop, and "after" figures for project and article pages.
