# Answer engines (AEO) and generative engines (GEO)

## 1. What current guidance says

- Google: no special file or markup is needed for AI Overviews or AI Mode. A
  page must be indexed and allowed to show a snippet. `llms.txt` is ignored by
  Google Search, neither helping nor harming.
  [Google's guide](https://developers.google.com/search/docs/appearance/ai-features)
- Google also warns against making a page per query variation; that falls under
  scaled content abuse. So no FAQ blocks or variant pages were added.

## 2. State

| Question an engine must answer | Where it finds it | State |
| --- | --- | --- |
| Who is this? | `Person` with one `@id` on every page, `ProfilePage` on the home page, same name and job title everywhere | good |
| Same person as the GitHub and LinkedIn profiles? | `sameAs`, and now `rel="me"` links | improved |
| Who wrote this article? | `author` → the same `@id`, byline, and now the author card | improved |
| Which project does it come from? | `about` → the project; links both ways | good |
| Can it be read without JavaScript? | yes, all pages are static HTML | good |
| May AI crawlers fetch it? | GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot: 200 | good |
| Direct answers | 123 question headings, each followed by a self-contained paragraph | good |
| Plain-text version | `/llms.txt`, `/llms-full.txt`, `/index.md` | exists; used by some tools, not a ranking factor |

## 3. Changed
Author card on every article and project, project-specific share cards,
breadcrumbs on two pages, canonical LinkedIn identity, site-name fallbacks.

## 4. What peers do

Nine well-known engineering sites were fetched (among them joshwcomeau.com,
kentcdodds.com, simonwillison.net, overreacted.io, martinfowler.com, jvns.ca).

| | Peers | rukon.dev |
| --- | --- | --- |
| Any JSON-LD on the home page | 2 of 9 | yes, full graph |
| Canonical tag on the home page | 5 of 9 | yes |
| Feed | 8 of 9 | yes |
| Languages | 1 | 4 |

So the site is not behind on technique. What those sites have is years of other
people linking to them. That is the real gap, and it cannot be built inside
this repository. Honest ways to earn it are in REMAINING_ACTIONS.

In a test search for "Rukon full-stack developer Cyberjaya" a different person,
Rukon Uddin, came first. Use the full name "Touhidul Islam Rukon" on every
profile.

## 5. Topic opportunity map

Basis: test searches on 2027-01-01. No volumes are given because none were
measured. "Gap" means the results held no article that answers the question.

| Priority | Topic | Search result today | Page |
| --- | --- | --- | --- |
| 1 | postgres.js hanging behind Supabase's transaction pooler | reports of the symptom, no confirmed cause or fix | `/en/blog/postgres-js-pipelining-supabase-transaction-pooler-hang` |
| 1 | Printing labels from a web app through one relay page (Web Bluetooth, BroadcastChannel) | libraries only, pattern undocumented | `/en/blog/cross-app-printing-broadcastchannel-web-locks`, `/en/blog/adding-label-printing-to-a-nextjs-app-through-a-relay-page` |
| 1 | Niimbot B1 Pro print sequence over BLE | code and protocol notes, no walkthrough | `/en/blog/niimbot-b1-pro-ble-protocol-print-sequence` |
| 2 | SwiftData store and App Groups with a share extension | forum threads, no confirmed root cause | `/en/blog/app-group-swiftdata-store-was-never-the-one-in-use` |
| 2 | Reserving screen space with the Windows AppBar API | not tested today; identified in KEYWORD_STRATEGY | `/en/blog/excluding-damaged-monitor-strip-windows-appbar-api` |
| 3 | Name searches | another Rukon ranks | `/en` |

All of these pages exist. The work is to have them found: link to the article
when answering the matching GitHub issue or forum thread, where it truly helps.

## 6. Limits
Whether an engine cites the site cannot be controlled or promised.
