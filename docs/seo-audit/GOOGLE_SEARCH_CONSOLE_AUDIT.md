# Google Search Console audit, 2027-01-01

**Status: not performed. Search Console data was not accessible.** No figure
about indexing, clicks, impressions or positions appears in this folder,
because none was seen.

## Why

- Problem: the property `sc-domain:rukon.dev` is open in the owner's Chrome,
  but this session had no browser-control tool connected to that Chrome.
- Evidence: the session's tool list had no Chrome tools on three checks during
  the work; no `gcloud` or Search Console API credential exists on the machine.
- Root cause: Claude in Chrome was not connected to the terminal session.
- Not done on purpose: reading the browser's cookies or profile to get in
  another way. That bypasses the sign-in and is not an authorised route.
- Fix: start the session with `claude --chrome`, or run `/chrome` and connect
  the extension, then ask for "the Search Console part of docs/seo-audit".

## What could be established without it

| Question | Answer | Evidence |
| --- | --- | --- |
| Is the site in a search index at all? | Yes, in the index behind the web search tool used here (not Google's) | 10 results for the site, home, articles |
| Has the move to `/en/...` (14 December 2026) settled there? | No, it is under way | 6 of 10 results still use the old addresses, 4 the new ones |
| Do the old addresses pass visitors on? | Yes, one permanent redirect (308) | `check:functions`, 314 checks on production |
| Is anything blocking a crawler? | No | Googlebot, Bingbot, GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, LinkedInBot user agents all get 200 |
| Could Google index every sitemap page? | Technically yes | all 940 URLs: 200, self-canonical, no `noindex`, one `<h1>` |

A mix of old and new addresses is the normal state some weeks after a move.
It should shrink; it needs no change to the site.

## Procedure for the owner (about 15 minutes)

1. **Sitemaps**: resubmit `https://www.rukon.dev/sitemap.xml`. Expect "Success"
   and 940 discovered pages.
2. **Pages**: read the "Why pages aren't indexed" table with this key.

| Reason | Expected here | Action |
| --- | --- | --- |
| Page with redirect | about 230 old addresses without `/en`, apex and http hosts | none |
| Excluded by 'noindex' | `/en/access` and its language versions | none |
| Blocked by robots.txt | `/api/`, `/admin`, `/access/verify` | none |
| Alternate page with proper canonical tag | few | none |
| Crawled, currently not indexed | some `de`/`ms`/`bn` articles | see INTERNATIONAL_SEO_REPORT §3; if it is most of them, act on that |
| Discovered, currently not indexed | many, on a young site with 940 URLs | wait; watch the trend, not the count |
| Duplicate, Google chose different canonical | none | investigate the named URL |
| Soft 404, server error, redirect error | none | investigate the named URL |

3. **URL Inspection > Request indexing** (there is a daily limit; this order):
   `/en`, `/en/work`, `/en/work/rpoms`, `/en/blog`,
   `/en/work/inspection-hub`, `/en/work/infrastructure-operations-center`,
   then the articles in the opportunity map (AEO_GEO_OPTIMIZATION_REPORT §5).
4. **Performance**, last 3 months: export Queries, Pages and Countries. Filter
   Country = Germany and note the queries. Pages with many impressions and a
   CTR below 1% at positions 1 to 10 are the ones whose titles to revisit;
   positions 11 to 20 are the ones to link to more.
5. **Removals > Outdated content**: see REMAINING_ACTIONS item 2.
