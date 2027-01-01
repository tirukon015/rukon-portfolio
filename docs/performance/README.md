# Performance

How fast the site is, what keeps it that way, and what to do when a check fails.
Measurements: [BASELINE-2026-12-15.md](BASELINE-2026-12-15.md).

## The budgets

`npm run check:performance` (CI runs it with `--lighthouse` after the browser
check) measures the built site as served and fails when a page exceeds
[`performance-budget.json`](../../performance-budget.json):

| Budget | Value | Today |
| --- | --- | --- |
| The site's own JavaScript per page, gzip, modern browsers | 175 KB | 147–158 KB |
| CSS per page, gzip | 15 KB | 12.2 KB |
| Script and style files per page | 14 | 11 |
| HTML per page, gzip | per route, ~15% over today | 13–74 KB |
| Source image in `public/` | 1600 KB (exceptions listed) | `profile.png` 3.7 MB, excepted |
| Lighthouse mobile, median of 3, on `/en`, `/en/work`, one article | score ≥ 85, LCP ≤ 3.5 s, TBT ≤ 350 ms, CLS ≤ 0.1 | CI has no Analytics ID: ~96 |

The JavaScript budget excludes `noModule` polyfills (old browsers only) and
third-party scripts. About 117 KB of the 150 KB is React and Next.js; the
site's own code is about 40 KB.

The Lighthouse limits are deliberately loose: lab scores move between runs and
machines, and a flaky check gets ignored. They catch a real regression (a large
dependency on every page, an LCP image hidden behind JavaScript, a layout
shift), not a two-point dip.

A run that ends in a Lighthouse runtime error (such as `NO_NAVSTART`, when
Chrome fails to record the trace) is tried up to three times before the check
fails; Lighthouse's own message says to run it again. A slow page is never
retried: it fails on its figures.

## When a check fails

1. Find what grew: compare the per-route table with the one above.
2. A new dependency on every page: import it only where it is used, or load it
   with `next/dynamic` on interaction.
3. A component marked `"use client"` that renders static text: make it a server
   component and pass the interactive part down as a small client child.
4. A large image: compress it (WebP/AVIF) before adding it to `public/`.
5. Only when the growth is intended, raise the budget in the same pull request
   and say why in its description.

## Rules that keep the first screen fast

- Every public page is static and served from the CDN. Only `/` looks at the
  visitor, and the proxy answers it in the region nearest them
  (`lib/i18n/front-door.ts`). Do not make a public page read cookies or headers.
- Above-the-fold content is never wrapped in `<Reveal>`: it is hidden until
  JavaScript runs.
- The first visible image of a page is eager with `fetchPriority="high"`;
  others are lazy.
- Links to the homepage are prefetched on hover, focus or touch, not on sight (`components/ui/link.tsx`); the header
  would otherwise make every page fetch the largest one.
- Google Analytics loads with `lazyOnload`, after the page has loaded.
- Translations are server-only: no locale's text reaches the browser bundle.

## Lab and field

Lighthouse numbers are lab measurements of one simulated device and network
(Moto G Power, slow 4G, 4x CPU slowdown). They are not what visitors
experience. Field data (CrUX) for rukon.dev is in PageSpeed Insights and
Search Console's Core Web Vitals report once the site has enough traffic. INP
exists only in field data; the lab substitute is TBT.
