# Search results: what is outdated, and how to refresh it (2027-01-01)

> Superseded the same day by GOOGLE_SEARCH_CONSOLE_FINAL_REPORT.md: outdated
> Google results are now confirmed, and the owner steps at the end are done.

Four different things, never to be confused:

| State | Meaning | Today |
| --- | --- | --- |
| Fixed in production | the live page is right | yes |
| Submitted | a search engine was told | Bing and others through IndexNow; Google: owner, below |
| Recrawled | the engine has read the new page | unknown |
| Updated in results | a search shows the new text | not verified |

## What could be seen
| Where | Outcome |
| --- | --- |
| Google, one search in a normal browser | robot check; not bypassed, no results seen |
| Bing, eight searches | unrelated pages, the `site:` filter was ignored: says nothing either way |
| DuckDuckGo | robot check |
| An AI search tool, index unknown | an old copy of the homepage text, from before 2026-11-06, with a name the site no longer shows |

No Google result has been confirmed as outdated, so no address is listed as one.

## Fixed here
German titles and descriptions called the systems "Betriebssystem" (an
operating system such as Windows). Corrected wherever that was the meaning, in
50 places. Eleven addresses showed it in their title or description:
`/de/blog` and its pages, `/de/work/rpoms`, `/de/work/router-retest-distribution`
and the articles about admin panels, maintenance, the development environment
and the code audit.

## Technical indexing: 940 of 940 pages right
Status 200, one canonical pointing at itself, hreflang complete and the same in
page and sitemap, x-default in English, no noindex in page or header, not
blocked by robots.txt, plausible `lastmod` that agrees with the article's
`dateModified`, Person, WebSite, breadcrumb and article data present, `og:url`
and `og:locale` right. Addresses with `utm_` point their canonical at the clean one.

`npm run check:site` tests all of this on every pull request, in all languages.

Known and harmless: `http://rukon.dev/` takes three redirects (https, www,
language). The first two belong to the hosting. No link on the site uses it.

## For the owner: Search Console, about 20 minutes
It needs a signed-in Google account, so it could not be done from here.
1. Search Google for `site:rukon.dev` with the name, then
   `site:rukon.dev Betriebssystem`. Note the address of anything wrong.
2. Sitemaps: enter `sitemap.xml`, Submit.
3. URL inspection, then **Test live URL**, then **Request indexing**, for:
   `/en`, `/de`, `/ms`, `/bn`, `/de/blog`, `/de/work/rpoms`,
   `/de/work/router-retest-distribution`.
4. If step 1 showed an old text:
   <https://search.google.com/search-console/remove-outdated-content>, paste the
   address, enter a word that is gone from the live page. This refreshes the
   result; it does not remove the page. Do not use "Temporarily remove URL":
   it hides the whole page for about six months.
5. Pages report: open each reason with the steps in
   [the manual](../seo-manual/GOOGLE_SEARCH_CONSOLE.md). Check Security issues
   and Manual actions: both should be empty.
6. Bing: <https://www.bing.com/webmasters>, Import from Google Search Console.
