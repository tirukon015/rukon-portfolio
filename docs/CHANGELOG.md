# Changelog

Significant changes, newest first. Keep entries short: what changed for a
visitor, and anything a future developer must know. Git history has the detail.

## 2027-01-01 (Project links, translated articles, speed study)

No change to the design. Only links and translated text are new.

### Added
- Links to projects that few pages led to, in all four languages. Each was
  checked in the project's code or text: LinkNest from rukon-link and three
  articles whose technique it uses (formula guard in exports, per-owner row
  level security, contact details on request); Startup Research Hub from
  ResearchForge; driver tool from the laptop platform; Inspection Hub from ITMS;
  operations center and Neks Cloud from each other; the commerce prototype from
  the article on stock that is derived and not stored.
- German, Malay and Bangla versions of the two new articles (T-0023), and of the
  page titles and share-link texts (T-0021). `en/ui-pending.ts` is gone; the texts
  are in `ui.share`. 948 pages, 237 per language; `minPages` raised.
- check-site: a project needs links from two pages besides the lists.

### Looked at, not changed
- Speed of the homepages on a phone: no change found that helps. What was
  tested, with figures: `docs/FINAL_MASTER_REPORT.md`, section 22.

## 2027-01-01 (Check corrected, report updated)

- check-site recognises Bangla pages on Vercel, where `<html>` has one more
  attribute. The first live check after the release had failed on all of them.
- Master report section 21, backlink tracker and manual brought up to date.

## 2027-01-01 (Repeated links, Bangla font, two articles)

No change to the design; only the new articles and their links are visible.

### Changed
- The closed phone menu and the second language menu no longer put their links in
  every page's HTML: nine links fewer per page. Both menus work as before.
- "Key highlights" on the `/work` cards is a label, not a heading.
- Bangla pages preload their font. It used to be found through the stylesheet,
  after the text had been drawn once in another font. Now in `public/fonts`,
  reduced to weights 400 to 700: 75 KB, not 108. First text about 0.3 s earlier
  on a simulated slow phone, largest text about 0.1 s later (five runs each).

### Added
- Articles: how the operations center decides that a server is down; how one
  late translation made three homepages `noindex`. English, T-0023.
- check-site: the closed menu stays out of the HTML; the Bangla font is
  preloaded on Bangla pages and nowhere else. `minPages.en` is 237.

## 2027-01-01 (Master report and manual)

Documentation only: `docs/FINAL_MASTER_REPORT.md` and the owner's manual,
`docs/FINAL_RUKON_WEBSITE_MASTER_MANUAL.md` and `.docx`. Change the Markdown
first; the Word file is made from it.

## 2027-01-01 (Structure, regression protection, handbook)

### Changed
- Calendar labels are `span`, not `b`: 62 bold tags fewer on each homepage, 46
  of them empty. Looks the same.
- Links that read the same but lead to different pages now name their target for
  screen readers and search engines.
- A homepage or list page stays in its language, and in search, when one of its
  entries waits for translation. A late project turned `/de`, `/ms` and `/bn`
  into English `noindex` pages from 21 to 24 December.
- A project no longer names the author's GitHub profile as its own `sameAs`.
- `Person` adds the university, the contact form and five technologies already
  on the site. `/llms.txt` adds services, technologies and contact.
- CI checks all 940 pages; it had built and tested English only (235).

### Added
- check-site: bold, headings, ambiguous links, orphan pages, click depth, one
  identity for the author, baseline (`docs/engineering/BASELINE_METRICS.json`).
- `npm run check:design` compares a build with the live site, picture by picture.
- `npm run check:analytics`: exactly one page view per page.
- GitHub Actions "Verify production": checks the live site after each release and
  sends changed addresses to IndexNow.
- `docs/engineering/`: guardrails, checklist, baseline, handover. `CLAUDE.md`
  makes the guardrails binding for AI agents.

## 2027-01-01 (Search Console report)

Documentation only: indexing, sitemap, Bing and Analytics as read in the
owner's accounts, in `docs/seo-audit/GOOGLE_SEARCH_CONSOLE_FINAL_REPORT.md`.

## 2027-01-01 (Search Console findings)

Report: `docs/seo-audit/GOOGLE_SEARCH_CONSOLE_FINAL_REPORT.md`.

- `/llms.txt` and `/llms-full.txt` send `noindex`: Google listed the long one
  beside the pages it repeats. AI tools can still read both.
- `/index.html` redirects to `/en`.
- `/BingSiteAuth.xml`, from `BING_SITE_AUTH`, verifies the site with Bing.
- check-site fails if a language's homepage is not indexable. Google read `/de`
  on 2026-12-22 while its translation was out of date, and dropped it.

## 2027-01-01 (Search results: German term, indexing checks)

[docs/seo-audit/INDEX_CLEANUP.md](seo-audit/INDEX_CLEANUP.md).

- German text: "Betriebssystem" replaced by "Betriebsmanagementsystem" where an
  operations system was meant (50 places). Authorised by the owner.
- check-site also tests robots.txt against the sitemap, noindex headers,
  `og:url`, `og:locale`, `lastmod`, the structured data each page type needs, and
  that page and sitemap list the same languages. Duplicate descriptions now fail.

## 2027-01-01 (Page weight, descriptions, links)

Audit: [docs/seo-audit/SEOBILITY_RECOVERY.md](seo-audit/SEOBILITY_RECOVERY.md).

### Changed
- The contribution calendar is drawn from one compact string
  (`heatmap-grid.tsx`) instead of 365 server-rendered elements that were each
  sent twice. Looks and works as before.
- Every meta description is fitted to 985 px as well as 160 characters
  (`lib/snippet.ts`), in all languages.
- The German homepage description is shorter, and no longer calls the systems
  "Betriebssysteme" (operating systems). Authorised by the owner for that text.
- The hero portrait has alternative text; thumbnails on `/work` too.
- "Overview" and "case study" links carry the project's name for search engines
  and screen readers; article rows link by title only, the row stays clickable.
- Homepage links to the CV use `#from-hero` instead of `?from=hero`, which was a
  second address for one page.
- Homepage project rows no longer repeat a link to the GitHub profile.
- Footer column titles are labels, not headings.

