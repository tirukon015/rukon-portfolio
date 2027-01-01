# Rukon.dev Master Manual

Everything needed to understand, run and update https://www.rukon.dev, with or without an AI assistant. State of 1 January 2027.

The Word version, `docs/FINAL_RUKON_WEBSITE_MASTER_MANUAL.docx`, is made from this file. Change this file first.

# 1. What happened today

## 1.1 Where we started

You ran a free checker, Seobility, twice. It gave the German homepage 75% and the English homepage 86%. External factors, which means links from other websites, scored 3%. Google had also dropped the German homepage from its results.

| Seobility, English homepage | Score before |
| --- | --- |
| Overall | 86% |
| Metadata | 100% |
| Page quality | 96% |
| Page structure | 72% |
| Links | 68% |
| Server | 100% |
| External factors | 3% |

## 1.2 What was wrong, and why

| Problem | Cause | What was done |
| --- | --- | --- |
| Google dropped the German homepage. Malay and Bangla were blocked too | One new project was waiting for translation. The site then treated the whole homepage as untranslated, showed it in English and told Google not to index it, from 21 to 24 December | One late entry no longer affects a main page. Two automatic checks now guard this |
| 62 bold tags on the homepage, 46 of them empty | The contribution calendar used the bold tag for its small labels | Replaced by neutral tags. It looks the same |
| Several links with the same text led to different pages | "Case study" and "GitHub" without a project name | The name is added for search engines and screen readers |
| The homepage was 570 KB of text | The calendar was sent twice | 320 KB |
| German text called RPOMS an "operating system" | A wrong translation, "Betriebssystem" | Corrected in 50 places |
| Old addresses still appear in Google | The site moved to addresses with a language, such as `/en/work` | Old addresses forward to the new ones. 11 refresh requests were sent to Google |
| Few links from other websites | The site is young | Your own profiles now link correctly. Independent links must be earned (section 3.6) |

## 1.3 What was left alone, on purpose

- **38 headings on the homepage.** The checker finds them many. They are real section and project titles in the right order, so removing them would make the page worse.
- **Repeated links in the menu and footer.** Every website has them, and they lead to the same page.
- **The design.** No layout, colour or animation was changed.

## 1.4 Before and after

| | Before | After |
| --- | --- | --- |
| Seobility, English homepage | 86% | 87% |
| Bold tags on the homepage | 62, of which 46 empty | 0 |
| Homepage text size | 570 KB (German) | 320 KB |
| Pages tested before each release | 235, English only | 940, all languages |
| Check of the live site after each release | by hand | automatic |
| Protection against publishing a broken version | none on GitHub | the "build" check is required |

# 2. How the website is built

## 2.1 The parts

![From your computer to the visitor](images/manual/architecture.png)

| Part | What it does | Where |
| --- | --- | --- |
| Next.js, React, TypeScript | builds the pages | the repository |
| Tailwind CSS | the design | `src/app/globals.css` |
| GitHub | stores the code and tests each change | https://github.com/tirukon015/rukon-portfolio |
| Vercel | publishes the site and delivers it worldwide | https://vercel.com/rpoms/rukon-portfolio |
| PostgreSQL | access requests, CV file, language settings. The pages do not need it | connected in Vercel |
| Google Analytics, Search Console, Bing | show who visits and how search engines see the site | sections 5.9 and 5.10 |

All text is stored in files in the repository. There is no separate editing program with a login.

## 2.2 Pages and languages

There are 948 public pages, 237 in each language. Every address begins with its language.

| Page | Address |
| --- | --- |
| Homepage | `/en`, `/de`, `/ms`, `/bn` |
| Projects | `/en/work` |
| One project, and its case study | `/en/work/rpoms`, `/en/work/rpoms/case-study` |
| Articles | `/en/blog` |
| Resume | `/en/cv` |
| Code | `/en/github` |

`https://www.rukon.dev/` itself sends the visitor to a language: the one chosen before, otherwise German for visitors from Germany and English for everyone else. You can change this rule at `/admin/language-settings`.

![The homepage in English](images/manual/site-home.png)

## 2.3 The files you will use

| File or folder | Contains |
| --- | --- |
| `src/content/projects.ts` | all projects and case studies |
| `src/content/posts/articles/` | one file for each article |
| `src/content/posts/index.ts` | the list of articles |
| `src/content/experience.ts` | jobs and roles on the homepage |
| `src/content/cv.ts` | the resume page |
| `src/content/skills.ts` | skills and technologies |
| `src/content/about.ts`, `site.ts` | the "About" text; name, title, links |
| `src/content/locales/de`, `ms`, `bn` | the translations |
| `public/images/` | pictures |
| `docs/` | documentation |

