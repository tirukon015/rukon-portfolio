# Google Search Console

Open: <https://search.google.com/search-console?resource_id=sc-domain:rukon.dev>

It answers "can Google read the site, and what do people search when they see
it". Data is two to three days old.

## Performance: what people search
1. Performance > Search results. Switch on all four boxes: clicks, impressions,
   CTR, position.
2. **Impression**: you were shown. **CTR**: clicks divided by impressions.
   **Position** 1 to 10 is the first page.
3. Read the Queries tab, then Pages, then Countries.

| You see | It means | Do |
| --- | --- | --- |
| Impressions, few clicks, position 1 to 10 | the title does not convince | rewrite title and description |
| Position 11 to 20 | nearly there | link to it from two related articles; add what is missing |
| Impressions falling for months | outdated or overtaken | update the article |
| No impressions after two months | not indexed, or nobody searches it | inspect the address |

Leave alone any page that is doing well.

## Pages: what is indexed
Indexing > Pages. Most "not indexed" lines are normal here:

| Reason | Normal? |
| --- | --- |
| Page with redirect | yes: old addresses without `/en` |
| Excluded by 'noindex' tag | yes: `/en/access` |
| Blocked by robots.txt | yes: `/api`, `/admin` |
| Discovered, or Crawled, currently not indexed | partly. Young site, 940 pages. Watch whether it falls over months |
| Soft 404, Server error (5xx), Redirect error | no. See TROUBLESHOOTING |

## Ask Google to look at a page
1. Paste the full address (`https://www.rukon.dev/en/...`) in the top bar.
2. "URL is on Google": done. Otherwise press **Request indexing**.
3. Once is enough. Asking again does not speed it up, and nothing guarantees
   indexing. Save it for new or much improved pages.

## Sitemap
Indexing > Sitemaps. `https://www.rukon.dev/sitemap.xml` should say **Success**.
It updates itself; you do not need to resubmit for each article.
