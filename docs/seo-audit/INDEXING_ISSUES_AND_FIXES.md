# Indexing: issues and fixes

Google's own view is unknown until Search Console is read
([procedure](GOOGLE_SEARCH_CONSOLE_AUDIT.md)). This lists what the site itself
could get wrong, and the result.

| Possible cause of non-indexing | Found? | Action |
| --- | --- | --- |
| Accidental `noindex` | no | none |
| Blocked in robots.txt | no | none |
| Wrong canonical | no, 940 of 940 correct | none |
| Broken or redirected sitemap entry | no | none |
| Server errors or slow responses | no; 940 pages fetched in 25 s, all served from the CDN | none |
| Crawler blocked by a firewall | no, tested with seven crawler names | none |
| Redirect chains | no; old address to page in one hop, two with the apex host | none |
| Orphan pages | `/github`, effectively | footer link added |
| Weakly linked pages | 8 English pages had 2 or fewer links from page bodies, mostly case studies reached only from their own overview | acceptable: each overview is linked from `/work`; listed for future articles to link to |
| Thin pages | `startup-research-hub` (257 words), `link-nest` (332) | left: short and true. Extend when there is more to say |
| Near-duplicates | overview and case study of one project | distinct titles, headings and content; the case study names the overview as its subject |
| Too many low-value pages | 705 translated pages, unreviewed | owner decision, INTERNATIONAL_SEO_REPORT §3 |

## Pages that should be indexed
All 940 in the sitemap.

## Pages that should not be
`/en/access` (`noindex`), `/api/`, `/admin`, `/access/verify`, old addresses,
`/llms.txt`, `/llms-full.txt`, `/index.md`. Seeing these as "not indexed" in
Search Console is right.

## Submission
- Bing, Yandex and others: every address is sent through IndexNow after the
  release (see the verification report).
- Google: the sitemap is named in robots.txt. Resubmitting it and requesting
  indexing need the owner's Search Console.
