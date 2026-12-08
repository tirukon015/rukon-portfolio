# Production readiness report, 2026-12-08

Statuses: PASS, FAIL, NEEDS MANUAL ACTION, NOT VERIFIED. Everything marked
PASS was run and observed; nothing is inferred from a merge or a build.

## 1. Merge status

| Pull request | Status |
|---|---|
| #10 Google Analytics 4 | merged |
| #11 Authentication secrets | merged |
| #12 Technical SEO and content | merged |
| #13 Static rendering and caching | merged |

They were merged as one tree through #13, whose branch contained the other
three. That tree is the one the whole test suite ran on; the three were never
deployed separately in an untested combination.

## 2. Main and deployment

| Item | Value | Status |
|---|---|---|
| `main` | `ae0b1ee` | PASS |
| CI on `main` (typecheck, lint, tests, article audit, build, site, functional and browser checks) | run 48028657123 | PASS |
| Production deployment | GitHub deployment 8374037594, commit `ae0b1ee`, state success | PASS |
| Domain serves the new build | `www.rukon.dev` shows the new 404, sitemap, cache headers and tag | PASS |
| `rukon.dev` and `http://` | 308 to `https://www.rukon.dev/` | PASS |

## 3. Environment variables

The Vercel CLI was not signed in, so names and scopes could not be listed.
Presence was inferred from how production behaves; no value was read.

| Variable | Evidence | Status |
|---|---|---|
| `NEXT_PUBLIC_GA_ID` | the page loads the tag for `G-QVREJM3Q1C` | PASS |
| `ACCESS_SECRET` | a forged decision link is refused with 403, not 503 | PASS |
| `CV_ACCESS_SECRET` | a CV request is granted and the document is served | PASS |
| `ADMIN_PASSWORD`, `ADMIN_SECRET` | sign-in answers 503 "not available on this deployment" | FAIL |
| Scopes (Production only, not Preview) | not visible without Vercel access | NOT VERIFIED |

Admin sign-in is switched off because one of the two admin variables is
absent from Production, shorter than its minimum (`ADMIN_PASSWORD` 12,
`ADMIN_SECRET` 32) or equal to a retired default. See section 14.

## 4. Authentication

On a local production build of the released tree with throwaway secrets
(41 checks, all passed):

- correct password signs in; wrong password gets 401 and no cookie;
- six failures from one address are answered 429, and stay refused;
- session cookies are `HttpOnly`, `Secure`, `SameSite=lax` with a lifetime;
- forged, tampered and expired admin sessions are refused;
- request, approval, magic link, authorized pages, revocation (takes effect
  at once, and the old link stops working), rejection, sign-out;
- CV grant issued, document served, an extended expiry breaks the signature.

On production: every refusal passes (130 functional checks). Sign-in with the
real password, approval and the magic link could not be exercised: FAIL for
sign-in (section 3), NOT VERIFIED for the rest until it is fixed.

## 5. Google Analytics 4

| Check (production, real browser, hits intercepted before leaving) | Status |
|---|---|
| One tag request, one script element | PASS |
| One `page_view` per navigation: load, two client navigations, back, reload | PASS |
| No `page_view` on a hash change | PASS |
| No tag under `/admin` | PASS |
| No tag for an admin or authorized session | PASS locally; on production only with a forged cookie |
| Page titles sent are public titles | PASS |
| Hits arrive in the GA4 Realtime report | NOT VERIFIED (needs the Google account) |

## 6. Technical SEO (production)

| Check | Status |
|---|---|
| 229 sitemap URLs, all 200, none private | PASS |
| Canonical on every page equals its URL; none on the 404 page | PASS |
| 404 answers 404 with `noindex` | PASS |
| robots.txt: `/api/`, `/admin`, `/access/verify` disallowed | PASS |
| `X-Robots-Tag: noindex` on admin and API responses | PASS |
| Titles, descriptions, Open Graph, Twitter card, one `h1`, structured data parses | PASS (`check:site`) |
| Redirects one hop, trailing slash removed | PASS |
| `/llms.txt` links are all sitemap URLs | PASS |
| Indexed by Google | NOT VERIFIED |

## 7. Performance

