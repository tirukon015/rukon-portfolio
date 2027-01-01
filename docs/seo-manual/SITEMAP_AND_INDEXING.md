# Sitemap and indexing

- The sitemap is <https://www.rukon.dev/sitemap.xml>: every page Google should
  index, 940 on 2027-01-01 (235 in each of four languages).
- It is generated from the content. A new article appears in it within an hour
  of its publication day. Never edit it by hand.
- Left out on purpose: `/en/access`, the admin area, the API, old addresses,
  the plain-text files for AI tools.
- robots.txt is <https://www.rukon.dev/robots.txt>. It blocks `/api/`, `/admin`
  and `/access/verify` only.

## From published to found
1. Published → in the sitemap (an hour).
2. Discovered → crawled (days to weeks).
3. Indexed (Google's decision).
4. Shown for a search (depends on content and on links from elsewhere).

Steps 2 and 3 go faster when other pages link to the new one. So link each new
article from an older one.

## Bing and others
Happens by itself after each release (GitHub > Actions > Verify production).
By hand, in the project folder:
```
node scripts/submit-indexnow.mjs --since 3
```
"200" or "202" means received. Microsoft Copilot answers from
Bing's index, so this is worth doing. Google does not take part.
