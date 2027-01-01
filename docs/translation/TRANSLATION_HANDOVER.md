# Translation handover

Central record of what needs translating. How to use it and what the statuses
mean: [README.md](README.md). Updated incrementally; do not regenerate it.

| | |
| --- | --- |
| Baseline | 2026-12-14, the release that added languages |
| Languages live | English, German, Malay, Bangla |
| Open translation items | 0 (§2) |
| Where to start | [ANTIGRAVITY_INSTRUCTIONS.md](ANTIGRAVITY_INSTRUCTIONS.md) |

## 1. Current state

**English is published. German, Malay and Bangla are translated and enabled,
with all 18 projects and 186 articles current (2027-01-01).** The owner
authorised the updates of 2026-12-24 and 2027-01-01 (T-0021, T-0023).

| | |
| --- | --- |
| Supported languages | `en`, `de`, `ms`, `bn`, at `/en/…`, `/de/…`, `/ms/…`, `/bn/…` |
| Default language | English; every language falls back to it, text by text |
| i18n architecture | `docs/ARCHITECTURE.md` §3a |
| Translation files | `src/content/locales/{de,ms,bn}/`, complete for the current English content |
| Protected non-English files | Those three directories. Claude Code edits their text only when the owner authorises a translation task |
| Content management | No CMS. Typed TypeScript modules in `src/content/`; some interface text sits in components (§3) |

Not translations, despite appearances: the languages listed in
`src/content/cv.ts` (a CV fact) and the blog post
`rtl-arabic-dashboard-in-nextjs-with-typed-i18n` (about another project).

## 2. Translation tasks

New content and changes to existing content both go here, told apart by `Type`.
Newest last. Rows written while no second language exists use `none yet`.

| ID | Date | Page | Content ID | Type | English change | Source | Languages | Priority | Status | Agent / evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T-0001 | 2026-12-14 | all | launch set (§5.1) | New | First translation into German | §3 | `de` | High | COMPLETED | Claude (Anthropic), authorised by the owner on 2026-12-15; all 16 projects and 183 articles; `check:translations` OK. Not yet reviewed by a native speaker |
| T-0002 | 2026-12-14 | all | launch set (§5.1) | New | First translation into Malay | §3 | `ms` | Medium | COMPLETED | Claude (Anthropic), authorised by the owner on 2026-12-15; all 16 projects and 183 articles; `check:translations` OK. Not yet reviewed by a native speaker |
| T-0003 | 2026-12-14 | all | launch set (§5.1) | New | First translation into Bangla | §3 | `bn` | Medium | COMPLETED | Claude (Anthropic), authorised by the owner on 2026-12-15; all 16 projects and 183 articles; `check:translations` OK. Not yet reviewed by a native speaker |