| Measure | Before | After | Status |
|---|---|---|---|
| Time to first byte, `/` | 0.52 s | 0.08 s | PASS |
| Time to first byte, `/blog` | 0.36 s | 0.06 s | PASS |
| Cache | `private, no-store`, always MISS | edge cache HIT or PRERENDER | PASS |
| CLS (local lab) | 0 | 0 | PASS |
| LCP (local lab, mobile, 4x CPU) | 1.7 to 2.2 s on production | about 1.1 to 1.4 s locally | not comparable |
| Total blocking time with the Google tag (local lab, mobile, 4x CPU) | 97 to 212 ms without the tag | 370 to 1,540 ms with it | see below |
| INP, field Core Web Vitals | | | NOT VERIFIED (no field data yet) |

The Google tag adds about 200 kB of script and most of the blocking time on a
throttled phone. It is the largest remaining performance cost. A lab run on
production itself was not repeated, to avoid sending test visits to the
analytics property.

## 8. Static rendering and caching

| Check | Status |
|---|---|
| Public pages prerendered (static or hourly revalidation) | PASS |
| A request with a session cookie gets `private, no-store` and is never a cache hit | PASS |
| An anonymous request right after it is still the public page from cache | PASS |
| `/private/*` answers 404 to everyone | PASS |
| Admin page and API responses are not cached | PASS |
| A valid session shows the authorized page, uncached, without analytics | PASS locally |

## 9. Functionality

| Suite | Where | Result |
|---|---|---|
| `npm run typecheck`, `npm run lint` | local, CI | PASS |
| `npm test` | local, CI | 91 + 145 passed, 0 failed |
| `npm run audit:articles` | local, CI | 0 errors |
| `npm run build` | local, CI | PASS |
| `npm run check:site` | local, CI, production | PASS, 229 pages |
| `npm run check:functions` | local with and without secrets, CI, production | 130 passed, 0 failed |
| `npm run check:browser` (229 pages on desktop and mobile, 11 widths, menus, theme, keyboard, axe) | local, CI | PASS |
| End-to-end authentication | local | 41 passed, 0 failed |

Not run against production: the full browser crawl (it would record several
hundred test visits in analytics) and a real contact-form send.

## 10. Security

| Finding | Status |
|---|---|
| No fallback password or signing secret in the code | PASS |
| No secret in the release diff; only `.env.example` is tracked | PASS |
| Security headers present; `X-Powered-By` removed | PASS |
| The CV PDF is committed to this public repository (`private/cv/`), so the gate on the site can be bypassed by anyone who looks there | FAIL, outside these pull requests |
| Contact form has no rate limit | open |
| No Content-Security-Policy | open |

## 11. Search Console

| Item | Status |
|---|---|
| Sitemap and robots.txt reachable | PASS |
| Property verification, sitemap processing, URL inspection, indexing | NEEDS MANUAL ACTION (`docs/SEARCH_CONSOLE.md` §4) |

## 12. Known limitations

- Access requests and the audit log are stored in a JSON file. On serverless
  hosting each instance has its own, short-lived copy, so a request made on
  one instance may not be visible on another or after a redeploy. The
  approval emails carry signed links, which is what makes the flow usable.
- The sign-in rate limit is held in memory, per instance.
- Magic and decision links work until they expire or the request is revoked.
- A new page needs a file in both route trees and an entry in `MIRRORED`.

## 13. Not verified

GA4 Realtime, Google indexing, field Core Web Vitals, the Vercel variable
scopes, contact-form delivery, and admin sign-in with the real password.

## 14. Manual actions

1. Vercel > Project > Settings > Environment Variables, Production: check
   that `ADMIN_PASSWORD` (12 or more characters) and `ADMIN_SECRET` (32 or
   more) both exist, are spelled exactly so, are enabled for Production, and
   are new values. Save, then Deployments > latest production > Redeploy.
   Sign in at `/admin/access-requests`.
2. Remove the CV PDF from the public repository, or accept that it is public.
   Deleting the file does not remove it from history.
3. Search Console: submit `https://www.rukon.dev/sitemap.xml`, inspect `/`,
   one project, one case study and one article.
4. GA4 > Reports > Realtime: open the site in a private window and confirm
   the visit.
5. Submit the contact form once and confirm the email arrives.
