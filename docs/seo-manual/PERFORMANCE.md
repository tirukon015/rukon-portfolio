# Speed

| Measure | Meaning | Good |
| --- | --- | --- |
| LCP | the main content is visible | 2.5 s or less |
| INP | reaction to a tap | 200 ms or less |
| CLS | things jumping about | 0.1 or less |

## Check
- <https://pagespeed.web.dev>, test `https://www.rukon.dev/en`, Mobile.
  - Top part, "real users": what counts. It says "no data" until the site has
    more visitors.
  - Lower part: a simulated slow phone. Moves by 5 to 10 points between runs, so
    take three and use the middle one.
- Search Console > Core Web Vitals, for the same real-user data over time.

## What is normal here
CLS 0. Mobile lab score about 75 to 95, depending mostly on the test machine.
Google Analytics is the heaviest single thing on the page.

## Keep it fast
- Compress pictures before adding them (WebP, under about 300 KB).
- Be careful with chat widgets, trackers and embeds; each costs speed.
- Every pull request is measured against `performance-budget.json` and fails
  if a page grows too much.

Detail: [../performance/README.md](../performance/README.md).