| T-0004 | 2026-12-20 | `/work/itms` | `project:itms` | Changed | ITMS case study rewritten for the owner's new modules and integrations (B2B operations, RPOMS delivery orders, Inspection Hub); lists changed length; now a featured project | `src/content/projects.ts`, entry `itms` | `de`, `ms`, `bn` | Medium | PENDING | Listed in `src/content/locales/stale.ts`, so the page is an English fallback until translated; remove that line when done |
| T-0005 | 2026-12-20 | `/`, `/cv` | `experience` | Changed | First experience entry, fourth bullet (ITMS) rewritten | `src/content/experience.ts`, `experience[0].bullets[3]` | `de`, `ms`, `bn` | Medium | PENDING | Listed in `src/content/locales/stale.ts`, so that bullet shows in English; remove that line when done |
| T-0006 | 2026-12-20 | `/work/laptop-qc-tool` | `project:laptop-qc-tool` | Changed | Laptop Tool case study updated for the Inspection Hub in production and releases 2.3.0 to 2.10.0; new SEO title and description, new section, status and highlight. Extended 2026-12-24: releases up to 2.18.2, new section "Final Testing before delivery", summary, highlight, home points, note and two status items | `src/content/projects.ts`, entry `bbtech-laptop-tool` | `de`, `ms`, `bn` | Medium | PENDING | Listed in `src/content/locales/stale.ts`, so the page is an English fallback until translated; remove that line when done |
| T-0007 | 2026-12-21 | `/`, `/github` | `ui` | New | Interface text for the new homepage groups and the GitHub directory, kept outside the dictionaries | `src/content/locales/en/ui-pending.ts` | `de`, `ms`, `bn` | Medium | PENDING | Shown in English in every language. Move the keys into `en/ui.ts` and the three dictionaries together, then delete the file |
| T-0008 | 2026-12-21 | `/` | `home` | Changed | Homepage work section restructured: short forms (`home.line`, `home.points`) for RPOMS, ITMS, Print Engine, Inspection Hub, Laptop Lifecycle Platform, E-Waste Circularity Platform and ResearchForge | `src/content/projects.ts`, field `home` of those entries | `de`, `ms`, `bn` | High | NOT REQUIRED | The original homepage Work section is back (2026-12-21) and no longer shows the short forms; `/` removed from `STALE_PAGES`. The `home` field stays in the content, unused, and needs no translation now |
| T-0009 | 2026-12-21 | `/work/e-waste-circularity-platform` | `project:e-waste-circularity-platform` | Changed | ERTH case study: design, build, rebuild and optimization; new title, role, period and a status item; "National" dropped from the public name | `src/content/projects.ts`, entry `erth`; public name in `src/lib/confidentiality/projector.ts` | `de`, `ms`, `bn` | Medium | PENDING | Listed in `stale.ts` |
| T-0010 | 2026-12-21 | `/work/inspection-hub` | `project:inspection-hub` | New | New case study: Inspection Hub. Extended 2026-12-24: release 2.18.2, new section "From 2.11.0 to 2.18.2", 385 tests, new status item | `src/content/projects.ts`, entry `inspection-hub` | `de`, `ms`, `bn` | Medium | PENDING | No translation exists, so the page is an English fallback |
| T-0011 | 2026-12-21 | `/work/laptop-lifecycle-platform` | `project:laptop-lifecycle-platform` | Changed | Public slug and name changed from `laptop-qc-tool` / "Laptop QC & SMBIOS Tool" to `laptop-lifecycle-platform` / "Laptop Lifecycle Platform" | `src/lib/confidentiality/registry.ts`, `projector.ts` | `de`, `ms`, `bn` | Medium | PENDING | Together with T-0006: rename the translation files' key `laptop-qc-tool` to `laptop-lifecycle-platform`, and update the link in `post:hardware-identity-vs-generated-stock-prefixes-refurbishment` sections[2].body[0] (listed in `stale.ts`) |
| T-0012 | 2026-12-21 | `/` | `site.statement` | Changed | Hero introduction shortened to two sentences so both hero buttons sit above the fold (also the homepage meta description and llms.txt line) | `src/content/site.ts` | `de`, `ms`, `bn` | Medium | PENDING | Listed in `stale.ts`; English is shown until re-translated |
| T-0013 | 2026-12-21 | `/`, `/work/rpoms-print-engine` | `ui:work.relatedSystems`, `project:rpoms-print-engine` previewFigure | New | "Related systems" label (ui-pending) and the Print Engine preview screenshot's alt text and caption | `src/content/locales/en/ui-pending.ts`, `src/content/projects.ts` | `de`, `ms`, `bn` | Low | NOT REQUIRED | The "Related systems" label and the Print Engine preview screenshot were removed when the original homepage was restored (2026-12-21); nothing to translate |
| T-0014 | 2026-12-21 | `/work/driver-inspection-tool` | `project:driver-inspection-tool` image | Removed | The project's logo image was removed (its artwork shows a company name); the translated alt text has no English source any more | `src/content/projects.ts` | `de`, `ms`, `bn` | Low | NOT REQUIRED | The original logo was restored (2026-12-21), so the translated alt text matches the English again; line removed from `stale.ts` |
| T-0015 | 2026-12-21 | `/`, `/work/itms` | `ui:work.personalProjects`, `project:itms` tagline, summary, highlights[0] | New / Changed | "Personal & hobby projects" heading (ui-pending); ITMS tagline and summary rewritten around its connections | `src/content/locales/en/ui-pending.ts`, `src/content/projects.ts` entry `itms` | `de`, `ms`, `bn` | Medium | PENDING | The heading shows in English in every language; ITMS is already an English fallback under T-0004, so translate its new text together with that row |
| T-0016 | 2026-12-21 | `/`, `/work/rpoms`, `/cv`, `/about` | `project:rpoms`, `about`, `experience`, `cv` | Changed | RPOMS test figures updated to the 15 December 2026 CI run (3,692 tests, 287 files) and the 15 December release added to the test-milestone paragraph | `src/content/projects.ts` entry `rpoms`; `about.ts`, `experience.ts`, `cv.ts` | `de`, `ms`, `bn` | Medium | PENDING | Paths listed in `stale.ts` show in English until translated |
| T-0017 | 2026-12-21 | `/blog/a-production-build-that-checks-the-schema-instead-of-migrating-it` | `post:a-production-build-that-checks-the-schema-instead-of-migrating-it` | New | New article on the RPOMS release of 15 December 2026 (read-only schema gate) | `src/content/posts/articles/a-production-build-that-checks-the-schema-instead-of-migrating-it.ts` | `de`, `ms`, `bn` | Medium | PENDING | No translation exists, so the article is an English fallback in those languages |
| T-0018 | 2026-12-21 | `/work/laptop-lifecycle-platform`, `/work/e-waste-circularity-platform`, every page that names them | public project names | Changed | Public titles now "BBTech Laptop Tool" and "ERTH E-Waste Recycling Platform" (were Laptop Lifecycle Platform and E-Waste Circularity Platform); proper names, not translated | `src/lib/confidentiality/projector.ts`, `src/content/projects.ts` seoTitle | `de`, `ms`, `bn` | Low | PENDING | Both case studies are already English fallbacks (T-0006, T-0009). Translated text elsewhere that still says the old names should use the new ones |
| T-0019 | 2026-12-24 | `/work/infrastructure-operations-center`, footer | `project:infrastructure-operations-center` | New | New case study: Infrastructure Operations Center; added to the footer's project list | `src/content/projects.ts`, entry `infrastructure-operations-center`; `src/content/site.ts` | `de`, `ms`, `bn` | Medium | PENDING | No translation exists, so the page is an English fallback |
| T-0020 | 2026-12-24 | all changed pages | rows T-0004 to T-0007, T-0009 to T-0012, T-0015 to T-0019 | Changed / New | Translation update for every English change recorded in those rows, including the new case studies (Inspection Hub, Infrastructure Operations Center), the Laptop Tool and Hub releases up to 2.18.2 and the new RPOMS article | `src/content/locales/{de,ms,bn}/`; `src/content/locales/stale.ts` emptied; interface text from `ui-pending.ts` moved into `ui.ts` | `de`, `ms`, `bn` | Medium | COMPLETED | Claude (Anthropic), authorised by the owner on 2026-12-24 for this release; all 18 projects and 184 articles in each language; `check:translations` OK, `check:site` 937 pages OK. Closes the rows listed. Not yet reviewed by a native speaker |
| T-0021 | 2027-01-01 | `/work`, `/blog`, `/cv`, every article and project | `ui:seo.workTitle`, `ui:seo.blogTitle`, `ui:seo.cvTitle`, `ui:share.on`, `ui:share.more` | Changed / New | English page titles now name the page ("Software Projects & Case Studies", "Software Engineering Blog", "Resume & CV"); new screen-reader text "Share on" and "More ways to share" for the share links, in English on every page until translated | `src/content/locales/en/ui.ts`, `src/content/locales/en/ui-pending.ts` | `de`, `ms`, `bn` | Low | COMPLETED | Claude (Anthropic), authorised by the owner on 2027-01-01 naming this row; `check:translations` OK, each text read against the English. Not yet reviewed by a native speaker. Texts moved into `ui.ts`; `ui-pending.ts` deleted |
| T-0022 | 2027-01-01 | `/de` and 51 more German content files | `site:statement`, `site:now`, `ui:seo.blogDescription`, `ui:seo.blogPageDescription`, German projects and articles | Translation error | "Betriebssystem" (an operating system such as Windows) is used for "operations system", 65 times in 52 files, mostly to describe RPOMS. A few uses are right (browser and device statistics, signing in to a PC). Suggested: "Betriebs- und Produktionssystem" or "System für den Betriebsablauf" | `src/content/locales/de/`; find with `grep -rn Betriebssystem` | `de` | High | COMPLETED | Corrected 2027-01-01 by Claude Code; the owner named this term for correction. "Betriebsmanagementsystem" in 50 places, 42 files; the 15 uses that mean Windows or macOS are unchanged. `check:site` rejects the old word in German titles and descriptions. A German speaker may still prefer another word |
| T-0023 | 2027-01-01 | `/blog/monitoring-status-engine-no-data-is-not-healthy`, `/blog/one-untranslated-entry-made-three-homepages-noindex` | both posts, whole text | New | Two new articles | `src/content/posts/articles/`, files of the same names | `de`, `ms`, `bn` | Medium | COMPLETED | Claude (Anthropic), authorised by the owner on 2027-01-01 naming this row; `check:translations` OK, numbers, links and technical terms compared with the English text by text. Not yet reviewed by a native speaker |

