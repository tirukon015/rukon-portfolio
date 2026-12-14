# Security

How the private parts of the site are protected, what is deliberately
accepted, and what is still open. No secret value appears in this file.

## 1. What is private

| Asset | Where it lives | Who can reach it |
| --- | --- | --- |
| Confidential project and company names | source, projected per request | a visitor with an approved, unexpired, unrevoked session |
| Access requests (names, emails, reasons) and the audit log | PostgreSQL | the admin |
| CV PDF | PostgreSQL (`private_documents`), never in the repository or under `public/` | a visitor holding a CV grant cookie |
| Phone number, private email, address | environment variables (`CV_CONTACT_*`) | a visitor holding a CV grant cookie |
| Protected screenshots | `private/media/`, streamed by `/api/media/*` | a visitor with an approved session |

## 2. Authentication

### Admin
- One account, one password (`ADMIN_PASSWORD`, at least 12 characters),
  compared in constant time. There is no username, so nothing reveals whether
  an account exists.
- A successful sign-in creates a random session id. Its SHA-256 is stored in
  `admin_sessions`; the cookie `portfolio_admin_session` carries
  `<id>.<expiry>.<HMAC>` signed with `ADMIN_SECRET`. HttpOnly, Secure,
  SameSite=Lax, 24 hours.
- Every admin request verifies the signature, the expiry **and** that the row
  still exists. Sign-out deletes the row, so a copied cookie stops working at
  once.
- Limits: 5 failed attempts per address per 15 minutes, and 60 failed
  attempts in total per 15 minutes, counted in the database so every server
  instance shares them.

### Visitor access (confidential view)
1. The visitor submits `/access`. The answer is the same whether or not the
   address already has a request, so the form cannot be used to test who has
   asked before. No request id is returned.
2. The owner approves in the admin dashboard (or from the notification email,
   which opens a confirmation page; only the button on that page decides).
   Only a `pending` request can be decided from an email link.
3. Approval creates a single-use magic link `<id>.<random>.<HMAC>`. Only the
   SHA-256 of the token is stored. The link is shown once to the admin and,
   when email is configured, sent to the visitor.
4. Opening the link shows a confirmation page and sets nothing. Pressing
   Continue (a POST) consumes the token in one atomic `UPDATE`; a second use
   finds no row and is refused. Mail scanners that open links therefore do not
   burn the link or get a session.
5. The session cookie `portfolio_auth_session` carries
   `<id>.<expiry>.<nonce>.<HMAC>`, signed with `ACCESS_SECRET`; the nonce is
   stored on the request row. HttpOnly, Secure, SameSite=Lax, lifetime equal to
   the approval (7 days by default, never more than 90).
6. Every request in the private route tree verifies signature, expiry, nonce
   and status against the database. Sign-out and revocation clear the nonce,
   so a copied cookie is useless afterwards. "New link" replaces the token and
   ends the previous session.

### CV grant
A signed, 12-hour cookie issued by the request form on `/cv`. It is not an
identity check: anyone who gives a name and an email address receives it. Its
purpose is to keep the CV and phone number out of crawlers and casual
scraping and to record who asked, not to restrict the CV to chosen people.

### Secrets
`ACCESS_SECRET`, `ADMIN_SECRET`, `CV_ACCESS_SECRET`, `ADMIN_PASSWORD` are read
only in `src/lib/access/secrets.ts`. There are no fallback values: a missing,
too short or known-default secret makes the affected routes answer `503`
rather than run insecurely. Rotating `ACCESS_SECRET` or `ADMIN_SECRET` signs
everyone out and invalidates outstanding links; do it only on suspicion of a
leak.

## 3. Request forgery, replay and escalation

- Every state-changing route checks the `Origin` header against the site's
  own origin (`src/lib/request-origin.ts`). Admin actions, sign-out, CV upload
  and the forms require an exact match.
- Cookies are SameSite=Lax, and nothing changes state on GET.
- Language settings are changed only with the admin session; every change is
  recorded in `i18n_audit_logs`. The `portfolio_locale` cookie holds a language
  code, is checked against the list, and can never send a visitor off the site.
- A visitor cannot approve their own request: approval needs the admin
  session, or a decision link signed with `ACCESS_SECRET` that is only ever
  emailed to the owner.
- Request ids are validated against a strict pattern before any lookup.
- The admin dashboard receives no token or hash from the server except the one
  link it has just created.

## 4. Rate limiting (`src/lib/rate-limit.ts`)

