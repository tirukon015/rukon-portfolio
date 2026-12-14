# rukon.dev

Portfolio and blog for **Touhidul Islam Rukon** — IT Systems & Operations Lead · Web Developer · Software Specialist.

Live: **[www.rukon.dev](https://www.rukon.dev)**

**Maintaining this site?** Start with `docs/`: [PROJECT_SPEC](docs/PROJECT_SPEC.md)
(what it does, what must not change), [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md),
[ARCHITECTURE](docs/ARCHITECTURE.md), [COMPONENT_MAP](docs/COMPONENT_MAP.md)
(where things live), [FEATURES](docs/FEATURES.md) and [CHANGELOG](docs/CHANGELOG.md).
The change workflow is in `AGENTS.md`.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, TypeScript, Tailwind CSS v4 |
| Theming | `next-themes`, `data-theme` on `:root`, dark is the foundation |
| Mail | Resend, via `/api/contact` |
| Hosting | Vercel |

No CMS. All content is typed data in `src/content/`.

---

## Layout

```
src/app/          routes
src/components/   layout, section and ui components
src/content/      all site copy, as typed data
src/lib/          hooks, and seo.ts
```

**Routes** (pages are under their language, `/en/work`; `/` picks one): `/` · `/work` · `/work/[slug]` · `/blog` · `/blog/[slug]` · `/blog/category/[slug]` · `/cv` · `/api/contact` · `/api/cv/*`

The homepage is the one route that is not fully static: it revalidates hourly because it renders the live GitHub contribution calendar.
Plus generated `robots.txt`, `sitemap.xml`, `icon` and `opengraph-image`.

---

## Content model

| File | Holds |
| --- | --- |
| `site.ts` | Name, role, statement, links, nav |
| `projects.ts` | Case studies, in display order |
| `posts/` | Blog: `types.ts` is the content model, `index.ts` the list and helpers, one file per article under `posts/articles/` |
| `experience.ts` · `education.ts` | Roles, study, certifications |
| `skills.ts` | Capabilities, and the tiered stack |
| `about.ts` · `faq.ts` · `process.ts` · `categories.ts` | Everything else |

### Things worth knowing before editing

**Project order is array order.** `projects.ts` drives the homepage Selected Work section, `/work`, the sitemap and the cross-links on each case study. Reorder the array and all of them follow.

**`summary` is the card.** It appears on project cards and at the top of the case study, so keep it compact. Depth belongs in `sections`.

**Articles are one file each, and a section body is a list of blocks.** A plain string is a paragraph; `list`, `code`, `callout`, `flow`, `image` and `table` blocks cover the rest (see `src/content/posts/types.ts`). Inside a paragraph, list item or callout, `[label](href)` is a link and backticks are inline code; nothing else is interpreted. Add an article by creating `src/content/posts/articles/<slug>.ts` and importing it in `src/content/posts/index.ts`. An article's `date` is its publication date and is never back-dated: one dated in the future stays hidden from every listing, route, feed and sitemap until that day (`publishedPosts()`), and the blog routes revalidate hourly to release it. A body link may only point to an article published on or before the linking article's own date. Six categories back `/blog/category/[slug]`; the earlier six redirect permanently from `next.config.ts`, as does one merged article. The blog also serves `/feed.xml` and a per-article share image at `/blog/<slug>/opengraph-image`. Editorial planning notes that used to live inline are in `content-planning/existing-posts-editorial.json` so they do not ship.

**Honesty fields are load-bearing.** `status` marks each capability `implemented` / `available` / `not-connected`, `limitations` states what a project does not do, and a section's `note` qualifies a claim in place. They exist so a case study can be specific without overclaiming. Use them rather than softening the prose.

**`canonicalHost`, not `domain`.** The apex 308-redirects to `www`, so every absolute URL is built from `site.canonicalHost` via `src/lib/seo.ts`. `site.domain` is display text only.

**The CV page is public; three fields are not.** `/cv` renders the whole CV from `src/content/cv.ts`. Email, phone and address are absent from that file by design, because it ships in the client bundle. They come from `/api/cv/contact`, which checks the same grant as the document route, so one form submission releases all three at once and unlocks the download.

**The real CV PDF is not in this repository, and must not be.** This repository is public, so a committed PDF is a published PDF whatever directory it sits in — `private/` only means "not served as a static asset by Next". `private/` is git-ignored and holds the local development copy only; production reads the document from a private PostgreSQL table, uploaded by the owner in the admin dashboard. See `src/lib/cv-access/document.ts` and `docs/SECURITY.md` (which also records the history rewrite of 2026-12-09 that removed the file from earlier commits).

**Known and accepted: the email is public elsewhere.** The footer and the Contact section both publish `site.email` deliberately, and that is intentional. The CV page still gates Email Address alongside Phone and Address, so the three fields behave consistently there, but gating it on `/cv` does **not** make the address globally confidential — anyone can read it from any other page. It has been removed from the Person JSON-LD, because metadata is a different matter from a visible contact link. Phone and address appear nowhere else on the site, so those two are genuinely protected.

**The CV is not a static file.** It is stored in the database, so the document has no static URL. `/api/cv/document` is the only way to reach it and it verifies a server-signed grant cookie first. The three CV buttons link to `/cv`, never to the file. See `src/lib/cv-access/` for the service abstraction and `docs/DATABASE.md` for storage.

**`image.srcDark`.** Some supplied logos ship on an opaque background, which makes one file wrong in one theme. Set `srcDark` and `ProjectMark` renders both, with CSS choosing, so the correct one paints on the first frame.

---

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```

## Environment

| Variable | Required for | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | `/api/contact` | Via the Resend Vercel integration. Without it the form returns a clear error rather than a false success. |
| `CV_CONTACT_EMAIL`, `CV_CONTACT_PHONE`, `CV_CONTACT_ADDRESS` | `/api/cv/contact` | The three gated CV fields. Kept out of source because this repository is public. All three or none: a partial set returns 503 rather than revealing some fields and failing the rest. |
| `CV_DOCUMENT_URL` | `/api/cv/document` | Where the real CV PDF is fetched from. **Required in production** — the PDF is not in this repository. Any private, authenticated URL: a Vercel Blob private URL, a Supabase signed URL, or similar. Read server-side only and never sent to a browser. Without it the route returns 503. |
| `CV_DOCUMENT_TOKEN` | `/api/cv/document` | Optional bearer token for `CV_DOCUMENT_URL`, when the storage provider needs one. |
| `CV_ACCESS_SECRET` | `/api/cv/*` | Signs the CV access grant. **Required in production** — without it the request route returns 503 rather than issuing a grant it cannot verify. In development a per-process random secret is used, so no setup is needed locally. Any random string of 16+ characters. |
| `ACCESS_SECRET` | `/access`, `/api/access/*` | Signs portfolio-access decision links, magic links and visitor sessions. **Required in production**, 32+ characters (`openssl rand -hex 32`). Without it access requests and approvals return 503 and no session verifies. Random per process in development. |
| `ADMIN_SECRET` | `/admin/access-requests` | Signs the admin session cookie. **Required in production**, 32+ characters, different from every other secret. Without it admin sign-in returns 503. |
| `ADMIN_PASSWORD` | `/api/admin/login` | The admin password, 12+ characters. **Required wherever the dashboard is used**, including locally. There is no default: without it admin sign-in returns 503. |
| `GITHUB_TOKEN` | Homepage contribution calendar | **Required for the calendar.** A personal access token for the account the calendar belongs to; `read:user` (classic) or a fine-grained token with no repository permissions is enough, because only the contribution calendar is queried, via `viewer`. Private activity is counted in the totals when the GitHub profile setting to show it is on; no repository or commit data is ever requested. Read server-side only, in `src/lib/github/contributions.ts`, and cached for an hour. Without it the panel shows an unavailable state rather than any substitute data. |

---

## Featured work

- **[RPOMS](https://www.rukon.dev/en/work/rpoms)** — WMS/ERP-style operational system running a live router-refurbishment line. Case study with screenshots on synthetic demo data.
- **[RPOMS Print Engine](https://www.rukon.dev/en/work/rpoms-print-engine)** — browser-to-printer label workstation over Web Bluetooth, deployed on a self-hosted Ubuntu server.
- **[ERTH](https://www.rukon.dev/en/work/e-waste-circularity-platform)** — production homepage for a Malaysian e-waste service. Deployed on Vercel; Next.js/TypeScript rebuild in progress.
- **[ResearchForge](https://www.rukon.dev/en/work/researchforge)** — deployed AI research paper assistant. University project, taken from planning documents to a maintained deployment.
- **[RPOMS AI](https://www.rukon.dev/en/work/rpoms-ai)** — photo inspection: a vision model observes, deterministic rules decide. Deployed; no model active yet.
- **[ITMS](https://www.rukon.dev/en/work/itms)** — BBTech inventory system: Excel workflow → web app (built by another developer) → maintenance and Print Engine integration.
- **[DriveKeep](https://www.rukon.dev/en/work/drivekeep)** and **[SpenDrop](https://www.rukon.dev/en/work/spendrop)** — personal web and native iOS products (DriveKeep web on Vercel; SpenDrop not published).
- **[rukon-link](https://www.rukon.dev/en/work/rukon-link)** — QR link hub with gated contact details and first-party analytics (not yet deployed).

Full list and status: `src/content/projects.ts` and `docs/FEATURES.md`.