The English changed on 2026-12-14 (home title, page number in the blog heading,
interface text moved into one dictionary) is covered by these rows.

A translation the English has moved past is listed in
`src/content/locales/stale.ts` with its row here. Listed paths are left out
when a language is read: a whole project or article becomes an English
fallback (noindex, canonical to English), a single text shows in English. The
translated files are not changed. Whoever re-translates an item removes its
line from `stale.ts` in the same change.



## 3. English content inventory

Where all visitor-facing English lives, with the content IDs used in §2. When a
language is first added, this inventory is the scope; §2 covers only changes
after that.

### Content modules (`src/content/`)

| Content ID | Appears on | Source |
| --- | --- | --- |
| `site:<field>` | Hero, homepage SEO title and description, share data | `site.ts`, `site` |
| `nav:<label>` | Header, footer | `site.ts`, `nav` |
| `footer:<field>` | Footer | `site.ts`, `footer` |
| `about` | `/#about` | `about.ts` |
| `skills:<name>` | `/#capabilities` | `skills.ts`, `capabilities` and `stack` |
| `experience:<entry>` | Homepage | `experience.ts` (confidentiality: §5.3) |
| `education` | Markdown text views only (`ai-text`) | `education.ts` |
| `cv:<field>` | `/cv` | `cv.ts` |
| `project:<public slug>` | `/`, `/work`, `/work/<slug>`, `/work/<slug>/case-study` | `projects.ts`, 18 public projects (confidentiality: §5.3) |
| `experiments` | `/work` | `projects.ts`, `experiments` |
| `project-categories` | `/work` filter | `project-categories.ts` |
| `post:<slug>` | `/blog/<slug>`, listings, RSS | `posts/articles/<slug>.ts`, 183 articles |
| `blog-category:<slug>` | `/blog`, `/blog/category/<slug>` | `categories.ts` |