## 2.4 What search engines get, and from where

One central part of the code produces this for every page. Nobody writes it by hand.

| Item | In plain words | Made by |
| --- | --- | --- |
| Title and description | the two lines in a search result | `src/lib/i18n/page-metadata.ts` |
| Canonical | "this is the official address of the page" | the same |
| hreflang | "the same page in the other languages is here" | the same |
| Structured data | a hidden description: this is a person, an article, a project | `src/lib/seo.ts` |
| Sitemap | the list of all pages for search engines | `src/app/sitemap.ts` |
| robots.txt | what search engines may not read: only the admin area and the API | `src/app/robots.ts` |
| llms.txt | a plain-text summary for AI tools | `src/app/llms.txt/route.ts` |

## 2.5 From a change to the live site

![How a change reaches the live site](images/manual/release.png)

- **Before publishing:** GitHub runs the "build" check, about eight minutes. If it fails, GitHub refuses the merge.
- **After publishing:** "Verify production" checks the live site and tells Bing about changed pages.

# 3. SEO and GEO, explained

## 3.1 The three words

| Word | Meaning |
| --- | --- |
| SEO | being found in Google and Bing |
| AEO | being the source of a direct answer, such as Google's AI Overview |
| GEO | being described correctly by ChatGPT, Gemini, Perplexity or Copilot |

They need mostly the same work: clear, true, useful pages that can be read and that others refer to.

## 3.2 How a page gets into Google

Each step is separate. Do not confuse them.

| Step | Meaning | Who decides |
| --- | --- | --- |
| Technically indexable | nothing prevents Google from listing the page | the website |
| Submitted | Google was told the address | you, or the sitemap |
| Crawled | Google has read the page | Google |
| Indexed | Google has stored it and may show it | Google |
| Updated in results | Google shows the newest text | Google |

From published to indexed takes days to weeks. "Request indexing" is a request, not a promise.

## 3.3 What the site does for hiring

Recruiters and AI tools look for a name, a role, a place, skills, and proof. The site gives these in the same words on every page: Touhidul Islam Rukon, IT Systems & Operations Lead, Cyberjaya, Malaysia. Each skill links to the project that proves it. Each article and project ends with an author card and contact links.

## 3.4 What the site does for AI tools

- All pages can be read without running scripts.
- AI crawlers are allowed.
- One identity connects the site with your GitHub and LinkedIn profiles.
- `https://www.rukon.dev/llms.txt` lists services, technologies, projects and articles as plain text. Google ignores this file; some AI tools read it.

Nobody can guarantee that an AI tool recommends you.

## 3.5 Writing so that you are found

- One real problem for each article, with the exact error message or product name in the title.
- The answer in the first paragraph, then the story.
- Real figures only.
- A link to one related article and to the project, and one link from an older article to the new one.

## 3.6 Links from other websites

This is the weakest point and the one the website cannot repair. Google's Search Console counts 11 links from 3 sites. One list kept by someone else, developer-portfolios on GitHub, has shown your site since 1 January 2027; GitHub tells search engines not to count such links. Good ways: answer a question on GitHub or Stack Overflow fully and link your article where it helps; republish an article on dev.to with your address as the original; ask a client or the university to mention a project. Never buy links. The list with ready texts is `docs/seo-audit/BACKLINK_TRACKER.md`.

# 4. What a new page gets by itself

![One entry becomes a complete page](images/manual/newpage.png)

| You add | The site makes |
| --- | --- |
| A project in `src/content/projects.ts` | the overview page, the case study, the card on `/en/work`, share picture, sitemap entry, structured data, entry in llms.txt |
| An article in `src/content/posts/articles/` | the article page, its place in the blog and category, RSS feed, share picture, sitemap entry, structured data |
| A case study | it is the `sections` part of a project; there is no second file |
| An achievement | a line in `experience.ts`, `cv.ts` or the project's `highlights`. It has no page of its own |
| A translation | the page in that language, with its own address, sitemap entry and language links |
| A new kind of page or feature | this needs programming: files in `src/app/[locale]/(site)/` and `src/app/[locale]/private/`, and an entry in `src/app/sitemap.ts`. Metadata comes from `pageMetadata()` |

Until a new project or article is translated, the other languages show the English text with a notice, and only the English page is offered to Google. That is correct: it avoids four copies of one text.

