# Production baseline, 2027-01-01

What a later release is compared with. Machine-readable limits:
`BASELINE_METRICS.json`, `performance-budget.json`.

## Site
| | |
| --- | --- |
| Address | https://www.rukon.dev (`rukon.dev` redirects to it) |
| Languages | English, German, Malay, Bangla, all indexable |
| Pages in the sitemap | 942: English 237, German, Malay and Bangla 235 each |
| Projects, articles | 18 in each language; 186 in English, 184 translated |
| Internal links, images, share images checked | 996, 89, 795; none broken |
| Deepest page | 3 clicks from its language's homepage |
| `noindex` | only `/en/access` and, as plain text, `/llms.txt`, `/llms-full.txt` |
| Blocked in robots.txt | `/api/`, `/admin`, `/access/verify` |
| Functional checks | 314 of 314 |
| Lighthouse SEO, accessibility, best practices | 100, 100, 100 |
| Layout shift | 0 |

Speed figures with their ranges are in [FINAL_MASTER_REPORT](../FINAL_MASTER_REPORT.md), section 5.

## Design
The approved design is the live site. `npm run check:design` compares against
it, so no stored picture can go out of date. Rules: `docs/DESIGN_SYSTEM.md`.

## Changing the baseline
More pages: raise `minPages` in the pull request that adds them, so that losing
them later is noticed. Lower any value only for an intended reason, recorded in
`docs/CHANGELOG.md`.