### Interface text

All of it is in `src/content/locales/en/ui.ts`, one group per area: `nav`,
`theme`, `language`, `footer`, `hero`, `featuredWork`, `github`, `githubPage`,
`capabilities`, `experience`, `about`, `writing`, `contact`, `work`,
`projectOverview`, `projectCaseStudy`, `blog`, `cv`, `access`, `errors`, `seo`.
Content IDs: `ui:<group>`.

These stay English for now, in every language: emails and their confirmation
pages, the detail of API error messages (forms show a translated general
message), `/llms.txt`, `/llms-full.txt`, `/index.md`, the RSS feed, and the
"Ask your AI" prompt.

`NOT REQUIRED`: the admin dashboard (`src/components/admin/`, owner only),
`docs/`, `content-planning/`, code comments, and `faq.ts` and `process.ts` in
`src/content/`, which no page renders.

## 4. Languages

| Code | Language | Status | Files |
| --- | --- | --- | --- |
| `en` | English | Source, published | `src/content/` and `src/content/locales/en/ui.ts` |
| `de` | German | Translated and enabled (2026-12-15). Visitors from Germany get it | `src/content/locales/de/` |
| `ms` | Malay | Translated and enabled (2026-12-15). No country is routed to it until the owner says so | `src/content/locales/ms/` |
| `bn` | Bangla | Translated and enabled (2026-12-15). No country is routed to it until the owner says so | `src/content/locales/bn/` |

