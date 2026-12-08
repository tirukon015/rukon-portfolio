# SEO and functionality audit, 2026-12-08

Scope: every public route, every interactive feature and every API route of
rukon.dev, on the `seo/technical-phase-1` branch. "Before" figures are the
production site on 2026-12-08; "after" figures are a local production build of
this branch. Nothing here was merged or deployed.

## 1. What the site is

Next.js 16 App Router, React 19, Tailwind 4. Content is TypeScript data in
`src/content`, not a database. One root layout. No site search and no tag
pages exist (tags are labels on articles).

| Area | Routes |
|---|---|
| Pages | `/`, `/work`, `/work/<slug>`, `/work/<slug>/case-study`, `/blog`, `/blog/page/<n>`, `/blog/category/<slug>`, `/blog/<slug>`, `/cv`, `/access`, `/admin/access-requests` |
| Files | `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt`, `/llms-full.txt`, `/index.md`, Open Graph images |
| API | `/api/contact`, `/api/cv/request-access`, `/api/cv/document`, `/api/cv/contact`, `/api/access/request`, `/api/access/decision`, `/api/access/logout`, `/access/verify`, `/api/admin/login`, `/api/admin/logout`, `/api/admin/requests/<id>/action`, `/api/media/<path>` |

## 2. Feature inventory and how each was tested

| Feature | Tested by | Result |
|---|---|---|
| All 229 pages load, desktop and mobile, no console error, no failed request, no broken image | `check:browser` | pass |
| Status, canonical, one `h1`, metadata, structured data, internal links, feed | `check:site` | pass |
| Header and footer navigation, project links (client-side, no reload) | `check:browser` | pass |
| Mobile menu opens, navigates, closes | `check:browser` | pass |
| Theme toggle: switches, survives reload, carries to the next page | `check:browser` (new) | pass |
| Keyboard: tab order reaches controls, every stop shows focus | `check:browser` (new) | pass |
| Work filter | `check:browser` | pass |
| Blog listing, pagination, categories, related articles | `check:site`, `audit:articles` | pass |
| Redirects (old URLs, aliases, trailing slash): one hop, target answers 200 | `check:functions` (new) | pass |
| 404 pages: status 404, `noindex`, no canonical | `check:functions` (new) | pass |
| Contact form: every validation refusal | `check:functions` (new) | pass |
| CV gate: document and contact details refused without, or with a forged, grant | `check:functions` (new) | pass |
| Access request form: validation; magic link refuses a missing or forged token | `check:functions` (new) | pass |
| Admin: wrong password gets no session; actions refused without or with a forged session; the page shows only the login form | `check:functions` (new) | pass |
| Private media: refused without a session | `check:functions` (new) | pass |
| Security headers | `check:functions` (new) | pass |
| No confidential name in public output | `npm test`, `check:site` | pass |
| Accessibility (axe, WCAG 2 A and AA, serious and critical) | `check:browser` | pass |
| Horizontal overflow at 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920 px | `check:browser` | pass |
| External links (7 unique) | one-off crawl | all answer |

### Not tested here, and why

| Feature | Why | How to test by hand |
|---|---|---|
| Contact form delivery | needs the email provider key; a real send would email the owner | submit the form on a preview deployment |
| CV request and document download | a valid request writes a record and sends email | request access on a preview deployment, then open the document |
| Access approval, magic link sign-in, unlocked pages | needs the signing secret and a real approval | request access, approve from the email, follow the link |
| Admin sign-in, approve, reject, revoke | needs the admin password | sign in at `/admin/access-requests` |
| Google Analytics | not on this branch (separate pull request) | GA4 Realtime after that pull request is live |
| Screen reader behaviour | automated checks cover roles and names, not the spoken result | NVDA or VoiceOver on the homepage and one article |

## 3. SEO findings

| Finding | Before | After |
|---|---|---|
| Sitemap URLs | 231 (2 not HTML) | 229, all HTML, all 200 |
| Titles over 60 characters | 202 | 17 |
| Descriptions over 160 characters | 27 | 13 |
| Descriptions cut mid-sentence or mid-word | 13 | 0 |
| Duplicate titles or descriptions | 0 | 0 |
| Missing or mismatched canonical | 0 | 0 |
| 404 page canonical | the homepage | none |
| `/access` | disallowed and noindex (noindex unreadable) | crawlable, noindex |
| `lastmod` | newest article's date on every URL | only where a date is recorded |
| Articles under 500 words | 21 | 10 |
| Articles with no in-body link | 21 | 2 |
| Question headings | 79 | 121 |

Structured data in use: Person, WebSite, ProfilePage (homepage),
BlogPosting, TechArticle (case studies), CreativeWork (projects),
BreadcrumbList, CollectionPage, FAQPage (only where an article has two or more
question headings with prose answers). No Organization node: the employer is
confidential, so none is named. No SoftwareApplication node: the project pages
describe work, not downloadable products.

## 4. Performance

Production, mobile profile (4x CPU slowdown), median of three: LCP 1.7 to
2.2 s, CLS 0, total blocking time 166 to 1,591 ms (highest on `/blog` and
`/`), about 150 to 160 kB of JavaScript, 52 kB of fonts.

Local build of this branch, same profile: LCP about 1.1 to 1.2 s, CLS 0,
blocking time 97 to 212 ms. A local run has no network, so this is not a
before-and-after comparison. INP was not measured (it needs real
interactions in the field). No field data is available yet.

Changed on this branch: only the visible theme's hero portrait is fetched up
front, and structured data points at an 800 px portrait.

## 5. Known limitations

- Sections 3 and 4 were measured before public pages became static. Since
  then public pages are prerendered and sent with `s-maxage`; a request that
  carries a session cookie is answered from a separate, uncached tree
  (ARCHITECTURE §3). A new page needs a file in both trees.
- Rate limiting of admin sign-in is held in memory, so it is per server
  instance. Access requests are stored in a JSON file, which does not persist
  across serverless instances. Magic and decision links can be reused until
  they expire or the request is revoked.
- The contact form has no rate limit. It can only send to the owner, so the
  exposure is inbox noise and provider quota, not relaying.
- Authentication needs `ACCESS_SECRET`, `ADMIN_SECRET`, `ADMIN_PASSWORD` and
  `CV_ACCESS_SECRET` in the environment. Without them the affected feature
  answers 503 instead of falling back to a default.
- No Content-Security-Policy (see the note in `next.config.ts`).
- Sixteen article titles of 61 to 69 characters and the 72-character homepage
  title; thirteen descriptions over 160 characters (homepage, `/work`, blog
  listings, one category and a few case studies).
- Project thumbnails on `/work` have empty alt text. Each sits in a card
  that names the project, so this is deliberate, not missing.
- A page that calls `notFound()` answers 404 with a client-rendered body.
- Indexing itself cannot be verified from the repository. A URL in the
  sitemap is not an indexed URL; see `docs/SEARCH_CONSOLE.md`.

## 6. Commands

```
npm run typecheck
npm run lint
npm test
npm run audit:articles
npm run build
npx next start -p 3100
npm run check:site
npm run check:functions
npm run check:browser
```