### Added
- Share links (LinkedIn, Facebook, X, WhatsApp, the device's share sheet) at
  the end of articles, projects and the homepage. No third-party script.
- check-site fails on a description wider than 985 px, an image without
  alternative text, an internal link with a query, or a page over 650 KB.

## 2027-01-01 (Search, sharing and the path from LinkedIn)

Audit and evidence: [docs/seo-audit/](seo-audit/).

### Added
- Share image for each project without artwork of its own (13 projects, in
  every language). They were all shared with the site's default card.
  check-site now fails if a project or article uses that card.
- `AuthorCard` at the end of articles, overviews and case studies: who wrote
  it, contact, LinkedIn, GitHub and, on English pages, "Share on LinkedIn".
- `/github` is linked from the footer; it had no site-wide link.
- BreadcrumbList on `/cv` and `/github`; `alternateName` on WebSite.

### Changed
- Titles of `/work`, `/blog` and `/cv` say what the page is.
- `og:title` of an article or project no longer ends in the site name.
- LinkedIn profile links use the canonical `www.linkedin.com` address.
- Links to the homepage are prefetched on hover, focus or touch, not on sight
  (`ui/link.tsx`), and section links on the homepage are plain anchors. Every page
  fetched 36 KB (280 KB decoded) of homepage data during its own start-up.
- Project marks and the homepage portrait are requested at the size they are
  shown. A new mark needs its proportions in `ASPECT` (`ui/project-mark.tsx`).

## 2026-12-21 (Project titles from their logos)

### Changed
- Two project titles now match their logos, by owner decision: "BBTech
  Laptop Tool" (was Laptop Lifecycle Platform) and "ERTH E-Waste Recycling
  Platform" (was E-Waste Circularity Platform), in titles, SEO titles and
  every mention of either project. Addresses are unchanged. Only these exact
  strings are exempt (`OWNER_APPROVED_PUBLIC_NAMES`); the leak checks in
  `npm test` and check-site strip them and still fail on any other mention.

## 2026-12-21 (RPOMS release of 15 December)

### Changed
- RPOMS figures moved to the 15 December 2026 CI run: 3,692 tests passing
  across 287 test files (was 3,666 and 286, 30 November); the same figure
  on About, the CV, Experience and the FAQ. Earlier dated milestones are
  unchanged. RPOMS `updated` set to 2026-12-21.

### Added
- Article: "A Production Build That Checks the Schema Instead of Migrating
  It" (the read-only schema gate of the 15 December release), linked from
  the earlier schema-stamps article.

## 2026-12-21 (Personal projects listed separately)

### Changed
- Homepage: Inspection Hub moved from the featured blocks to Other work.
  Personal projects (DriveKeep, SpenDrop, rukon-link, LinkNest, Neks
  Cloud, Startup Research Hub) moved out of Other work into a
  "Personal & hobby projects" list after it, in the same row style.
- ITMS tagline, summary and first highlight now lead with its four API
  integrations (Laptop Tool intake and Print Engine labels in production;
  RPOMS delivery orders and Inspection Hub history tested on staging). Its
  Inspection Hub link now opens the Hub case study.

## 2026-12-21 (ITMS featured again)

### Changed
- ITMS is back in the second featured block, with its logo
  (`itms-mark.png`, dark variant); Router Retest & Distribution moved to
  "Other work".

## 2026-12-21 (Complete original homepage restored)

### Changed
- Homepage presentation now matches d47516d in full: `featured-work.tsx`,
  `capabilities.tsx` and `github-activity.tsx` are the files from that
  commit. Reverts the earlier changes of 2026-12-21 to those sections:
  "Related systems" links, the Print Engine preview screenshot, the
  shortened capability descriptions and the repository strip under the
  GitHub calendar (the `/github` page itself is unchanged).
- Original logos referenced again: Laptop Lifecycle Platform, E-Waste
  Circularity Platform and the driver inspection tool, as in d47516d.
- Featured order: Router Retest & Distribution, Print Engine, Inspection
  Hub, Laptop Lifecycle Platform, E-Waste Circularity Platform,
  ResearchForge (`FEATURED_ORDER`). ITMS moved to "Other work".
- Kept: the two-sentence hero introduction, every content update since.
- Translation: `/` is no longer an English fallback page (T-0008 not
  required); T-0013 and T-0014 not required.

## 2026-12-21 (Original homepage design restored)

### Changed
- Work section: `featured-work.tsx` restored from d47516d, the last commit
  of the original design (flagship block, alternating featured blocks with a
  large visual, "Other work" rows), replacing the card grid of 2026-12-21.
  Fonts, tokens and every other design file were never changed; 28 sampled
  element styles match the original in light and dark.
- Inside that design: connected systems and featured work in one sequence
  (ITMS, Print Engine, Inspection Hub, Laptop Lifecycle Platform, E-Waste
  Circularity Platform, ResearchForge); featured blocks show the tagline
  only, with "Related systems" links (`project.related`); a real screenshot
  where one exists (restores the pre-f8f6feb branch; new Print Engine
  preview). RPOMS shows its one-line description without the status lists.
- Hero introduction shortened to two sentences: See the work and Resume sit
  above the fold at 1366 x 768, tablet and mobile.
- Removed three logo images whose artwork shows a company name (Laptop
  Lifecycle Platform, E-Waste Circularity Platform, driver inspection tool);
  those projects show their name instead.

## 2026-12-21 (IndexNow)

### Added
- IndexNow key file and `scripts/submit-indexnow.mjs`, which sends every
  sitemap address to Bing, Yandex and the other IndexNow engines.

## 2026-12-21 (Fix: out-of-date pages no longer hide whole languages)

### Fixed
- A page listed in `stale.ts` made its whole language count as unfinished,
  so German, Malay and Bengali dropped out of the sitemap and were marked
  noindex after the repositioning deploy. Readiness is now judged on the
  translation files; stale pages still fall back to English one by one.
  Regression test in `verify-i18n`.

## 2026-12-21 (Portfolio repositioning and GitHub directory)

### Added
- `/github`: every public repository from the GitHub API (cached 6 h), with
  search, language filter and sorting; private repositories counted only.
  Company repositories appear under neutral names without GitHub links.
- Homepage repository strip under the GitHub activity.
- Inspection Hub case study (`/work/inspection-hub`), in production since
  5 December 2026.
- ITMS logo (light and dark marks, share image).
### Changed
- Homepage Work section: RPOMS flagship in short form, a "Connected
  operational systems" grid (ITMS, Print Engine, Inspection Hub, Laptop
  Lifecycle Platform), two more featured projects and a compact list. Case
  studies unchanged. Capabilities show one sentence and three projects each.
- Laptop project renamed publicly to "Laptop Lifecycle Platform" at
  `/work/laptop-lifecycle-platform`; `laptop-qc-tool` redirects (308) in
  every language.
- E-waste project: public name "E-Waste Circularity Platform" ("National"
  dropped); described as designed, built, rebuilt and optimized, with the
  design live on the platform's site.
- Project overview: link buttons wrap instead of overflowing.
### Technical
- `ProjectTier` gains `connected`; `Project.home` holds the homepage short form.
- `STALE_PAGES` in `locales/stale.ts`: `/` is an English fallback in other
  languages until re-translated. Handover rows T-0007 to T-0011.

## 2026-12-20 (GitHub update: ITMS featured)

### Changed
- ITMS is now a featured project, listed right after RPOMS: case study
  rewritten for the owner's own modules and integrations (Laptop Tool intake,
  Print Engine printing, dashboard and warranty claims in production; B2B
  operations module, RPOMS delivery-order receiver and Inspection Hub hardware
  history built and on staging or the development branch, marked "Built, not
  live"). 539 tests from the ITMS CI run of 13 December 2026. New SEO title and
  description.
- BBTech Laptop Tool: the Inspection Hub in production since 5 December 2026,
  releases 2.3.0 to 2.10.0, 312 Hub and 1,300 tool tests; new SEO title and
  description. The ITMS experience bullet rewritten.
### Technical
- `src/content/locales/stale.ts`: translations the English has moved past are
  left out when a language is read (English fallback) without touching the
  translated files. Handover rows T-0004 to T-0006 are pending.

## 2026-12-15 (Performance)

### Changed
- `/` is answered by the proxy, near the visitor, instead of a function in
  US East: about 300 ms less on every visit to the bare domain from Asia.
- Google Analytics loads after the page has loaded (`lazyOnload`), with no
  preload competing for the first screen. Same tag, same configuration.
- `@next/third-parties` removed (no longer used).

### Added
- `npm run check:performance`: per-page JavaScript, CSS and HTML budgets,
  source image sizes, and Lighthouse limits; runs in CI. See
  `docs/performance/`.

## 2026-12-15 (German, Malay and Bangla)

### Added
- The whole site in German (`/de`), Malay (`/ms`) and Bangla (`/bn`): interface,
  all 16 projects and all 183 articles. Translated by Claude at the owner's
  request; not yet reviewed by native speakers. The language menu appears in
  the header.
- All four languages are on by default (`DEFAULT_CONFIG`, migration 003).
  Germany gets German on a first visit; everyone else English.

### Changed
- The language button's accessible name starts with the code it shows ("EN").
- An empty English text (a blank table header cell) may stay empty in a
  translation. `check:site` compares titles within one language.

## 2026-12-14 (Languages)

### Changed
- Every page has its language in its address: `/work` is now `/en/work`. Old
  addresses redirect permanently to the same page. `/` sends a visitor to their
  language, which is English for everyone until another one is enabled.
