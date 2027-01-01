# Remaining actions

Nothing here blocks the site. Each item needs the owner's account, a decision,
or other people. In order of value.

| # | Action | Who | Time |
| --- | --- | --- | --- |
| 1 | Search Console: resubmit the sitemap, read Pages and Performance ([steps](GOOGLE_SEARCH_CONSOLE_AUDIT.md)) | owner | 15 min |
| 1a | Run Seobility again on `https://www.rukon.dev/de` (it was 75%) | owner | 2 min |
| 2 | Ask search engines to refresh an outdated result (below) | owner | 10 min |
| 3 | LinkedIn profile: name, headline, website link, Featured ([list](PROFESSIONAL_BRAND_OPTIMIZATION.md)) | owner | 20 min |
| 4 | Analytics: 14-month retention, link Search Console, exclude own visits | owner | 10 min |
| 5 | Decide on consent for European visitors (below) | owner | decision |
| 6 | Have a German speaker review the main German pages | owner | outside help |
| 6a | Authorise correcting "Betriebssystem" in the German text (row T-0022) | owner | one sentence |
| 7 | Allow or refuse Latin text on Bangla article share images | owner | decision |
| 8 | Earn references (below) | owner | ongoing |
| 9 | Translate the new English strings, row T-0021 | external translator | small |

## 2. Outdated search result
A search index still shows an old extract of a page with a name that the site
has since removed. The live page is clean. The name is not repeated here because this
repository is public.
1. Search for your full name plus that name, on Google and on Bing.
2. Google: <https://search.google.com/search-console/remove-outdated-content>,
   paste the result's address, and enter a word that is gone from the live page.
3. Bing: <https://www.bing.com/webmasters/tools/contentremoval>.

## 5. Consent
Analytics loads for everyone, including visitors from Germany. European rules
(GDPR, and in Germany the TDDDG) generally ask for consent before analytics
cookies. This is not legal advice. Options: keep as is; a consent banner; or
Google's consent mode with storage denied for European visitors. Each of the
last two reduces what Analytics counts, so nothing was changed without you.

## 8. References
The gap to well-known sites is links from others. Honest ways:
- Answer the open GitHub issue or forum thread that an article solves, and link
  it only where it helps (topics: AEO_GEO_OPTIMIZATION_REPORT §5).
- Add the site to the README and "Website" field of every public repository.
- Offer an article to a newsletter or community that covers its subject.
- Never buy links.

## When to look again
- Two weeks: Search Console Pages.
- One month: click rates of `/en/work`, `/en/blog`, `/en/cv`.
- Three months: German, Malay and Bangla pages (INTERNATIONAL_SEO_REPORT §3).
