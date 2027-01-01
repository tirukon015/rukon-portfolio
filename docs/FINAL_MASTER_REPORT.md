# Final master report, 2027-01-01

https://www.rukon.dev, repository `tirukon015/rukon-portfolio`. Written so that a reader
without any other knowledge of the project can continue from it. For daily use:
[owner's manual](FINAL_RUKON_WEBSITE_MASTER_MANUAL.md).

## 1. Executive summary
- The site's own faults are repaired: 62 needless bold tags, ambiguous
  links, oversized HTML, over-long descriptions, a wrong German term. Seobility for
  `/en` went from 86% to **87%**.
- The serious one was not in the Seobility report: a single late translation had
  turned the German, Malay and Bangla homepages into English `noindex` pages from
  21 to 24 December. It cannot happen that way again, and tests replay it.
- 940 of 940 pages are technically indexable. Google had indexed 767 addresses on
  28 December, old ones included. The rest waits for Google.
- Every release is now tested before the merge and again on the live site.
- The weak point is links from other websites. No independent one is known.
- The design was not changed.

## 2. Original Seobility findings (`/en`, PDF of 2027-01-01)
| Area | Score | Finding | Verdict |
| --- | ---: | --- | --- |
| Overall | 86% | | |
| Metadata | 100% | | |
| Page quality | 96% | 62 bold tags | genuine, repaired |
| Page structure | 72% | 38 headings; bold tags | headings: one `h1`, no skipped level, all real titles; kept |
| Links | 68% | repeated link texts | menu, footer and project links to one target: legitimate. Ambiguous ones repaired |
| Server | 100% | | |
| External factors | 3% | 1 link from 1 site in Seobility's data | genuine, cannot be solved in the code |

## 3. SEO fixes
| Release | Content |
| --- | --- |
| #34 | homepage HTML 570 → 320 KB, descriptions fitted by width on 384 pages, image texts, shorter links |
| #36 | German term corrected in 50 places, wider indexing checks |
| #37 | `noindex` on plain-text copies, `/index.html` redirect, Bing ownership |
| #39 | bold tags, ambiguous links, translation rule for main pages, structured data, `llms.txt`, all checks in section 15 |

Causes and details: [SEOBILITY_RECOVERY](seo-audit/SEOBILITY_RECOVERY.md),
[INDEX_CLEANUP](seo-audit/INDEX_CLEANUP.md), [CHANGELOG](CHANGELOG.md).

## 4. SEO before and after
| Seobility, `/en` | 1 January, before | 1 January, after |
| --- | --- | --- |
| Overall | 86% | **87%** |
| Metadata | 100% | 100% |
| Page quality | 96% | 100% |
| Page structure | 72% | 72% |
| Links | 68% | 68% |
| Server | 100% | 100% |
| External factors | 3% | 3% |

What still costs points: 38 headings (real titles, kept), link texts that occur
more than once (menu and footer, kept), and links from other websites.

| Own measurement | Before | After |
| --- | ---: | ---: |
| Bold tags on `/en` | 62 (46 empty) | 0 |
| HTML of `/en` | 563 KB | 313 KB |
| Pages tested before a release | 235 | 940 |
| Orphan pages; deepest page | not known | 0; 3 clicks |

## 5. Performance
| Lighthouse, production | Runs | Score | Main content visible (LCP) | Blocking time | Layout shift |
| --- | --- | --- | --- | --- | --- |
| English homepage, phone | 3 | 82 (81-83) | 2.57 s (2.50-2.71) | 571 ms (534-624) | 0 |
| German homepage, phone | 3 | 79 (78-82) | 2.57 s (2.50-2.58) | 742 ms (567-829) | 0 |
| Malay homepage, phone | 3 | 85 (85-88) | 2.54 s (2.46-2.54) | 484 ms (393-493) | 0 |
| Bangla homepage, phone | 3 | 72 (71-72) | 3.13 s (3.04-3.14) | 931 ms (922-952) | 0 |
| `/en/work`, phone | 2 | 76 and 83 | 2.43 and 2.50 s | 553 and 977 ms | 0 |
| `/en/work/rpoms`, phone | 3 | 83 (81-86) | 2.36 s (2.30-2.43) | 575 ms (492-663) | 0 |
| An article, phone | 3 | 85 (85-86) | 2.28 s (2.23-2.38) | 501 ms (496-514) | 0 |
| English and German homepage, computer | 3 each | 100 | 0.56 s | 8 and 4 ms | 0 |

Middle value of the runs, range in brackets, 1 January 2027.

SEO, accessibility and best practices: 100 on every page, with one exception: in one
run Lighthouse could not download robots.txt (SEO 92); the file answered 200 in five
requests afterwards. One run of `/en/work` failed in Lighthouse itself.

Lighthouse 12 on production, one PC, simulated slow phone. Scores move with the
machine's load. No speed improvement is claimed for this release; it changes
almost no code that runs in the browser. Google Analytics causes about 300 to
450 ms of the blocking time. Hiding sections until they are scrolled to was
tested and not adopted: 978 (598-1192) against 926 (665-1496) ms is no
reliable gain. Earlier measurements:
[PERFORMANCE_OPTIMIZATION_REPORT](seo-audit/PERFORMANCE_OPTIMIZATION_REPORT.md).

## 6. Core Web Vitals
Google has no real-visitor data: too few visitors (Search Console, 2027-01-01).
In the laboratory: layout shift 0; main content as above; INP cannot be measured
without visitors.

## 7. GEO and AI discoverability
- One identity (`Person`) on every page, same name, title and place, connected to
  GitHub and LinkedIn; new: university, contact form, five technologies.
- `llms.txt` lists services, technologies by use, contact, projects, articles.
- GPTBot, OAI-SearchBot, PerplexityBot and ClaudeBot are allowed.
- **Measured 2027-01-01:** one AI search tool, asked for the full name with
  "developer Cyberjaya portfolio", returned other people. Asked about postgres.js
  behind Supabase's pooler, it did not return the article. Analytics shows 2
  visits from chatgpt.com in 28 days. That is the starting point to compare with.

## 8. Hiring discoverability
Name, role, place, availability and proof stand in the first screen and in the
structured data. Each skill links to the project behind it. Every article and
project ends with author and contact. GitHub's website field pointed to LinkedIn
and now points to the site. Missing: the LinkedIn headline and Featured section
([list](seo-audit/PROFESSIONAL_BRAND_OPTIMIZATION.md)), which only the owner can edit.

## 9. Links and authority
Search Console: 11 links from 3 sites (facebook.com 4, vercel.app 4, linkedin.com 3).
Set on 2027-01-01 and opened afterwards: GitHub profile, profile page, and the
READMEs of SpenDrop and ResearchForge. All are the owner's own and carry little
ranking weight. Nothing was bought or registered.
[BACKLINK_TRACKER](seo-audit/BACKLINK_TRACKER.md).

## 10. Google Search Console
| State | Result |
| --- | --- |
| Technically indexable | 940 of 940; Google's live test 9 of 9 |
| Submitted | sitemap, 940 addresses, status Success; 9 pages by request |
| Crawled | partly: 367 known addresses never crawled |
| Indexed | 767 addresses (data of 2026-12-28) |
| Updated in results | no: 11 refresh requests pending |

No manual action, no security problem. 2026-12-07 to 12-30: 21 clicks, 2,310
impressions, position 8.4. [Full report](seo-audit/GOOGLE_SEARCH_CONSOLE_FINAL_REPORT.md).

## 11. Bing
Sitemap submitted and read, 940 pages. `/en` and `/de` indexed. Changed
addresses go to IndexNow after each release; "received" is not "indexed".

## 12. Analytics
GA4 collects; one page view per page, now tested after each release. Linked to
Search Console. 707 sessions in 28 days, most of them direct with 4% engagement,
probably automated; 17 from Google, 7 from Bing.

## 13. Language routes
`/en`, `/de`, `/ms`, `/bn`: 235 pages each, canonical to themselves, complete
mutual hreflang, same lists in page and sitemap, correct `<html lang>`. `/`
redirects by choice, then country.

## 14. Architecture and infrastructure
Next.js 16.4.6, React 19, Tailwind CSS 4, on Vercel; PostgreSQL for requests,
sessions and settings only. Metadata, structured data and sitemap are made
centrally, so a new project or article needs none by hand.
[Handover](engineering/MASTER_PROJECT_HANDOVER.md), [ARCHITECTURE](ARCHITECTURE.md).

## 15. Regression protection
What each check catches: [REGRESSION_PREVENTION](engineering/REGRESSION_PREVENTION.md).
Rules, binding for AI agents through `CLAUDE.md`:
[PRODUCTION_GUARDRAILS](engineering/PRODUCTION_GUARDRAILS.md). The design is
compared with the live site by `npm run check:design`.

## 16. CI/CD
- **build**, on every pull request: types, lint, unit and database tests, audit,
  translations, articles, build, site, languages, functions, browser, speed.
- `main` accepts a merge only when "build" is green; no force-push, no deletion.
  Administrators can override in an emergency.
- **Verify production**, after each Production deployment: `check:site`,
  `check:functions`, `check:analytics`, then IndexNow. First run: passed.

## 17. Commit and pull request
[#39](https://github.com/tirukon015/rukon-portfolio/pull/39), merged as [`0d7e3a4`](https://github.com/tirukon015/rukon-portfolio/commit/0d7e3a485ba564be30a209f435e1d82af7aade08). Its first CI run failed and
blocked the merge: the database tests had left three languages switched off, so CI had
only ever built English. Repaired in the same pull request.
Earlier on the same day: #34 to #38.

## 18. Vercel deployment
https://rukon-portfolio-euskvv6uc-rpoms.vercel.app. Before it: `23dfd03`, for a rollback.

This report and the manual were published afterwards in a documentation-only
release, which does not change the site.

## 19. Production verification
| Check | Result |
| --- | --- |
| CI, unit and database tests | 99, 174, 120 and 243 passed, 0 failed |
| CI, language settings; functions | 55 of 55; 336 of 336 |
| CI, browser (console, 11 widths, menus, filters, languages, accessibility), speed budgets | passed |
| Live site: pages, links, images | 940, 996, 89; no fault |
| Live site: functions | 314 of 314 |
| Live site: page views | exactly one on each of 3 pages |
| Design against the version before, 9 pages, phone and computer | no difference. The GitHub section shows live data and was compared by eye |

Run: <https://github.com/tirukon015/rukon-portfolio/actions/runs/53125657081>.

## 20. What depends on others
| Item | Who |
| --- | --- |
| Crawling and indexing the waiting pages; replacing old results | Google, Bing |
| Accounts on dev.to, Hashnode, Peerlist; answers on Stack Overflow (texts ready) | owner |
| LinkedIn headline and Featured section | owner |
| Consent question for European visitors before Analytics loads | owner's decision |
| Analytics: keep data 14 months instead of 2, exclude own visits | owner |
| Row T-0021: a few interface texts; review by native speakers | translator |

## 21. Second release of 1 January: authority, structure, Bangla font
Pull request [#41](https://github.com/tirukon015/rukon-portfolio/pull/41), merge
commit [`9bf30b8`](https://github.com/tirukon015/rukon-portfolio/commit/9bf30b83eebb05dfe519cf57780c7518d0ca0cb0),
deployment https://rukon-portfolio-66uffajl9-rpoms.vercel.app. Version before, for
a rollback: `f36eb02`. The tables above describe the release before this one.

### The 87%, checked again
| Finding | Cause | Result |
| --- | --- | --- |
| Link texts used more than once | The closed phone menu and a second language menu put nine links into every page again | repaired: `/en` 145 → 136 links |
| | Menu, footer, project lists | kept, useful |
| 38 headings on `/en` | 18 projects, 5 kinds of work, 3 roles, 3 articles, 9 sections | kept: all real titles |
| | On `/work`, "Key highlights" was a heading on every card | repaired |
| 1 link from 1 website | no independent links | one submission waiting, see [BACKLINK_TRACKER](seo-audit/BACKLINK_TRACKER.md) |

**New Seobility score: not measured.** The three free checks of 1 January were
used. The last measured value stays 87%.

### Also changed
- Two articles from real work, 186 in English. The operations center had one
  page linking to it and now has an article.
- The Bangla font is preloaded and 75 KB instead of 108.
- GitHub profile: links to four projects and two articles. Topics on three
  repositories.

### Speed on production, simulated phone
| Page | Before: score, LCP, blocking | After: score, LCP, blocking |
| --- | --- | --- |
| English homepage | 82 (81-83), 2.57 s, 571 ms | 84 (75-87), 2.57 s, 541 ms |
| German homepage | 79 (78-82), 2.57 s, 742 ms | 78 (76-82), 2.49 s, 824 ms |
| Malay homepage | 85 (85-88), 2.54 s, 484 ms | 80 (78-85), 2.54 s, 783 ms |
| Bangla homepage | 72 (71-72), 3.13 s, 931 ms | 72 (71-72), 3.01 s, 1,035 ms |
| `/en/work` | 76 and 83 | 84 (84-84), 2.51 s, 538 ms |
| `/en/work/rpoms` | 83 (81-86), 2.36 s, 575 ms | 83 (82-84), 2.41 s, 591 ms |
| An article | 85 (85-86), 2.28 s, 501 ms | 85 (82-88), 2.18 s, 520 ms |
| Computer: English; Bangla (one run) | 100; not measured | 100; 99 |

Middle values; after: three runs, `/en` and `/ms` eight. **No overall gain
is claimed.** First text on the Bangla page appears earlier: 1.12 s
instead of 1.69. Blocking time swings by up to
500 ms between runs of one page, because the browser lays the long page out in
two to five passes, depending on how its HTML arrives. No script forces it
(Lighthouse: no forced reflow). Less would need shorter pages, which is a
design decision.

### Google, read 2027-01-01
`/en`, `/de`, `/ms` and `/bn` are all indexed, crawled on 1 January. `/de` had been
lost on 22 December; `/ms` and `/bn` were never indexed before. Overall figures
are still those of 28 December: 767 indexed, 459 not. Indexing of the two new articles was
requested; that is not yet indexing.
Bing: sitemap read on 1 January; page counts not shown yet.

### Production check
The automatic check after the release stopped with 235 failures, all from one
new rule of this release. Vercel adds an attribute to the `<html>` tag which
local builds do not have, so the rule did not recognise Bangla pages. The
pages were right. The rule is corrected in the next release, and all three live
checks were repeated by hand: 942 pages without
a fault, 314 of 314 functions, one page view per page.

## 22. Links, translations and the speed study, 2027-01-01

### Links between pages
Pages of this site that link to the project, menus and lists not counted:

| Project | Before | After |
| --- | --- | --- |
| LinkNest | 1 | 6 |
| Startup Research Hub | 1 | 3 |
| Infrastructure Operations Center | 2 | 4 |
| Driver inspection tool | 2 | 4 |
| Neks Cloud | 4 | 6 |
| Inspection Hub | 5 | 6 |
| Commerce Operations Hub | 2 | 3 |

### Translations
T-0021 and T-0023 are done in German, Malay and Bangla. All 303 texts of the two
articles were compared with the English by program: the same numbers, links and
technical terms. They have not been read by native speakers.

### New articles on the live site
Title, description, canonical, `BlogPosting` with the author's id, breadcrumbs,
links in both directions and sitemap entry: correct. Google has indexed both
English pages (crawled 1 January, 19:54 and 19:55). Bing does not know them yet.

### Why phone speed varies, and what was tried
Measured on one computer with the processor slowed four times, variants
alternating, middle value and range. With this method one page varies by about
10%. Lighthouse varies more because it estimates a slow phone from a
fast run. The page does the same work each time.

| Work on the homepage, slowed four times | English, German, Malay | Bangla |
| --- | --- | --- |
| Arranging text and boxes | 0.6-0.7 s | 1.7 s |
| Starting React, mostly compiling it | 0.4-0.5 s in one piece | the same |
| Time blocked in total | 1.1-1.3 s | 2.1-2.3 s |

The browser arranges the page in about six steps while it arrives. Each step is
mostly new content, so little is done twice. Bangla takes a second longer because its
letters combine, and every word has to be shaped.

| Tried | Result | Decision |
| --- | --- | --- |
| Skip sections below the screen (`content-visibility`), 8 runs per language | blocked time 4 to 15% lower in English, German, Bangla; 2 to 6% higher in Malay; longest single freeze worse in all four. On a computer the "About" link stops 1,000 pixels off | no |
| Bangla from the device's own font | 0.3-0.4 s more | no |
| Bangla font in four fixed weights, 6 runs | 0.5 s more, and a larger download | no |
| No letter spacing, no font features, no colour transitions | no clear difference | no |
| Calendar removed, as a test only, 7 runs | no difference | stays |

**No speed gain is claimed.** What is left is React's own start and the amount of
text, which stays by decision.

### Link from developer-portfolios
Pull request 4672 was merged on 1 January. The README shows the name with a link to
`https://www.rukon.dev`, marked `nofollow` by GitHub. Not in Search Console yet.
