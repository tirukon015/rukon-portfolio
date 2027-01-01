# Production verification, 2027-01-01

Release: `fc73a67` on `main`, Vercel production deployment
`rukon-portfolio-phunbfilg-rpoms.vercel.app`, Ready, serving
`https://www.rukon.dev`. Created 13:18 Malaysia time.

## Before the release
Type check, lint, security (99), access (174) and language (117) tests passed;
production build passed; the full pipeline passed on GitHub (Linux, with a
PostgreSQL database), including the database tests that cannot run on the
owner's PC. On that PC `check:functions` fails three checks on `/EN/work`; the
same checks pass on GitHub and on production. Cause: Windows ignores
letter case, so `EN/work.html` opens `en/work.html` there. The test also leaves its 404
in the local cache under `/en/work`: on Windows run `check:functions` last, and
build again before other checks.

## On the live site

| Check | Result |
| --- | --- |
| `check:site`: 940 pages, 1,008 internal links, 90 images, 184 feed items | OK |
| Share images downloaded and measured | 795 of 795 |
| `check:functions` | 314 passed, 0 failed |
| All 220 English articles, projects and case studies fetched with LinkedIn's crawler name and campaign tags: title, description, own image, clean canonical | 220 of 220 |
| Author card and share link present on them | 220 of 220 |
| Menu and section links, back button, real browser | work, no console errors |
| Homepage data fetched on sight from `/en/work` | 0 requests (was 1 or more) |
| Analytics: page views on load and on navigation | one each; test hits were intercepted, not sent |
| Server errors in Vercel logs, last hour | 0 |
| IndexNow: 940 addresses | accepted (200) |
| Browser suite on production: 13 routes, 11 widths, light and dark, every menu and card link, language switcher, accessibility | OK |
| Ownership: Google verification record in DNS | present |

Speed: [PERFORMANCE_OPTIMIZATION_REPORT](PERFORMANCE_OPTIMIZATION_REPORT.md).

## Later releases the same day
- `0e81f37` (#31): documentation only.
- `c64a9f0` ([#32](https://github.com/tirukon015/rukon-portfolio/pull/32)):
  image sizes. Deployment `dpl_8qFLee91pZ6w1U2NCwbB3jXHuaZ6`, Ready. Repeated on
  production after it: `check:site` OK (940 pages, 795 share images),
  `check:functions` 314 of 314, browser suite OK, 220 of 220 LinkedIn previews,
  page views counted once each, 18 routes by hand with the expected status, no
  server errors.
- `b26ed65` (#33): documentation only.
- `74bbed0` (#34): page weight, descriptions, links, sharing. Results in
  [SEOBILITY_RECOVERY](SEOBILITY_RECOVERY.md).

## Not verified
- Anything inside Search Console or Analytics reports: no access.
- LinkedIn's own preview tool and Google's Rich Results Test: need a sign-in.
- Whether Google indexes or ranks any page. That is Google's decision.