Add a row only when the owner approves a language.

## 5. Technical instructions for external agents

### 5.1 What a language needs before it can be enabled
The launch set. `npm run check:translations` lists what is still missing:
- the interface dictionary, `ui`, complete
- `site`, `footer`, `about`, `capabilities`, `stack`, `experience`, `cv`,
  `projectCategories`, `blogCategories`, `experiments`
- five projects: `rpoms`, `rpoms-print-engine`, `rpoms-ai`, `researchforge`,
  `e-waste-circularity-platform`

After that, the other 11 projects and the 183 articles in any order. Until a
page is translated it shows the English text with a notice and is not indexed.
File format and examples: [ANTIGRAVITY_INSTRUCTIONS.md](ANTIGRAVITY_INSTRUCTIONS.md).

### 5.2 Must stay unchanged
- Every English file and URL. Add translations beside the English, never in
  place of it.
- Slugs, IDs, object keys, `href`, `src`, dates, image sizes, code blocks, and
  enum values such as `category` and `implemented` / `available` /
  `not-connected`. Translate their displayed labels only.
- Inline markup in article text: `[label](href)` (translate the label only) and
  `` `code` ``.
- Personal, product, project and technology names; figures and units.
- Meaning. Add no claims or metrics, and do not make a status sound more
  finished than it is.

### 5.3 Confidentiality: read before translating projects, experience or posts
The source files contain confidential names. English pages are cleaned at
render time by `src/lib/confidentiality/projector.ts`, which matches **English
text patterns**. Do not rely on it to clean translated text.
- Translate from the **public** text: the live page, `/llms-full.txt`, or the
  public exports (`projects`, `publicExperience`, `publishedPosts()`). Never
  from `allProjects`, `masterExperience` or `allPosts`.
- Use public slugs in content IDs, file names, commits and this document.
- Never send raw source from those files to an outside translation service.
- These modules are `server-only`. Keep translated versions server-only too.

### 5.4 Which languages need updating
Those in the `Languages` column of each §2 row. Nothing else.

### 5.5 Protecting the English version
- Work on a branch and open a pull request; `main` deploys to production.
- `git diff main -- src/content` should show added files only, unless the
  approved infrastructure says otherwise.
- Do not change redirects, the proxy matcher or access code for a text change.
- Add no dependency without the owner's approval.

### 5.6 Validation
1. Every field of the English item has a translation; nothing is empty or left
   in English by accident. Lists, sections and table rows match in number.
2. `npm run check:translations -- <code>`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run audit:articles`
   and `npm run build` pass.
3. With the built site running, `npm run check:site`, `npm run check:functions`
   and `npm run check:browser` pass.
4. The translated page and its English original are both checked on desktop and
   mobile, dark and light. The English page is unchanged.
5. The translated page contains no confidential name (§5.3).
6. Titles are near 60 characters and descriptions near 160.

`check:translations` covers steps 1 and 5 by machine. It finds the registered
confidential names; it cannot recognise a description that gives one away.