- The page language is declared as `en` (was `en-MY`).
- The contribution calendar shows dates as "14 December 2026", like the rest of
  the site.

### Added
- German, Malay and Bangla are supported but disabled: no translation exists
  yet. Once one does, the owner switches it on at `/admin/language-settings`,
  without a deploy. Default: Germany gets German, everywhere else English.
  Saving settings needs `DATABASE_URL`.

### For developers
- Read ARCHITECTURE §3a before adding a page or any visitor-facing text.
  Interface text goes in `content/locales/en/ui.ts`, links through
  `components/ui/link.tsx`, page metadata through `pageMetadata()`.
- Migration `002_i18n_settings.sql`.
- New: `npm run test:i18n` (part of `npm test`), `check:translations`,
  `check:languages`.
- The RSS `guid` of an article is still its old address, so feed readers do not
  show every article again.

## 2026-12-14 (SEO repair)

### Fixed
- Share images of all 183 articles work again. They answered 404 since the
  pages moved into the `(site)` route group on 2026-12-08: Next.js adds a hash
  to the URL of an image route inside a group, and the metadata named the URL
  without it. The route now lives outside the group, at the same public URL.
- `rukon-portfolio.vercel.app` redirects (308) to `www.rukon.dev`.
- "X case study" links under an article open the case study, not the overview.

### Changed
- Home page title shortened from 72 to 54 characters. Blog pages 2 and up name
  their page number in the `<h1>`.
- Share tags name the X account (`twitter:creator`).
- `/work` loads its first screenshot eagerly; it is the largest image there.

### For developers
- `npm run check:site` fetches every `og:image`, `twitter:image` and JSON-LD
  image and fails on a 404 or a wrong size. It only checked that the tag
  existed, which is how this was missed.
- `check:browser` accepts `BROWSER_PATH`.

## 2026-12-14 (Language policy and translation handover)

### For developers
- Claude Code develops the English site only and translates nothing without
  the owner's explicit permission for that task (`CLAUDE_LANGUAGE_POLICY.md`,
  loaded by `CLAUDE.md`).
- `docs/translation/` is the handover for external translation agents: content
  inventory, task table and instructions. The site is English only today and
  has no localization system. No site code or content changed.

## 2026-12-09 (History rewrite)

### Security
- Git history was rewritten to remove the CV PDF, an older resume PDF and
  the phone number from every commit. All branches and the tag were
  force-pushed; every commit SHA changed. The files on `main` did not.

### For developers
- Clones made before this date hold the old history. Re-clone, or reset each
  local branch to its remote; do not push old branches. Old commit links in
  notes or issues no longer match. Details and what remains: SECURITY §6.

## 2026-12-09 (Production readiness: storage, security, CV)

### Security
- The CV PDF is no longer in the repository. It is stored in a private
  PostgreSQL table and uploaded by the owner in the admin dashboard.
- The phone number and private email that were a fallback in
  `protected-contact.ts` are gone from the source. No phone is released
  unless `CV_CONTACT_PHONE` is set.
- Magic links are single use, and only their hash is stored. Links in emails
  open a confirmation page; nothing changes until its button is pressed, so a
  mail scanner cannot approve a request or use up a link.
- Sign-out and revocation end the session on the server. Admin sessions are
  rows in the database, not just a signed cookie.
- Every state-changing route refuses cross-site requests.
- A Content-Security-Policy is sent on every response (inline scripts are
  still allowed; see SECURITY §5).
- The access form gives one answer whatever the outcome and returns no id.

### Added
- PostgreSQL storage (`DATABASE_URL`) for access requests, the audit log, CV
  access records, admin sessions and rate limits, with checksummed
  forward-only migrations that run before a Production build.
- Shared rate limits for admin sign-in, access requests, magic links, the CV
  form and the contact form.
- Contact form: validation in the browser, a hidden trap field, duplicate
  suppression.
- Admin dashboard: CV upload, "New link", in-page notices, storage warning.
- `docs/SECURITY.md`, `docs/DATABASE.md`, `docs/DEPLOYMENT.md`,
  `docs/PRODUCTION_READINESS_REPORT.md`.

### Changed
- Thirteen meta descriptions over 160 characters were shortened by removing
  words (home, `/work`, blog listings, one category, five case studies).
- The article on the CV gate was updated to describe the current storage.

### For developers
- Before this release access requests were written to a JSON file, which
  cannot be written on Vercel: production requests were never stored. Nothing
  existed to migrate. `scripts/db-import-json.mjs` imports a local file.
- Without `DATABASE_URL` the site serves normally and the storage features
  answer 503. See DATABASE §6 and DEPLOYMENT §2 for the one-time setup.
- `npm test` now includes `scripts/verify-database.ts`, which needs a
  PostgreSQL whose name contains `test` and reports itself skipped without one.
- The Google tag was tried with a deferred (`lazyOnload`) load. Measured
  blocking time on a throttled phone did not improve consistently, so the
  official component was kept unchanged.

## 2026-12-08 (Premium Black theme)

### Added
- A third theme, Premium Black: true black page (`#000000`), white type,
  neutral greys, hairline borders, no shadows, gradients or blur. Light and
  Dark are unchanged.
- The theme button in the header opens a three-item menu (Light, Dark,
  Premium Black) with the active theme marked. It is keyboard operable
  (Enter, arrow keys, Escape) and the same size as the old toggle.
- The choice is stored as before (next-themes, `localStorage` key `theme`),
  so saved Light and Dark preferences still apply. New visitors still follow
  their system setting, which only ever resolves to Light or Dark.

### For developers
- Tokens for the theme are in `globals.css` under
  `:root[data-theme="black"]`. A `black:` Tailwind variant exists for the few
  components that hard-code a colour; see DESIGN_SYSTEM.
- `check:browser` tests all three themes: selection, active mark, true-black
  background, reload, navigation, keyboard, an invalid stored value, mobile,
  axe in each theme, and the viewport matrix in Premium Black.

## 2026-12-08 (functional checks and audit report)

### Added
- `npm run check:functions` (`scripts/check-functions.mjs`, in CI): HTTP
  checks of redirects, 404s, security headers, the feed and text views, and
  every API route's refusals. Sends nothing that would succeed, so it needs
  no secret.
- `check:browser` also tests the theme toggle, keyboard focus and 430 px.
- `X-Powered-By` is no longer sent.
- `docs/SEO_AUDIT.md`: audit report, feature inventory, known limitations.

## 2026-12-08 (public pages prerendered and cached)

Builds on the three entries below (SEO, authentication secrets, Google
Analytics) and needs all of them.

### Changed
- **Public pages are prerendered and cached.** Every page used to be rendered
  per request and sent `Cache-Control: private, no-store`, because the root
  layout read the session cookie. Pages now live in two trees behind the same
  URLs: `app/(site)` (no cookie, public projection, static / hourly ISR) and
  `app/private` (session verified per request, never cached). `src/proxy.ts`
  sends a request that carries a session cookie to the second tree and answers
  404 to direct requests for `/private`. See ARCHITECTURE §3.
- `/cv` is static: the `?from=` label is read in the browser on submit.
- Signing out of an authorized session is a full page load.
- Google Analytics is rendered by `SiteChrome` in the public tree only;
  behaviour is unchanged (never for an authorized or admin session, never
  under `/admin`), and `AnalyticsOptOut` covers a session that starts after
  the tag was loaded.
- `/private/*` sends `X-Robots-Tag: noindex, nofollow`.

### For developers
- Routes moved into the `(site)` route group (URLs unchanged). The four
  session-dependent pages are views in `components/pages/*`. A new page needs
  a file in both trees and an entry in `MIRRORED`
  (`lib/access/session-routing.ts`). Never read a cookie in `app/(site)` or the
  root layout: it makes the page uncacheable, and `npm test` fails on it.
- The proxy grants nothing; it only checks that a cookie is present. The
  session is verified in the private tree. `scripts/verify-auth-config.ts`
  gained 44 cases for this. Cookie names moved to
  `lib/access/cookie-names.ts`, re-exported by `service.ts`, values unchanged.
