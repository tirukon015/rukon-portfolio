# Google Search Console: final report (2027-01-01)

Read in the owner's signed-in browser. Search Console counts are Google's own,
last updated 2026-12-28; they lag behind the site.

## Five states, never to be confused
| State | Result |
| --- | --- |
| Technically indexable | 940 of 940 sitemap pages (own test). Google's live test: 9 of 9 tested |
| Submitted to Google | sitemap, 940 addresses; 9 pages through Request indexing |
| Crawled by Google | partly: 367 known addresses had never been crawled |
| Indexed by Google | 767 addresses. Includes old addresses, so not "767 of 940" |
| Updated in search results | no, not yet: old texts were still shown on 2027-01-01 |

## Access
Domain property `rukon.dev`: full report access. Manual actions: none.
Security issues: none. HTTPS: 0 non-HTTPS addresses. Core Web Vitals: not
enough visitors for data. Mobile usability: Google no longer has this report.

## Sitemap
`https://www.rukon.dev/sitemap.xml`: submitted 2026-12-21, last read 2026-12-31,
status Success, 940 pages found. Not submitted again: it was current.
`https://rukon.dev/sitemap.xml` redirects to it.

## Not indexed: 459
| Reason | Pages | Finding |
| --- | --- | --- |
| Discovered, not indexed | 367 | Google's queue. The 10 examples shown are Bangla pages, never crawled. No technical fault found |
| Crawled, not indexed | 43 | of 10 examples: 7 old share images, `/index.md`, another subdomain; one real article |
| Page with redirect | 28 | intended: old addresses, `/`, apex |
| noindex | 12 | 11 are out of date, see below; 1 is a sign-in address on another subdomain |
| Not found | 5 | `/index.html` (twice) now redirects; the rest never existed |
| Alternative with canonical | 2 | intended: old project addresses |
| 403 and other 4xx | 2 | a scanner address, and another subdomain |

No server errors, soft 404, redirect errors or duplicates.

### Why `/de` was missing
Pages with an out-of-date translation are served in English with `noindex`.
Google read `/de` and ten others between 21 and 24 December, when new texts
were waiting for translation. Its stored copy of `/de` names `/en` as the
canonical, which is what that state produces. All 11 are indexable now. `check:site` now fails if a language's homepage is not.

## URL inspection
Live test for every row: available, crawl and indexing allowed, canonical is
the page itself. Request for every row: "Indexing requested".
| Page | In the index before | Last crawl |
| --- | --- | --- |
| `/en` | yes | 2026-12-28 |
| `/de` | no: noindex (old) | 2026-12-22 |
| `/ms` | no: discovered | never |
| `/bn` | no: unknown to Google | never |
| `/de/blog` | yes | 2026-12-16 |
| `/de/work/rpoms` | no: discovered | never |
| `/de/work/router-retest-distribution` | yes | 2026-12-15 |
| `/de/work/inspection-hub` | no: noindex (old) | 2026-12-21 |
| `/de/work/laptop-lifecycle-platform` | no: noindex (old) | 2026-12-21 |

## Outdated results, now confirmed
- A name removed from the site: 11 results, all old addresses without a
  language, which redirect to clean pages. Refresh requested for all 11;
  status Pending. No page was hidden or removed.
- Two partner names: 27 and 2 results, nearly all old addresses or old copies.
- "Betriebssystem" in German: 25 results, from before the correction; a few
  use the word correctly.

The last two groups clear when Google reads the pages again.

## Search performance, 2026-12-07 to 2026-12-30
21 clicks, 2,310 impressions, 0.9 % click rate, average position 8.4.
Most impressions: United States 723, Malaysia 208, Germany 179 (2 clicks).
Pages under `/de/` 157 impressions, `/ms/` 162, `/bn/` 99.

## Analytics
Collecting. Last 28 days: 707 sessions, of which 648 direct with 4 %
engagement; Singapore (294 users) and China (87) have none, which looks
automated. Google search 17 sessions, Bing 7, LinkedIn 1, Germany 3 users.
Search Console was not linked; **linked 2027-01-01**. Tracking unchanged.

## Bing
Site entry `rukon.dev` present; sitemap submitted and read 2027-01-01, status
Success, 940 pages found. `/en` and `/de` are indexed (read 2026-12-27 and
2026-12-17). Search figures: Bing asks for 48 hours. One notice: 2 images without
alternative text, in the copy Bing read before the image texts of PR #34.
IndexNow: 238 changed addresses sent 2027-01-01, answer 200. That means
received, not indexed. Bing shows no IndexNow figures yet.

## Changes in code
PR #37 (`0b7f01f`, merged as `2c2dd77`): `noindex` on the two plain-text copies,
`/index.html` redirect, Bing ownership file, homepage check.
On production: check:site OK, check:functions 314 of 314.
Rollback: `4a3cf49`.

## What only time or others can change
Google decides when to crawl and whether to index. Look again in two weeks:
the 367 should fall and `/de` should be indexed.
