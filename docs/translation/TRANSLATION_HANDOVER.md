# Translation handover

Central record of what needs translating. How to use it and what the statuses
mean: [README.md](README.md). Updated incrementally; do not regenerate it.

| | |
| --- | --- |
| Baseline | 2026-12-14, commit `4153d1a` |
| Languages live | English only |
| Open translation items | 0 |
| Decision needed from the owner | Which languages to add, and the URL scheme (§5.1) |

## 1. Current state

**The site is in English only and has no localization system.** At the
baseline there are no locale files, translations, i18n library, language
switcher, `[locale]` routes or `hreflang` tags, on `main` or any remote branch.

| | |
| --- | --- |
| Supported languages | English (Malaysia): `lang="en-MY"`, `og:locale` `en_MY`, JSON-LD `inLanguage: "en-MY"` |
| Default language | English, served at unprefixed URLs on `www.rukon.dev` |
| i18n architecture | None |
| Locale directories, translation files | None |
| Protected non-English files | None yet. List every one here when it is created |
| Content management | No CMS. Typed TypeScript modules in `src/content/`; some interface text sits in components (§3) |

Not translations, despite appearances: the languages listed in
`src/content/cv.ts` (a CV fact) and the blog post
`rtl-arabic-dashboard-in-nextjs-with-typed-i18n` (about another project).

## 2. Translation tasks

New content and changes to existing content both go here, told apart by `Type`.
Newest last. Rows written while no second language exists use `none yet`.

| ID | Date | Page | Content ID | Type | English change | Source | Languages | Priority | Status | Agent / evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

_No rows yet: no English content has changed since the baseline._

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
| `project:<public slug>` | `/`, `/work`, `/work/<slug>`, `/work/<slug>/case-study` | `projects.ts`, 16 public projects (confidentiality: §5.3) |
| `experiments` | `/work` | `projects.ts`, `experiments` |
| `project-categories` | `/work` filter | `project-categories.ts` |
| `post:<slug>` | `/blog/<slug>`, listings, RSS | `posts/articles/<slug>.ts`, 183 articles |
| `blog-category:<slug>` | `/blog`, `/blog/category/<slug>` | `categories.ts` |

### Text inside code

| Content ID | What | Source |
| --- | --- | --- |
| `ui:layout` | Header and footer labels, theme toggle, accessibility labels | `src/components/layout/`, `theme-toggle.tsx`, `copy-prompt-button.tsx` |
| `ui:home` | Homepage section headings, contact form, GitHub activity | `src/components/sections/` |
| `ui:work` | Cards, filter, project and case-study page labels | `src/components/work/`, `src/components/pages/` |
| `ui:blog` | Article page labels, listings, "min read" | `src/components/blog/`, `pages/blog-article.tsx`, `sections/blog-index.tsx`, `src/lib/reading-time.ts` |
| `ui:cv` | CV page and access form | `sections/cv-access.tsx` |
| `ui:access` | Access request form, session bar, confirmation pages | `src/components/access/`, `src/lib/access/interstitial.ts` |
| `ui:errors` | 404 and error pages | `not-found.tsx` and `error.tsx` under `src/app/` |
| `seo:<route>` | Page titles and descriptions not held in `src/content/` | `metadata` / `generateMetadata` in `src/app/(site)/` and `src/components/pages/`; `src/lib/seo.ts` |
| `api:<route>` | Messages shown to visitors by forms | `src/app/api/` |
| `email` | Emails sent to visitors | `src/lib/email.ts` and the routes and services that call it |
| `ai-text` | `/llms.txt`, `/llms-full.txt`, `/index.md`, the "Ask your AI" prompt | Routes in `src/app/`, `src/lib/site-markdown.ts`, `src/lib/ask-ai.ts` |

`NOT REQUIRED`: the admin dashboard (`src/components/admin/`, owner only),
`docs/`, `content-planning/`, code comments, and `faq.ts` and `process.ts` in
`src/content/`, which no page renders.

## 4. Languages

| Code | Language | Status | Files |
| --- | --- | --- | --- |
| `en-MY` | English | Source language | `src/content/` and §3 |

Add a row only when the owner approves a language.

## 5. Technical instructions for external agents

### 5.1 Before the first translation
There is nowhere to put a translation yet. The owner must first choose the
languages and the URL scheme, and the infrastructure must be built. That is
shared technical work, so Claude Code may do it if asked. Whoever builds it
then updates §1, §4 and this section with the real paths.

Suggested shape, **not implemented and not yet approved**: English stays at its
present URLs; other languages get a prefix (`/bn/...`); translations live in
new files, such as `src/content/locales/<code>/`, keyed by the content IDs in
§3 and falling back to English where one is missing.

Current code that assumes English and must be handled in that work:
- `src/app/layout.tsx`: fixed `lang="en-MY"`; fonts load only the `latin` subset.
- `src/lib/seo.ts` and the pages: fixed `inLanguage`, `og:locale` and canonical
  URLs; no `hreflang`. `src/app/sitemap.ts` lists English URLs only.
- Pages exist in two trees, `app/(site)` and `app/private`. A new route needs
  both, plus `MIRRORED` in `src/lib/access/session-routing.ts`.
- `headingId()` in `src/content/posts/index.ts` keeps only `a-z0-9`, so a
  heading in a non-Latin script gets an empty anchor.
- Word count, reading time and sentence splitting assume spaces and `. ! ?`.
- Dates and numbers are formatted with fixed `en-GB` / `en-US`.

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
2. `npm run typecheck`, `npm run lint`, `npm test`, `npm run audit:articles`
   and `npm run build` pass.
3. With the built site running, `npm run check:site`, `npm run check:functions`
   and `npm run check:browser` pass.
4. The translated page and its English original are both checked on desktop and
   mobile, dark and light. The English page is unchanged.
5. The translated page contains no confidential name (§5.3).
6. Titles are near 60 characters and descriptions near 160.

The existing checks cover English only. Until they are extended, steps 1 and 5
are manual for translated pages.