- Not changed, known: a page that calls `notFound()` answers 404 with a
  client-rendered body (as before).

## 2026-12-08 (SEO: technical fixes, titles, structured data, content)

### Fixed
- Article meta descriptions: 13 were cut mid-sentence or mid-word by the
  sentence splitter ("Next.js", "2.5", "proxy.ts" were read as sentence ends).
  They are now whole sentences up to 160 characters, or a word-boundary cut
  ending in an ellipsis. Descriptions and excerpts also pass through the
  confidentiality projection.
- Confidentiality substitutions that read badly or broke text: a host name was
  rewritten into a sentence, articles were doubled ("an An …"), and the router
  system had three public names. One public name now.
- The 404 page announced the homepage as its canonical URL and `og:url`
  (inherited from the root layout). It now declares neither; the homepage
  declares its own in `app/page.tsx`.
- `/access` was both disallowed in robots.txt and `noindex`, so the noindex
  could never be read. It is crawlable and `noindex`; `/access/verify`,
  `/admin` and `/api/` stay disallowed, and `/access/*`, `/admin/*`,
  `/api/*` send `X-Robots-Tag: noindex, nofollow`.
- The `/access` title repeated the site name twice.
- Structured data: `BlogPosting` and its `WebPage` shared one `@id`;
  `TechArticle` carried `dependencies` and `proficiencyLevel: "Expert"`;
  `Person.worksFor` named a placeholder organisation; `Person.jobTitle` was a
  three-part display line; `Person.image` was a 3.8 MB PNG.
- Sitemap `lastmod`: every URL carried the newest article's date.

### Changed
- Titles: articles, project pages and case studies use " | Rukon" where the
  whole fits in 60 characters. Project pages are titled by what the project is
  (`seoTitle`), not "<name>: Project Overview"; case studies are
  "<name> Case Study: Architecture & Stack" and their `<h1>` carries a
  screen-reader-only suffix, so overview and case study no longer share one.
- Four project pages whose description ran past 160 characters have a shorter
  meta description (`Project.seoDescription`), cut down from the same text.
- `/index.md` and `/llms-full.txt` are no longer in the sitemap (still served
  and linked from the footer). Sitemap `lastmod` only where a date is recorded.
- `TechArticle` gains dates from the project's git history, `image`,
  `isPartOf`, `about`, `mainEntityOfPage`.
- Hero: only the visible theme's portrait is fetched up front. The "Role" fact
  reads "IT Systems & Operations Lead, Malaysian technology company".
- Twelve early articles that were 200 to 320 words were expanded from the
  published case-study facts, with a definition in the first paragraph,
  question headings, tables or lists, and links to the detailed articles:
  what-is-a-production-management-system,
  how-admin-panels-help-manage-operational-data,
  reporting-from-operational-data,
  replacing-repetitive-manual-work-with-software,
  why-internal-software-needs-good-ux,
  why-system-maintenance-matters-after-deployment,
  why-developers-should-understand-the-physical-process,
  what-an-it-systems-role-actually-involves,
  designing-a-website-in-figma-before-development,
  from-figma-design-to-production-website,
  translating-figma-components-into-reusable-code,
  designing-for-desktop-and-mobile-before-development. Each has `updated` set.
  The three design-to-build articles now take distinct angles (the decision,
  the steps, the components) and link to each other.
- Seven more articles gained an in-body link to a related article.

### For developers
- `Project` gained `seoTitle`, `seoDescription`, `published`, `updated`.
  Bump `updated` when a project's text is materially revised; leave dates
  unset rather than guess.
- `scripts/audit-articles.ts` checks the emitted title and description of
  every article (prefix of the source, no mid-word cut, no markup, length,
  duplicates).
- New: `docs/SEARCH_CONSOLE.md` (what is indexed, what is not, manual steps).
- Not in this change: pages are still rendered per request
  (`private, no-store`). Serving them statically is a separate change that
  depends on the analytics and authentication pull requests.
- KEYWORD_STRATEGY: removed unmeasured Core Web Vitals figures, the "100% SSG"
  claim, apex-host canonicals and a script that does not exist; added a
  measurement and Search Console section.

## 2026-12-08 (authentication secrets: no fallbacks)

### Security
- Removed every hard-coded fallback: the default admin password, the default
  signing keys for admin sessions and visitor access, and the default CV grant
  key. A deployment without its secrets was signing sessions with values
  published in this repository.
- `ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD` and `CV_ACCESS_SECRET` are
  now required, with minimum lengths, and the retired defaults are refused.
  When one is missing the affected route answers 503 and no existing token
  verifies. The admin password is no longer interchangeable with the signing key.
- Admin password and decision-link checks are constant-time; admin sign-in is
  limited to 5 failed attempts per address per 15 minutes; expiry values must
  be plain digits; approvals are capped at 90 days; visitor text is escaped in
  notification emails.

### For developers
- **Before deploying:** set `ACCESS_SECRET`, `ADMIN_SECRET` and
  `ADMIN_PASSWORD` (and `CV_ACCESS_SECRET` if absent) in Vercel. Until then
  admin sign-in and access requests answer 503. Every session and link signed
  with the old defaults stops working, by design.
- All secret reads go through `src/lib/access/secrets.ts`. `npm test` now also
  runs `scripts/verify-auth-config.ts` (101 checks). See PROJECT_SPEC §6a.
- `.env.example` is now tracked, with placeholders only.

## 2026-12-08 (Google Analytics 4)

### Added
- Google Analytics 4 through the official `GoogleAnalytics` component
  (`@next/third-parties` 16.4.6, pinned to the Next version), rendered once in
  the root layout via `components/analytics/google-analytics.tsx`.
- `NEXT_PUBLIC_GA_ID`: analytics loads only when it is set. Set it in Vercel
  for Production only; it is unset locally and in Preview.
- `isAdminSession()` in `lib/confidentiality/auth.ts`.

### For developers
- The tag is not rendered for an authorized session, for a valid admin
  session, or on a document loaded under `/admin`, so confidential names and
  the owner's own visits stay out of Google Analytics.
- No manual `page_view`. GA4 Enhanced Measurement counts client-side
  navigations from browser history events; adding a second tag or a
  `usePathname` tracker would double-count (PROJECT_SPEC §8, §9.10).
- There is no consent banner yet (FEATURES, Known gaps).

## 2026-12-03 (polish pass after the audit)

### Changed
- Screenshots: the Commerce Operations Hub page shows its real inventory
  screen (company name and logo removed from the capture); the Neks Cloud
  authentication section shows the live sign-in page.
- Neks Cloud: Google sign-in is offered on the live sign-in page, so its
  status no longer says "not configured".
- Wording: removed unsupported "100%", "Pioneered" and "guaranteed" claims
  from the LinkNest and laptop QC tool entries.

## 2026-12-03 (GitHub audit: two projects, three articles, five corrections)

### Added
- Project **Neks Cloud** (`/work/neks-cloud`): self-hosted cloud drive, secondary
  tier, also in the footer project list. States plainly that it was built
  with an AI coding agent and has one user.
- Project **Commerce Operations Hub** (`/work/commerce-operations-hub`): a
  front-end prototype for the employer, confidential, written with sanitised
  names at source (no new entry in the confidentiality registry needed).
- **Experiments & personal tools** list at the foot of `/work`
  (`ExperimentsList`, data in `experiments` in `src/content/projects.ts`):
  Neks Media Player, RKN GPM, ChatVault, WorkAreaGuard. Plain rows, no cards,
  no case studies, no repository links. Also listed in `/llms-full.txt`.
- Three articles dated 3 December 2026: resumable chunked uploads, seekable
  on-demand video transcoding, and previewing a hosted storefront Liquid
  theme locally. Registered in `content-planning/blog-database.json`.

