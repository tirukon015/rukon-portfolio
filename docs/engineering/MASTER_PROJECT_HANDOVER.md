# Handover

For a person or an AI agent who has never seen this project. Read this, then
[PRODUCTION_GUARDRAILS](PRODUCTION_GUARDRAILS.md).

## What it is
The portfolio of Touhidul Islam Rukon: projects, case studies, articles and CV
in four languages. Next.js App Router, React, TypeScript, Tailwind CSS. All
content is typed TypeScript in the repository; there is no CMS.

| | |
| --- | --- |
| Live | https://www.rukon.dev |
| Code | https://github.com/tirukon015/rukon-portfolio, public, branch `main` |
| Hosting | Vercel, project `rukon-portfolio`; `main` is published automatically |
| Database | PostgreSQL, for access requests, sessions, CV file and language settings. Pages do not need it |
| Search | Google Search Console `rukon.dev`, Bing Webmaster Tools, IndexNow |
| Visits | Google Analytics 4 |

## Where things are
| To change | File |
| --- | --- |
| Projects | `src/content/projects.ts` |
| Articles | `src/content/posts/articles/`, listed in `src/content/posts/index.ts` |
| Experience, skills, CV, about | `src/content/experience.ts`, `skills.ts`, `cv.ts`, `about.ts` |
| Name, title, links | `src/content/site.ts` |
| Interface text | `src/content/locales/en/ui.ts` |
| Translations | `src/content/locales/de`, `ms`, `bn` |
| Out-of-date translations | `src/content/locales/stale.ts` |
| Titles, canonical, hreflang, robots | `src/lib/i18n/page-metadata.ts` |
| Structured data | `src/lib/seo.ts` |
| Sitemap, robots, AI text files | `src/app/sitemap.ts`, `robots.ts`, `llms.txt/`, `llms-full.txt/`, `index.md/` |
| Redirects | `next.config.ts` |
| Checks | `scripts/`, `.github/workflows/` |

## A new page is complete by itself
A project or article added to its file gets, without further work: title,
description fitted to the search result, canonical, language links, sitemap
entry with date, share image, structured data naming the author, breadcrumbs, a
place in the lists, the RSS feed (articles) and the AI text files. IndexNow is
told after the deployment.

Left to the author: a real title and description, pictures with alternative
text, two links to related pages, and one link from an older page.

## Working order
inspect → list the affected pages → what could break → own branch → implement →
unit tests → lint and types → `check:site` → `check:browser` →
`check:performance` → language pages → compare with the baseline and
`check:design` → read the diff → resolve → merge on green → deployment →
**Verify production** → docs.

## Documents
| Question | Document |
| --- | --- |
| Owner's manual, for daily use without AI | [FINAL_RUKON_WEBSITE_MASTER_MANUAL](../FINAL_RUKON_WEBSITE_MASTER_MANUAL.md) |
| State on 2027-01-01 and how it was reached | [FINAL_MASTER_REPORT](../FINAL_MASTER_REPORT.md) |
| How a change is made and released | [CHANGE_MANAGEMENT](CHANGE_MANAGEMENT.md), [RELEASE_CHECKLIST](RELEASE_CHECKLIST.md) |
| What is checked | [REGRESSION_PREVENTION](REGRESSION_PREVENTION.md), [PRODUCTION_BASELINE](PRODUCTION_BASELINE.md) |
| Code structure, components, design | `../ARCHITECTURE.md`, `../COMPONENT_MAP.md`, `../DESIGN_SYSTEM.md` |
| Environment variables, database | `../DEPLOYMENT.md`, `../DATABASE.md` |
| Translation | `../translation/README.md` |
| Links from other sites | [BACKLINK_TRACKER](../seo-audit/BACKLINK_TRACKER.md) |

## Things that surprise people
- Next.js 16 differs from older versions: read `node_modules/next/dist/docs/`.
- Public pages never read a cookie. Signed-in visitors get the same page from
  `src/app/[locale]/private/`. A new page needs a file in both trees.
- `next dev` rewrites `AGENTS.md`. Undo that before committing.
- Employers and partners are confidential; `npm test` and `check:site` stop a
  release that names one.
- On Windows, never request `/EN/...` from a local build: it damages the stored
  copy of `/en/...`.