Fixed windows counted in PostgreSQL (`rate_limits`), shared by all server
instances. The subject (address or email) is stored as a truncated SHA-256,
not in clear. If the database is unreachable the limiter falls back to
per-instance memory rather than failing open.

| Bucket | Limit |
| --- | --- |
| Admin sign-in failures, per address | 5 / 15 min |
| Admin sign-in failures, all addresses | 60 / 15 min |
| Access requests, per address | 5 / hour |
| Magic-link emails, per recipient | 3 / hour |
| Magic-link attempts, per address | 20 / 10 min |
| Decision-link attempts, per address | 30 / 10 min |
| CV requests, per address | 10 / hour |
| Contact form, per address | 5 / hour |
| Identical contact message | 1 / 10 min |

The contact form also has a hidden trap field; a submission that fills it is
answered as a success and dropped.

## 5. Headers (`next.config.ts`)

| Header | Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'`; scripts from self and `www.googletagmanager.com`; connections to self and Google Analytics; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'self'` |
| `Strict-Transport-Security` | two years, subdomains, preload |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `Referrer-Policy` | `strict-origin-when-cross-origin`; `same-origin` on the two pages whose address holds a token |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Permissions-Policy` | camera, microphone, geolocation, payment, usb all off |
| `X-Robots-Tag` | `noindex, nofollow` on `/access/*`, `/admin/*`, `/api/*`, `/private/*` |
| `Cache-Control` | public pages: shared-cache lifetime; anything read with a session or grant: `private, no-store` |

**CSP limitation, stated plainly.** `script-src` and `style-src` include
`'unsafe-inline'`. Public pages are prerendered and cached, so they cannot
carry a per-request nonce, and Next.js and the theme script emit inline
scripts. The policy therefore does not stop an injected inline script. It
does stop scripts, frames, form posts and network requests to any origin not
listed, which is what limits what an injection could load or send. The site
renders no user-supplied HTML: visitor input is shown only in the admin
dashboard, as text.

The token pages use `same-origin` rather than `no-referrer` because
`no-referrer` makes the browser send `Origin: null` with the page's own form,
which the origin check would refuse.

## 6. The CV PDF and Git history

- The PDF is no longer tracked. `/private/` is git-ignored. Production reads
  it from PostgreSQL; the admin uploads it at `/admin/access-requests`
  (PDF signature checked, at most 4 MB).
- It is not served from any static path; `npm run check:functions` requests
  the guessable paths and expects 404.
- **History was rewritten on 2026-12-09**, with the owner's approval, using
  `git filter-repo`. Removed from every commit: `private/cv/Touhidul-Islam-Rukon-CV.pdf`,
  `public/documents/Touhidul-Islam-Rukon-Resume.pdf`, and the phone number
  (two written forms, in old versions of `src/content/site.ts` and
  `src/lib/cv-access/protected-contact.ts`), replaced by `[REDACTED-PHONE]`.
  All 21 branches and the tag `v1.0.0` were force-pushed. One commit that only
  changed the PDF became empty and was dropped. The tree of `main` did not
  change. A fresh clone was scanned afterwards: no PDF, no occurrence.
- **What the rewrite could not reach:**
  - GitHub still serves the old commits by their SHA, and the read-only
    `refs/pull/*` refs of the closed pull requests point at them. Only
    GitHub Support can remove these (request: purge unreachable objects and
    pull-request refs for sensitive data removal).
  - The asset `rukon-portfolio-v1.0.0-production-bundle.zip` on release
    `v1.0.0` contains the phone number in two compiled files. It is not Git
    history; delete or replace the asset to remove it.
  - Any clone, download or crawl made before the rewrite. GitHub reported
    zero forks. Treat the phone number and the CV's contents as disclosed.
- Local clones made before the rewrite still hold the old history. Do not
  push from them; re-clone, or reset each branch to its rewritten remote.
- An offline mirror of the repository as it was before the rewrite is kept
  by the owner outside the repository. It contains the removed data.

## 7. Known limitations

- CSP allows inline scripts (above).
- The CV grant is not an identity check (above).
- One admin password, no second factor. Use a long unique password.
- Rate limits are per address; a distributed attacker is limited only by the
  global admin bucket and the strength of the password.
- No cookie-consent banner; Google Analytics sets `_ga` cookies for public
  visitors. Authorized and admin sessions are never measured.
- `npm audit --omit=dev` reported 0 vulnerabilities on 2026-12-09. Re-run on
  dependency changes; CI runs it on every push.

## 8. Reporting

Email the address on the site's contact section. Do not open a public issue
for a vulnerability.