### Changed
- Five entries brought back in line with their repositories: RPOMS Print
  Engine (430 app tests in CI on 29 November, late-November features, stale
  notes, CI state), ITMS (341 tests), the laptop QC tool (v1.6.0, central
  server, lifecycle; figures attributed to release notes), SpenDrop
  (Next.js 16, 619 iOS checks, schema V6), LinkNest (real libraries, QR and
  analytics as unreleased, period).
- `npm test` now expects 17 projects.

## 2026-12-03 (RPOMS figures re-measured)

### Changed
- RPOMS figures re-measured from the repository (`main`, 30 November 2026) and
  its CI run of the same day: 3,666 tests passing across 286 test files
  (131 skipped; was 3,323 across 276), 62 pages and 157 API route handlers
  (was 55 and 148; the homepage card now says 219), about 173,000 lines of
  non-test TypeScript (was about 160,000). Updated everywhere the figures
  appear: project data, case study, About, experience, FAQ, CV page text and
  one article. The 26 November milestone stays in the test-suite history.

## 2026-12-03 (language bar counts projects, not bytes)

### Fixed
- The language bar summed bytes across repositories, so one static-site
  repository with 17 MB of HTML showed HTML at 63% and TypeScript at 17%.
  Each repository now counts once, split across its languages by their share
  of that repository, and the bar is labelled "share of projects".

## 2026-12-03 (light-mode hero portrait)

### Added
- Light theme has its own hero portrait, `public/images/hero-developer-light.webp`:
  the supplied photo with its painted-in checkerboard removed (a transparent
  cutout, same 1448 x 1086 as the dark one). Dark keeps `hero-developer.png`.
  The two are swapped in CSS with `.theme-dark-only` / `.theme-light-only`, so
  the toggle is instant and nothing reflows; both load eagerly.
- Light theme also has its own reveal falloff in `globals.css` (wider solid
  core, full opacity), because a photo at partial opacity on a light page
  looked washed out.

## 2026-12-03 (GitHub stats, footer, AI text views, hero reveal)

