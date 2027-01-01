# Troubleshooting

| Problem | Check | Fix |
| --- | --- | --- |
| Site down | Vercel > Deployments: is the newest "Ready"? | Instant Rollback |
| Change not visible | private window; was it merged to `main`? | wait two minutes; articles and lists refresh within an hour |
| Analytics shows nobody | Realtime with a private window, no ad blocker, wait 30 s | Vercel: is `NEXT_PUBLIC_GA_ID` set for Production? It takes effect on the next deployment |
| Visits counted twice | a second Analytics script was added | remove it |
| LinkedIn shows an old picture | LinkedIn's memory | Post Inspector > Inspect |
| LinkedIn shows no picture | open the page's address + `/opengraph-image` | if that fails, run `check:site` |
| Bangla preview looks wrong | known limit of the image tool | share the English address |
| "Page with redirect" in Search Console | an old address | nothing |
| "Server error (5xx)" | open the address | if it opens now, press Validate fix; otherwise Vercel > Logs |
| "Soft 404" | is the page nearly empty? | add content or remove it |
| Traffic fell suddenly | one day is noise. Search Console > Performance, compare 28 days; Manual actions; Security issues | if all pages fell, check the last deployment; if one, check its queries |
| Pull request is red | open "build" and read the first line with FAIL | the message names the page |
| "Verify production" failed in GitHub Actions | open it, read the first FAIL | the site is live but something is wrong: [RELEASE_CHECKLIST](../engineering/RELEASE_CHECKLIST.md), last part |
| `check:design` says a page differs | the pictures in `.design-diff/` | meant: name the page after `--changed`. Not meant: undo it |