# 5. Managing the site without AI

## 5.1 Set up your computer, once

You need Git (https://git-scm.com), Node.js 22 or newer (https://nodejs.org) and an editor such as Visual Studio Code. Then, in a terminal:

```
git clone https://github.com/tirukon015/rukon-portfolio.git
cd rukon-portfolio
npm ci
npm run dev
```

Open http://localhost:3000/en. This is a private copy on your computer. Press Ctrl+C in the terminal to stop it.

`npm run dev` may change the file `AGENTS.md`. Undo that before you save your work:

```
git checkout -- AGENTS.md
```

## 5.2 Start every change like this

```
git switch main
git pull
git switch -c content/my-change
```

The last line makes a branch: a separate copy where nothing can harm the live site. Choose a short name.

## 5.3 A: Add or update a project

**Update a project.** Open `src/content/projects.ts`, search for the project's name, change the text, and set `updated` to today's date. Keep `slug`: it is the address.

**Add a project.**

1. Copy a complete similar entry, for example the one with `slug: "rukon-link"`, from its opening `{` to its closing `},`, and paste it after another entry.
2. Fill in the fields:

| Field | What to write |
| --- | --- |
| `slug` | the address: small letters and hyphens. Never change it later |
| `name`, `fullName`, `tagline` | short name, long name, one sentence |
| `seoTitle` | name and what it is, about 50 characters |
| `seoDescription` | one or two sentences, up to 160 characters |
| `published`, `updated` | today, as `2027-01-31` |
| `summary` | one paragraph: what it is, for whom, what it solves |
| `category`, `categorySlug`, `categories` | copy from a similar project |
| `hrOverview` | the short version for recruiters: value, role, context, highlights, technologies |
| `role`, `period`, `affiliation`, `kind` | your part, when, for whom; `professional`, `university-project` or `personal-project` |
| `tier` | `secondary`. The others change the homepage |
| `confidential` | `true` if a client or employer must not be named. Ask for help with the first one |
| `tech`, `highlights`, `workflow` | short lists |
| `sections` | the case study: a heading and paragraphs for each part |

3. Put pictures in `public/images/<slug>/`, as WebP or PNG, under about 300 KB. Describe each one in `alt`. Use pictures of the real application, without customer data.
4. To show the project as proof of a skill, add its `slug` to `evidence` in `src/content/skills.ts`.
5. Look at http://localhost:3000/en/work and at the new page. Continue with section 5.7.

![The project list](images/manual/site-work.png)

## 5.4 B: Publish an article

1. In `src/content/posts/articles/`, copy a similar file, for example `csv-formula-injection-in-exports.ts`. Name the copy like the new address, for example `my-new-article.ts`.
2. Change `slug` to the same name, then `title` (up to 60 characters), `description` (up to 160), `date`, `category`, `tags`, `relatedProjects` and `relatedPosts`.
3. Write the `sections`. A text in quotation marks is a paragraph. A link is written `[text](/blog/other-article)`, without the language. Code goes between backticks.
4. In `src/content/posts/index.ts`, add one line to the imports, and the same name to the list of posts below them:

```
import { post as myNewArticle } from "./articles/my-new-article";
```

5. Add a link to it from an older article, and run:

```
npm run audit:articles
```

A date in the future is allowed. The article then appears by itself on that day, within an hour.

## 5.5 C: Update pages, experience and skills

| To change | File |
| --- | --- |
| "About" text | `src/content/about.ts` |
| Job title, place, LinkedIn address | `src/content/site.ts` |
| Roles and duties on the homepage | `src/content/experience.ts` |
| Resume page | `src/content/cv.ts` |
| Education | `src/content/education.ts` and `cv.ts` |
| Skills and technologies | `src/content/skills.ts` |
| Buttons, menu, form texts | `src/content/locales/en/ui.ts` |
| The downloadable CV file | sign in at https://www.rukon.dev/admin/access-requests, then "Replace PDF" (or "Upload PDF") |

Change only the text between quotation marks. Keep commas, brackets and `{words in braces}`. Update the experience in both `experience.ts` and `cv.ts`, so that the two agree.

## 5.6 D: Translations and languages

**You changed an English text that is already translated.** The other languages would now say something old. Add the changed part to the list in `src/content/locales/stale.ts`, as small as possible. Readers then see the English text there until it is translated:

```
{ path: "experience.0.bullets.3", row: "T-0023" },
```

`row` is the number of a new line in `docs/translation/TRANSLATION_HANDOVER.md`, which tells the translator what to do. Listing a whole project, `projects.rpoms`, takes that project out of search in three languages until it is translated. Avoid it for a small change.

**Translate something.** Each language has its own folder: `src/content/locales/de/`, `ms/`, `bn/`, with `ui.ts`, `sections.ts`, `projects/` and `posts/`. Keep addresses, links, numbers and words in braces. Remove the finished line from `stale.ts`, then run:

```
npm run check:translations
```

**Add a fifth language.** This is a project of its own: about 237 pages to translate, and programming in `src/lib/i18n/locales.ts`, `src/content/locales/index.ts` and `src/lib/i18n/config.ts`. Do not publish it half finished. Instructions for translators: `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md`.

**Switch a language off or on.** https://www.rukon.dev/admin/language-settings, no programming needed. Switching one off removes its 237 pages from search.

## 5.7 E: Check, save and publish with GitHub

**1. Check on your computer.**

```
npm run typecheck
npm run lint
npm test
npm run check:translations
npm run audit:articles
npm run build
npx next start -p 3100
```

Leave that window open. In a second terminal, in the same folder:

```
npm run check:site
npm run check:design -- --changed /en/work,/en/work/my-project
```

`check:design` photographs pages in your version and on the live site and compares them. After `--changed`, name the pages you meant to change. Every other page must say "same".

**2. Save and upload.**

```
git status
git add src public docs
git commit -m "content: add my project"
git push -u origin HEAD
```

Read the list from `git status` first. It should contain only files you changed.

**3. Publish.**

1. Open https://github.com/tirukon015/rukon-portfolio and press "Compare & pull request", then "Create pull request".
2. Vercel adds a link to a preview. Open it on your phone.
3. Wait for the green tick at "build", about eight minutes.
4. Press "Merge pull request", then "Confirm merge". The site is live in one to two minutes.
5. Under "Actions", "Verify production" should turn green.

![A finished pull request on GitHub](images/manual/github-pr.png)

![The automatic check of the live site](images/manual/github-actions.png)

**Small text corrections without a terminal.** On GitHub, open the file, press the pencil, change the text, and choose "Create a new branch for this commit and start a pull request". Then continue at step 2.

**Undo a published change safely.** On GitHub, open the merged pull request, press "Revert", and merge the pull request that this creates. Or in the terminal:

```
git switch main
git pull
git log --oneline -5
git switch -c fix/undo-last-change
git revert -m 1 <number of the merge commit>
git push -u origin HEAD
```

Replace the part in brackets with the short number shown by `git log`. A revert keeps the history. Never use `git push --force` or `git reset --hard` on `main`.

## 5.8 F: Vercel

Open https://vercel.com/rpoms/rukon-portfolio.

| You want to | Do this |
| --- | --- |
| See whether the newest version is live | Deployments: the newest "Production" entry says "Ready" |
| Find out why it failed | open the red entry, "Build Logs", and read the first red line |
| See errors of the running site | Logs |
| Go back immediately | Deployments > the last good Production entry > ⋯ > "Instant Rollback" |
| Publish again after a rollback | choose "Undo Rollback". Until then, new merges are not published |
| Change a secret setting | Settings > Environment Variables. It takes effect with the next deployment. Names and meanings: `docs/DEPLOYMENT.md` |

A failed deployment does not harm the site: the previous version stays online.

## 5.9 G: Google Search Console

Open https://search.google.com/search-console?resource_id=sc-domain:rukon.dev. The figures are two to three days old.

| Question | Where |
| --- | --- |
| What did people search? | Performance. Switch on clicks, impressions, CTR and position |
| Which pages are listed? | Indexing > Pages |
| Was the sitemap read? | Indexing > Sitemaps: "Success", 948 pages (940 until Google reads it again) |
| Is one page listed? | paste its full address in the bar at the top |
| Ask Google to read a new page | the same, then "Request indexing". Once |
| Who links to me? | Links > Top linking sites |
| Is there a penalty? | Security & Manual Actions: both should say that there are no issues |

These reasons for "not indexed" are normal: "Page with redirect" (old addresses), "Excluded by noindex" for `/en/access`, "Alternate page with proper canonical tag". "Discovered" and "Crawled, currently not indexed" are Google's waiting list, and should shrink over months.

## 5.10 H: Google Analytics and Bing

Analytics: https://analytics.google.com. Choose the property for rukon.dev.

| Question | Where |
| --- | --- |
| Does it work now? | Reports > Realtime, with the site open in a private window |
| Where do visitors come from? | Reports > Acquisition > Traffic acquisition |
| What do they read? | Reports > Engagement > Pages and screens |

Ignore visits with zero seconds from data-centre cities; they are machines. Below about 30 visits, draw no conclusion.

Bing: https://www.bing.com/webmasters. "Sitemaps" should say "Success". Changed pages are reported to Bing after each release. Microsoft Copilot uses Bing, so it matters for AI answers too.

## 5.11 I: Speed

Open https://pagespeed.web.dev, enter `https://www.rukon.dev/en`, and choose "Mobile". Run it three times and take the middle result; single runs differ by 5 to 10 points.

| Value | Meaning | Good |
| --- | --- | --- |
| LCP | when the main content is visible | 2.5 s or less |
| INP | reaction to a tap | 200 ms or less |
| CLS | things jumping about | 0.1 or less |

On your computer, with the site running on port 3100:

```
npm run check:performance
```

It fails when a page has grown beyond the limits in `performance-budget.json`. The usual cause is a large picture.

## 5.12 A simple routine

| When | What |
| --- | --- |
| Every week, 10 minutes | one look at Search Console and Analytics; link the newest article from an older one |
| Every month, 45 minutes | improve the title of one page with many impressions and few clicks; ask ChatGPT and Gemini who you are, and note the answers; read the site on your phone |
| Every three months | update the figures of the main projects; compare the languages in Search Console |

# 6. Permanent safety rules

These rules also bind AI assistants: they stand in `CLAUDE.md` and `docs/engineering/PRODUCTION_GUARDRAILS.md`, which an assistant reads before it works.

| Area | Rule |
| --- | --- |
| Design | The live site is the approved design. An update of the content is never permission to redesign |
| Functionality | Menu, language switcher, forms, filters and theme switch must work as before |
| Content | Only true statements. No invented figures, clients or reviews. Employers and partners stay confidential |
| Addresses | Never change or delete an address. If it is unavoidable, add a redirect in `next.config.ts` |
| SEO | Titles, canonical and structured data come from the central code only |
| GEO | The same name, title and place everywhere; text that can be read without scripts |
| Indexing | No `noindex` on public pages |
| Languages | List late translations in `stale.ts` by their smallest part. Never list a main page |
| Speed | Pictures under about 300 KB. No chat widgets or trackers without a reason |
| Accessibility | Every picture has a description; everything works with the keyboard |
| Testing | A failing check is repaired, not switched off |
| Deployment | Own branch, pull request, green check, merge. Nothing else |
| Rollback | Instant Rollback first, search for the cause afterwards. Never delete history |
| Secrets | Passwords and keys only in Vercel, never in files |

**Giving work to an AI assistant.** This text is enough:

> Add this to my portfolio: [your notes]. Follow CLAUDE.md. Change only what this needs, do not change the design, and show me which pages change before you merge.

# 7. Troubleshooting

| Problem | Check | What to do |
| --- | --- | --- |
| A page is not in Google | Search Console, paste the address | "Not on Google" for a new page is normal for weeks. Request indexing once, and link to it from two pages |
| "Excluded by noindex" | is the page `/en/access`, or a page waiting for translation? | then it is right. Otherwise open `src/content/locales/stale.ts`; after an old reading by Google, request indexing |
| Sitemap error | open https://www.rukon.dev/sitemap.xml | if it opens, wait a day. If not, see "The site is down" |
| "Duplicate, Google chose a different canonical" | inspect the address | usually two pages say nearly the same. Make them different |
| The wrong language appears | a choice is stored in the browser | choose the language in the menu. For countries: `/admin/language-settings` |
| A page appears in English under `/de` | `stale.ts`, or not translated yet | translate it, then remove the line |
| LinkedIn shows an old preview | LinkedIn remembers it | https://www.linkedin.com/post-inspector/, paste the address, press Inspect |
| The site is slow | three runs, section 5.11; what was added last? | reduce pictures; remove new widgets |
| The site is down | Vercel > Deployments | Instant Rollback |
| A deployment failed | its "Build Logs", first red line | repair it on a branch. The old version is still online |
| "build" is red on GitHub | Details, then the first line with "FAIL" | it names the page and the cause |
| "Merge" is greyed out | "build" is running or red | wait, or repair. Do not override |
| `git push` is refused | somebody changed the branch | `git pull --rebase`, then push again. Never `--force` |
| A merge conflict | GitHub names the file | "Resolve conflicts": keep the right lines, remove the lines with `<<<<`, `====` and `>>>>` |
| "Verify production" is red | its first "FAIL" | if visitors are affected, Instant Rollback; then repair |
| The SEO score fell | what does the tool say exactly? | run `npm run check:site -- --base https://www.rukon.dev`. If it says OK, the tool changed or sees old data. Do not change good text for a score |
| Traffic fell | compare 28 days with the 28 before | one day means nothing. All pages down: look at the last release. One page: look at its searches |
| An AI tool says wrong things about you | which source does it name? | correct that source, often an old profile. Use your full name everywhere. Changes take months |
| Analytics shows nobody | Realtime in a private window without ad blocker | Vercel: is `NEXT_PUBLIC_GA_ID` set for Production? |

# 8. State on 1 January 2027

## 8.1 Production

| | |
| --- | --- |
| Address | https://www.rukon.dev |
| Repository | https://github.com/tirukon015/rukon-portfolio |
| Release | `9bf30b8`, https://github.com/tirukon015/rukon-portfolio/commit/9bf30b83eebb05dfe519cf57780c7518d0ca0cb0 |
| Pull request | https://github.com/tirukon015/rukon-portfolio/pull/41 (the release before it: /pull/39) |
| Vercel deployment | https://rukon-portfolio-66uffajl9-rpoms.vercel.app |
| Version before, for a rollback | `f36eb02` |

This is the second release of 1 January. The measurements in 8.2 belong to the one before it; the newer ones are in `docs/FINAL_MASTER_REPORT.md`, section 21. The documents, including this manual, were published in a later release without changes to the site.

## 8.2 Measurements

| Seobility, `/en` | 1 January, before | 1 January, after |
| --- | --- | --- |
| Overall | 86% | **87%** |
| Metadata | 100% | 100% |
| Page quality | 96% | 100% |
| Page structure | 72% | 72% |
| Links | 68% | 68% |
| Server | 100% | 100% |
| External factors | 3% | 3% |

What still costs points: 38 headings (real titles, kept), link texts that occur more than once (menu and footer, kept), and links from other websites.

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

Middle value of the runs, range in brackets, 1 January 2027. SEO, accessibility and best practices: 100 on every page. Once, Lighthouse could not download robots.txt and gave 92 for SEO; the file answers normally. One run of `/en/work` failed in the tool. Google Analytics causes a large part of the blocking time. The Bangla page needs an additional font and is the slowest.

Real-visitor values (Core Web Vitals) are not available: Google needs more visitors first.

## 8.3 Google, Bing and AI

| | Result | State |
| --- | --- | --- |
| Technically indexable | 948 of 948 pages | done, tested |
| Submitted to Google | sitemap with 948 pages; 9 main pages and 2 new articles by request | done; both new articles are indexed in English (1 January) |
| Crawled and indexed by Google | 767 addresses indexed, 459 not, on 28 December. Old addresses are included in both | waiting for Google. All four homepages are indexed (1 January) |
| Updated in Google's results | 11 refresh requests sent | pending with Google |
| Bing | sitemap read, 940 pages; `/en` and `/de` indexed | done; the rest waits for Bing |
| AI tools | identity, plain-text summary and open access are in place. In a test on 1 January, one AI search tool found neither your name nor one of your articles. This is the starting point to compare with | no result can be promised |

## 8.4 Protection against damage

| Protection | State |
| --- | --- |
| "build" on GitHub, all 948 pages | passed for this release |
| `main` accepts only changes with a green "build"; no force-push, no deletion | active |
| "Verify production" on the live site | all three checks passed when repeated by hand, after one faulty new rule was corrected: 942 pages, 314 of 314 functions, one page view for each page |
| Design comparison with the live site, 9 pages, phone and computer | differences only where the new articles are listed |
| Rules for AI assistants in `CLAUDE.md` | active |
| Instant Rollback in Vercel | available; not needed, so not tried today |

The first "build" of this release failed, and GitHub did not publish it. It showed that the check had been testing only the English pages. Now it tests all four languages.

## 8.5 What remains, and who can do it

| Task | Who |
| --- | --- |
| Index the waiting pages, replace old results | Google and Bing, weeks |
| Links from other websites | you, with the prepared texts |
| LinkedIn headline and Featured section: `docs/seo-audit/PROFESSIONAL_BRAND_OPTIMIZATION.md` | you |
| Decide whether European visitors are asked before Analytics loads | you |
| Review of the translations by native speakers | a translator |