### Added
- GitHub stats under the contribution calendar: active days, longest streak,
  language count, previous-year commits (the year is computed, so it rolls
  over on 1 January), and a language bar (top 5 + Other, GitHub's colours).
  Fetched server-side, cached 24 h, omitted entirely if the query fails.
  Active days and streak are counted from the calendar already on the page.
- New footer: "Ask your AI about me" links with a prefilled question and a
  copy-prompt button, Projects / Pages / For AI tools columns, text links and
  copyright in the bottom bar.
- `/llms-full.txt` and `/index.md`, generated from the public projections and
  listed in the sitemap. `check:site` accepts plain-text sitemap entries.

### Changed
- `lib/github/graphql.ts` is now the only module that reads `GITHUB_TOKEN`;
  the calendar and the stats both use it.
- Hero portrait: the "move the cursor / tap to reveal" line is gone, and the
  reveal only reacts within 72 px of the portrait (was anywhere in the hero,
  climbing over 380 px), as a smaller spot (radius 0.24 of the box diagonal,
  was up to 0.78). Tap on touch still toggles a full reveal.

## 2026-12-03 (internal linking, llms.txt, URL aliases, dependency fix)

### Fixed
- Keep reading showed only the first three `relatedPosts`, so the fourth and
  fifth curated links of 89 articles never appeared. Every curated link is now
  shown (up to 5); same-category posts only fill the list to three.
- `/about`, `/contact`, `/resume`, `/projects` and `/rss.xml` answered 404.
  They (and `/cv.pdf`, `/articles`, `/rss`, `/blog/feed`) now redirect (307)
  to the section, page or feed a visitor was looking for.
- Six orphan articles (no other article linked to them) now have inbound
  links from topically related articles.

### Added
- `/llms.txt`: the site described for language models and answer engines,
  generated from the same public projections as the sitemap (no hidden
  project, no confidential name), and verified by `check:site`.
- Two Router Retest & Distribution articles (the project had one): the
  postgres.js pipelining hang behind Supabase's transaction pooler, and
  counting work once with quantity hand-over and per-serial receipts.
  Library: 180 articles.
- `audit:articles` fails on orphan articles and notes curated lists longer
  than the page shows; `check:site` checks llms.txt and the aliases.

### Security / maintenance
- `cross-spawn` 7.0.6 → 7.1.2 (critical advisory, dev dependency via ESLint);
  `npm audit` clean.
- Removed five unused create-next-app SVGs from `public/`; lint warnings in
  the check scripts fixed (0 warnings).

## 2026-11-27 (logos restored, articles, SEO/GEO/AEO)

### Restored
- Original project logos (Laptop QC & SMBIOS Tool, Driver Inspection Tool
  light/dark, the e-waste website project), byte-exact from before the
  cleanup, by owner decision. Screenshots stay redacted.

### Fixed
- Name projection ran the company short name before the full tool names, so
  one article read "Established Malaysian technology company Laptop
  Inspection Tool"; full tool names are now replaced first.

### Articles (178)
- Five new case-study articles grounded in verified work: the client import
  that shipped every project, OCR redaction of screenshots, replacing
  dashboard polling with Server-Sent Events, testing the portfolio like a
  production application, and the /work 2.5 s → 20 ms fix.
- Thirteen early articles: self-contained question headings, one concrete
  verified project example each, `updated` set.
- Thirteen long titles get concise `seoTitle`s (≤70 chars).
- Meta descriptions are cut at sentence boundaries to ≤160 chars
  (`metaDescriptionFor`); the full description stays on the page.
- `FAQPage` JSON-LD only where an article has at least two self-contained
  question sections with prose answers (`faqFor`): 13 articles + new ones.
- `npm run audit:articles` (in CI): broken/missing article and category links,
  duplicate titles/descriptions, missing sections, short descriptions.

## 2026-11-27 (production hardening)

### Security
- Next.js 16.3.2 → 16.4.6: fixes critical advisories (unauthenticated RCE,
  incl. the image optimisation API); `npm audit` clean.
- Screenshots and marks sanitised in the pixels: client and employer names,
  logos and client hardware models are redacted or replaced in every RPOMS
  and Print Engine screenshot, the RPOMS social image and three project
  marks. Verified by OCR over every public image.
- robots.txt disallows `/admin` and `/access`; `/access` is `noindex`.
- A link to a private repository (404 for visitors) removed.

### Fixed
- `/work`: 2.3–3.2 s server time per request → ~20 ms. Article counts no
  longer re-project every article per project, and the published/projected
  article list is cached per day.
- `/work` cards render on the server; the client filter receives only
  categories and finished markup (no project objects in the page payload).
- Mobile menu closes on browser back/forward and on an outside tap; Escape
  returns focus to the button; 44 px touch targets.
- Scroll reveal: a tall element could never meet the 15 % threshold and stayed
  invisible; it now reveals on first pixel. Content is visible without JS.
- Accessibility: contrast tokens (`text-faint` both themes, light `accent`)
  raised to ≥4.5:1; project overview is a valid `<dl>`; code blocks are
  keyboard-scrollable; work filter uses toggle buttons (`aria-pressed`).

### Added
- Blog pagination (`/blog`, `/blog/page/<n>`, 40 per page) so the index stays
  flat as the library grows; pages are in the sitemap.
- `npm run typecheck | test | check:site | check:browser`, all run in CI:
  route/link/image/metadata/JSON-LD/feed/robots/404 and confidentiality
  checks over the running build, plus a real-browser pass (console, network,
  overflow at ten widths, project clicks, mobile menu, filters, axe, CLS).
- Print Engine status: release 1.0.1 (live bundle verified).

## 2026-11-27

### Fixed (confidentiality)
- `/work` no longer ships the full project dataset to the browser. The client
  work filter imported a value from `content/projects.ts`, which bundled every
  project, including original names and a hidden project, into a client chunk.
  Categories moved to `content/project-categories.ts`; the content and
  confidentiality modules are now `server-only` (package added). Verified: no
  confidential term in any `.next/static` chunk.
- Redirects now point older aliases and original slugs to the public slugs.
  Previously three public aliases redirected to the original slugs.
- Image files renamed to public-slug names (`laptop-qc-tool-mark.png`,
  `driver-inspection-tool-mark*.png`, `e-waste-platform-mark.png`,
  `router-retest-distribution-mark.svg`).
- Code examples in five articles used client-derived identifiers that the
  render-time projection cannot rewrite; renamed to neutral ones. The JSON-LD
  example in the structured-data article now uses placeholder names and URLs.
- Removed internal switch names and a private storage name from the RPOMS case
  study. Internal working notes and a content preview report moved out of this
  repository; a preview URL was scrubbed from `PORTFOLIO_UI_POLISH.md`.

### Updated (verified against repositories, CI runs and deployments, 27 Nov)
- **RPOMS:** about 160,000 lines of TypeScript, 55 pages and 148 API route
  handlers, 3,323 tests passing in CI (26 Nov), 779 commits on the production
  branch. Control Center marked live (6 Nov release). The old write-lock status
  removed. New status rows for the 21, 23 and 27 November releases; the
  27 November features are marked *available* (deployed behind switches,
  activation not recorded). The registry's 250,000 figure is now described as
  a load test, not a production count. Limitations and roadmap updated for
  named accounts and employee IDs. The same figures updated in About,
  Experience, FAQ and CV.
- **Print Engine:** removed the claim that the health endpoint reports a commit
  (it no longer does).
- **ITMS:** Laptop Tool intake deployed to production on 8 Nov; 262 tests
  passing in CI (was 119).
- **Laptop Tool:** corrected the platform to .NET Framework 4.7.2 (it never
  targeted .NET 8); 596 tests passing in CI (was 685, which could not be
  verified); removed libraries it does not use; added the v1.2.0 release
  (UTF-8 JSON QR intake, SSD health).

## 2026-11-06

### Updated
- **Complete Portfolio Re-Audit & Technical Content Modernization**: Audited live repositories across `C:\Users\TOUHIDUL ISLAM RUKON\Desktop\Project` and modernized portfolio content to accurately reflect the latest system architectures and production releases:
  - **RPOMS Flagship Platform**: Updated to reflect modern platform reality (over 65,000 LOC TypeScript across 96 compiled routes, 2,388 automated tests passing across 198 test files, 250,000+ router registry). Added comprehensive case study sections:
    - *November 2026 Production Release*: Delivery Tracking & Electronic Proof of Delivery (ePOD) (`RPOMS_DELIVERY_TRACKING=1`, `RPOMS_EVIDENCE_STORAGE=vercel-blob`), Customer Portal (`/cp/do/[id]`), permanent PIN-protected QR codes, Word DO generator byte-for-byte with embedded QR verification, mobile digital signature capture directly into ePOD, private blob evidence storage (`rpoms-epod-production-proofs`), and 5-stage order lifecycle.
    - *Real-Time Control Center & Production Ledger*: Staged 5–6 November 2026 (`feat/control-center-2026-11-05`), append-only `rpoms_production_ledger` table using data-modifying folded CTEs inside router-move statements (`RETURNING`) guaranteeing zero added round trips and zero duplicate writes on retries. Database triggers refusing UPDATE, DELETE, and TRUNCATE for all roles. Keyset pagination (`idx_cc_ledger_created`).
    - *Audio Feedback Scanning Engine*: Real-time auditory confirmation (success/error cues) across six operational scanning modules to eliminate head-up display checking and accelerate warehouse scanning throughput.
    - *Hardware Lifecycle & Multi-Cycle Rework*: Secondary recovery tracking (`RPOMS_REWORK=1`) preserving initial intake identity and lineage.
    - *High-Scale Registry & Backup Verification*: 250,000+ router registry benchmarked with PostgreSQL `pg_trgm` trigram indexing; full production backup dump (1.27 MB) and restore proven on production copy with `pg_trgm`.
  - **BBTech Laptop Tool**: Documented 685 unit/integration tests passing (xUnit), .NET 8 / WPF Windows x64 desktop utility, single self-contained portable executable, direct ITMS ingestion contract (`feat/itms-direct-submission` / `POST /api/devices/requests`), and on-device encrypted audit journal in `ProgramData` (AES-256-CBC + HMAC-SHA256, DPAPI).
  - **BBTech Driver Manager (Laptop Inspection Tool)**: Documented Python 3.12 / PySide6 architecture, Inno Setup installer + portable single EXE (v1.0.0), 98 tests, device classification via PCI `VEN_`/`DEV_`, official OEM allow-lists (Lenovo, Dell, HP, Windows Update), and Authenticode verification.
  - **ITMS (H001_TrackerApp)**: Documented 119 unit/workflow tests passed, Next.js 15.5 + Supabase, direct Laptop Tool ingestion API (`POST /api/devices/requests`) with review queue (Approve, Update Existing, Link Existing, Reject), barcode sticker printing integration, and automated asset tag allocation.
  - **RPOMS-AI**: Documented 247 test assertions passed, 35 compiled routes, PGlite in-process testing, cosmetic grading (Acceptable, Not acceptable, Unclear) with photo quality gate and deterministic rules (observation-only contract, no hallucinated scores).
  - **ERTH Homepage**: Documented production homepage build on Vite and complete Next.js 16 + React 19 + TypeScript rebuild with 21 section components, Schema.org Organization/RecyclingCenter JSON-LD, axe-core 0 violations.
  - **Site-Wide Synchronization**: Updated `about.ts`, `experience.ts`, `skills.ts`, `faq.ts`, and `cv.ts` to keep statistics, technology stacks, and operational achievements aligned.
- **Authenticity-Preserving Confidentiality Architecture**: Refined confidentiality projection to retain real, authentic software project names, acronyms, and marks (**RPOMS**, **RPOMS Print Engine**, **RPOMS AI**, **ITMS**) directly under authentic slugs (`/work/rpoms`, `/work/rpoms-print-engine`, `/work/rpoms-ai`, `/work/itms`), eliminating artificial acronyms (EDOMS, AIMS) that harm engineering trust.
  - Authentic software IP, codebase metrics (65,000+ LOC, 2,388 tests), and project marks/logos remain proudly visible to public visitors.
  - Business confidentiality remains strictly enforced: client identities (**Maxis**, **ERTH**) and employer corporate entities (**Blue Bee Technologies / BBTech**) are 100% anonymized across all projects, case studies, experience records, 173 blog posts, structured data, and URLs.
  - Legacy/temporary aliases (`/work/enterprise-device-operations`, etc.) 308-redirect back to authentic project routes.

## 2026-11-05

### Added
- **Confidentiality & Anonymization Engine**: Complete, context-aware projection system for protecting business, client, employer, and confidential hardware identities across public visitors while keeping private records intact.
  - Public projection engine (`src/lib/confidentiality/projector.ts`) sanitizing all 15 projects, 173 blog articles, professional experience entries, SEO schemas, JSON-LD, and FAQs.
  - Mapped RPOMS to `Enterprise Device Operations Management System (EDOMS)` with public slug `/work/enterprise-device-operations` and 308 permanent redirects for legacy paths.
  - Anonymized ERTH to "Malaysia's No. 1 E-Waste Recycling Company", Blue Bee Technologies to "Established Malaysian technology company", and Maxis to "Leading Malaysian telecommunications provider".
  - Context-aware technical brand preservation: preserved generic networking protocols (UPnP, CSTECGI, SNMP) and hardware vendors (Huawei, TP-Link, Kaon) in educational articles while stripping confidential employer relationships and enterprise models.
  - Protected media isolation: confidential screenshots moved from `public/` to `private/media/` and served exclusively via authenticated streaming endpoint `/api/media/[...path]` with `Cache-Control: private, no-store`.
  - Approval-based access system: `/access` request form, 1-click email approvals (`/api/access/decision`), HMAC-SHA256 magic links (`/access/verify`), and admin dashboard (`/admin/access-requests`) with instant session revocation and audit logging.
  - Access status banner in header (`src/components/access/access-status-indicator.tsx`) adhering strictly to the existing design system.

## 2026-10-27

### Changed
- **Favicon & app icons**: Replaced the previous text-based favicon with the
  official Electric TIR monogram logo (white 'T' and 'R', sky blue / cyan
  `#22C7F2` 'I' with electric diagonal slash, centered on dark charcoal
  `#101820` rounded squircle background). Recreated as a crisp vector SVG
  (`src/app/icon.svg`), multi-resolution ICO (`src/app/favicon.ico`), Apple
  Touch Icon (`src/app/apple-icon.png`), and static web fallbacks in `public/`.
  Removed the outdated generator `src/app/icon.tsx`.

## 2026-10-20

### Added
- **Six articles dated 2026-10-20** (167 -> 173), written from the October
  release notes, changelogs and commit history of RPOMS, the Print Engine and
  the Laptop Inspection Tool: the RPOMS link (BroadcastChannel, COOP,
  window.opener), refusing runtime DDL on production, partial unique indexes
  for duplicate scans, sorting on the indexed column at 250,000 routers,
  Google sign-in with server-side PKCE and per-service grants, and
  official-source-only driver installation. Registered in
  `content-planning/blog-database.json` (FSE-35..38, POS-34, ITS-16).
- **BBTech Laptop Inspection Tool** (`/work/bbtech-laptop-inspection-tool`,
  secondary): Python and PySide6 driver inspection and official-source repair
  tool, written up from its repository docs and test suite (98 tests, v1.0.0
  installer and portable EXE). Linked from the BBTech experience entry and the
  systems capability. Mark from the project's own `assets/logo.png`, with a
  dark-theme variant.
- **RPOMS case study, October 2026 section**: the 12 October production
  release, the historical router archive, and the Refining and Printing
  workstation, Google sign-in with per-service access and Registry hardening
  released on 20 October with a handover package of five schema-only
  migrations. Status table, roadmap and the home-card fact (1,637 tests)
  updated.
- **RPOMS Print Engine**: RPOMS link (engine tab answers label requests from
  allow-listed RPOMS origins), gated deploys and approved migrations, second
  hostname, 320 app and 42 backend tests; production commit 9d46377 of
  19 October confirmed from the live health endpoint.
- **ERTH Router Retest & Distribution** is now listed in the RPOMS ecosystem
  (and links back to RPOMS), as a related system on its own database.

### Changed
- **ITMS**: the printing integration is recorded as merged and deployed on
  4 October 2026 (commit 0f67de6) everywhere on the page; the status table,
  note and roadmap no longer say it is on a branch.
- **Marks** for BBTech Laptop Tool, ERTH Router Retest & Distribution and
  DriveKeep (`public/images/*-mark.{png,svg}`), taken from each project's own
  branding assets, so their cards no longer fall back to a text wordmark.

### Changed
- **WiFi Router Diagnostic Tool is hidden** for now: a `hidden` flag on
  `Project` keeps an entry out of the exported `projects` list, so it has no
  card, route or sitemap entry. The write-up stays in `content/projects.ts`
  and the flag can be removed when it is ready to show. The one article that
  linked to its page now names the tool without a link.
- **Homepage featured blocks** always show the project mark. ResearchForge
  previously showed its analysis screenshot there while ERTH and the other
  featured projects showed a logo; the screenshot still appears on
  `/work/researchforge` and in the `/work` list (`sections/featured-work.tsx`).

## 2026-10-13 (comprehensive engineering & portfolio update)

### Added
- **5 new project case studies** added to `/work`:
  - **BBTech Laptop Tool** (`/work/bbtech-laptop-tool`): Portable .NET 8 WPF utility extracting immutable SMBIOS hardware serials, battery health, and encrypted on-device QC histories; 685 automated unit tests.
  - **WiFi Router Diagnostic Tool** (`/work/router-diagnostic`): Automated network recovery and multi-vendor LAN serial extraction across Kaon, Huawei, and TP-Link; 84 verified assertions (v2.6.0). Authored by Bijoy Shariar; operational testing and diagnostic contributions by Rukon.
  - **ERTH Router Retest & Distribution** (`/work/erth-router-distribution`): Floor operations Next.js 15 app tracking multi-tiered router cleaning quotas (L1–L4) and cleaner productivity points; dedicated PostgreSQL database and Google OIDC PKCE.
  - **Startup Research Hub** (`/work/startup-research-hub`): Zero-dependency single-file 238 KB market intelligence platform analyzing 100 Malaysian YC business models and a 50-company AI financial watchlist.
  - **LinkNest** (`/work/link-nest`): Multi-tenant digital profile SaaS with 1 Super + 5 Standard link hierarchy, privacy-preserving contact broker, WhatsApp presets (+60, +880), and Supabase RLS.
- **6 new technical deep dive articles** added to `/blog` (161 -> 167 total):
  - `supabase-connection-pool-exhaustion-supavisor-production` (Incident postmortem INC-2026-10-11-01)
  - `swiftdata-local-first-outbox-sync-engine` (SpenDrop iOS 0.240 ms local-first outbox sync)
  - `hardware-identity-vs-generated-stock-prefixes-refurbishment` (ITMS vs SMBIOS hardware identity audit)
  - `excluding-damaged-monitor-strip-windows-appbar-api` (WorkAreaGuard Win32 SHAppBarMessage margin reservation)
  - `lan-serial-number-extraction-across-router-vendors` (Router Diagnostic v2.6.0 UPnP/CSTECGI/SNMP)
  - `offline-receipt-ocr-on-android-with-ml-kit` (SpenDrop Android ML Kit coroutine OCR)

- **Organic Search & Keyword Strategy**: Created master strategy specification (`docs/KEYWORD_STRATEGY.md`) establishing query-to-URL mappings, search intent clustering (Supabase, SwiftData, Win32 AppBar, reverse logistics, ML Kit OCR, and APAC recruiter intent), and SERP competitive positioning.
- **Next.js Root Error Boundary**: Implemented accessible, production-safe `src/app/error.tsx` preventing stack trace leaks while logging errors safely and offering one-click retry state recovery.

### Changed
- **Technical SEO & Crawl Budget**: Updated `src/app/robots.ts` to explicitly disallow `/api/` protecting crawl budget from internal endpoints.
- **Internal Entity Linking**: Fixed broken related post slugs, integrated the 5 newly added projects into `src/content/skills.ts` capabilities evidence, and cross-referenced `link-nest` and `erth-router-distribution` in operational articles.
- **Content Depth**: Expanded `src/content/posts/articles/offline-receipt-ocr-on-android-with-ml-kit.ts` to 605 words with EXIF rotation handling and integer-sen Room SQLite outbox transactions.
- **RPOMS**: role updated to **IT Systems & Operations Lead**; added October 2026 releases (multi-box delivery, paged history, refining scan-and-print workstation, INC-2026-10-11-01 connection pooler resolution).
- **ITMS**: updated attribution to reflect foundational Excel Stock Tracker contributions, base app by `devbbtech`, merged direct Print Engine integration and CSV export (commit `0f67de6`), and hardware identity audit.
- **SpenDrop**: updated to tri-platform parity (iOS, Android, Web), verified 0.240 ms save latency, 9,811 evaluation test cases, and Android local hardware APK status.
- **DriveKeep**: documented verified odometer OCR defect in `src/lib/ocr.ts` (`trip` regex keyword collision & ascending sort bias) and Idea-only status of live fuel-price updater.
- **ERTH**: role updated to **Figma UI/UX Designer and Website Developer** (Figma V2.3 prototype + static Vite build + Next.js 16 rebuild).
- **Experience**: updated BBTech entry with new project links and reconciled bullets.
- **Content Planning**: reconciled `content-planning/blog-database.json` with published statuses and registered topics.

## 2026-10-01 (technical knowledge base)

### Added
- 133 new articles (about 133,000 words) written from the repositories and
  documentation of the projects themselves, in eight clusters: RPOMS engineering
  (20) and operations (13), RPOMS Print Engine (14), RPOMS AI (18), ITMS and the
  Excel stock tracker (10), SpenDrop and DriveKeep (21), ResearchForge and
  rukon-link (25), web / SEO / infrastructure (12). Every article has an SEO
  title, description, tags, related projects and related posts; 403 internal
  body links connect articles to each other and to the case studies.
- Scheduled publishing. An article's `date` is its publication date and is
  never back-dated: `publishedPosts()` hides future-dated articles from every
  listing, route, feed and sitemap until that day (Malaysia time), and the
  blog and work routes revalidate hourly to release them. 12 new articles were
  published on 2026-10-01 and, at the owner's request, the other 121 on
  2026-10-02 (dated the day they went live, not back-dated). The gate remains
  for future articles.

### Changed
- RPOMS case study and two articles: write-locked modules show an
  under-development notice in production (verified in the code), rather than
  "rendering live data".
- The Web Bluetooth article gained a dated update (backend, deployment, tests).
- The RPOMS AI article now lists `rpoms-ai` as its project.

### Not published (owner's decision)
- An article on working with an AI coding assistant, which would disclose the
  AI co-author trailers in the repositories.

## 2026-10-01

Content and SEO audit against the current state of every project repository.
No component, layout, style or route code changed.

### Added
- **RPOMS AI** (`/work/rpoms-ai`): photo inspection where a self-hosted vision
  model observes and a deterministic rule engine decides. Honest status: deployed,
  no model active in production, not yet used on line photos. RPOMS ecosystem now
  links to it.
- **rukon-link** (`/work/rukon-link`): QR link hub with gated contact details,
  first-party analytics and an admin panel. Built, not yet deployed.

### Changed
- **RPOMS**: staging line released to production on 28 Sep 2026; 958 tests
  (66 files, 17 on PGlite), ~61,400 lines; new router-model configuration
  section and the Supabase pooler incident; status, roadmap and facts updated.
- **RPOMS Print Engine**: deployed at print.rukon.dev (Ubuntu, nginx, systemd,
  PostgreSQL); 218 app + 26 backend tests; device-label module and print relay;
  ITMS print integration (branch, not merged); hidden-tab timer fix; admin role
  gating, rate limiting and audit log no longer listed as gaps.
- **ERTH**: link now points to the deployed build (erth-homepage.vercel.app) and
  the public source; TypeScript work described as the verified local Next.js
  rebuild (not deployed) rather than a team migration.
- **DriveKeep**: web app is deployed on Vercel (was "not deployed"); not linked
  because it has no sign-in.
- **SpenDrop**: version 1.4.0 (splits, money in/out, versioned schema, optional
  Supabase backup); 274/274 in-app checks and 6/6 UI tests.
- Experience, About and capability copy updated to match; RPOMS AI article
  corrected (it mixed figures from the 20 and 22 Sep evaluation runs).

### SEO
- Homepage `<title>` from `site.seoTitle` (role line and share image unchanged);
  shorter, keyword-accurate meta description.
- Person JSON-LD: `worksFor`, and `knowsAbout` extended to the current stack.
- Case-study meta descriptions rewritten; `/work` description lists the new work.

### Second pass (same day): live verification and authorship
- RPOMS: production health endpoint confirms the Supabase transaction pooler;
  the incident fix is recorded as done and removed from the roadmap.
- rukon-link: live at link.rukon.dev; status and link updated.
- DriveKeep: live web app linked.
- SpenDrop: Payment Channel / Funding Account separation, reconciliation,
  five-tab layout, learned categories and Apple Pay App Intent documented;
  unsupported "16 providers" and live-RLS wording corrected.
- ERTH: design authorship, Figma and team claims removed across the project
  entry, About, Experience, FAQ, capabilities, categories and four articles;
  ERTH's own ranking and JAS claims now attributed to ERTH. Role is
  "Web Developer" building from the client-approved design file.

### Third pass (same day): ITMS
- Added **ITMS** (`/work/itms`) as one project covering its phases: the Excel
  workflow I worked on, the web application built by another BBTech developer,
  my ongoing troubleshooting and maintenance, and the Print Engine integration
  (branch, not merged). Custom confidentiality notice states the authorship.
- Print Engine: ITMS named and linked (related-systems panel, relay section,
  status row); stated as my independent project and why the device-label
  module was built. Experience gains an ITMS bullet.
- ITMS Excel phase now described from the BBTech Stock Tracker workbook
  itself (versioned change history June 2025 to January 2026, live 1 July
  2025, SKU formulas, VBA status log and Update macro, user guide, NIIMBOT
  printing) and its weekly operational submission. The workbook is not shown
  (operational data and colleagues' names).
- SpenDrop: older in-app test screenshot caption dated (48 checks then, 274 now).
- Homepage: the full-width RPOMS dashboard screenshot under the flagship block
  was removed at the owner's request (only that instance; it remains on
  `/work`, the RPOMS overview and the case study).
- Skills: ITMS added as evidence for systems work; Excel / VBA automation added
  to the supporting tier.

### Technical
- Verified: `tsc`, lint, `next build`.

## 2026-09-26

### Technical
- Added the permanent documentation baseline: `docs/PROJECT_SPEC.md`,
  `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `COMPONENT_MAP.md`, `FEATURES.md` and
  this changelog; maintenance workflow added to `AGENTS.md`.

## 2026-09-25

### Added
- Full, evidence-based case studies with real screenshots and diagrams for
  RPOMS (synthetic demo data), ResearchForge, DriveKeep and SpenDrop.
- DriveKeep and SpenDrop as full projects (previously "upcoming"); new
  "Personal Project" badge.
- Case-study features: wide figures, click-to-full-size images, related-systems
  band, roadmap ("What's next"), source links, per-project confidentiality notice.
- Project `previewFigure` (overview screenshot and card thumbnails), `facts`
  (verified figures on homepage cards) and `shareImage` (per-project OG/Twitter image).
- "Native iOS" capability; "Live: ResearchForge" hero fact.

### Changed
- Hero portrait now rests at a soft glimpse instead of fully hidden.
- ResearchForge promoted to a featured project.
- Hero statement and homepage meta description (now ~170 characters).
- Project overview meta descriptions use the one-line value proposition.
- RPOMS figures corrected across `about.ts`, `experience.ts` and `faq.ts`.

### Fixed
- Links to private repositories now point to the GitHub profile (no visitor 404s).

### Removed
- "LMS Platform" upcoming entry: no repository or code backs it.
- TanStack Table and React Hook Form from the stack list (no project uses them).

### Technical
- Commit `ac88d39`. Verified: `tsc`, lint, build (90 pages), browser audit of
  15 pages at 390 / 834 / 1440 px, 102 links checked.

## 2026-09-25 (earlier)
- Two-tier project flow (HR overview → full case study) with category filtering
  (`a88c0a0`); RPOMS Print Engine case study (`e9af774`); ERTH role correction;
  CV contact release fix (`dbbde9a`).

## 2026-09-24
- Homepage simplified: tiered featured work replaced the grid; process,
  education and FAQ sections removed. Blog categories folded into six, with
  permanent redirects. Live GitHub contribution heatmap.

## 2026-09-06
- Content repositioned around IT Systems & Operations, Web and Software;
  verified project content; ResearchForge scope; CV put behind a request-access gate.

## 2026-09-02
- UI polish: viewport spacing, typography, container max-width overrides.

## 2026-08-25
- Initial portfolio build.

---

### Entry template

```
## YYYY-MM-DD

### Added
- ...
### Changed
- ...
### Fixed
- ...
### Technical
- ...
```
