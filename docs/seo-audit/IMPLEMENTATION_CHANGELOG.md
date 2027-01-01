# What was implemented

Start: `cae9ff2` (tag `seo-mission-rollback-point`).
Code: pull request [#30](https://github.com/tirukon015/rukon-portfolio/pull/30),
commit `8330c10`, merged as `fc73a67`. Reports and manual:
[#31](https://github.com/tirukon015/rukon-portfolio/pull/31), merged as
`0e81f37`. Image sizes:
[#32](https://github.com/tirukon015/rukon-portfolio/pull/32), commit `3908e1f`,
merged as `c64a9f0`.

| Change | Files | Why |
| --- | --- | --- |
| Share image per project | `app/[locale]/work/[slug]/opengraph-image.tsx`, `lib/share-card.tsx`, `lib/seo.ts` | 104 URLs shared one generic card |
| Author card | `components/ui/author-card.tsx`, article and project views | readers had no introduction or contact near the end |
| Share on LinkedIn, campaign tags | `lib/campaign.ts`, `locales/en/ui-pending.ts` | no way to share; visits not attributable |
| Hub titles | `locales/en/ui.ts` | one-word titles |
| `og:title` without site name | `lib/seo.ts` | repeated, and cut off the real title |
| Breadcrumb markup, `alternateName` | `cv/page.tsx`, `github/page.tsx`, `lib/seo.ts` | missing |
| `/github` in the footer | `components/layout/footer.tsx` | almost no links to it |
| Canonical LinkedIn address | `content/site.ts`, `content/cv.ts` | one identity |
| Homepage prefetch on intent | `components/ui/link.tsx` | background download on every page |
| Logos and portrait fetched at the size shown | `components/ui/project-mark.tsx`, `components/hero-spotlight.tsx` | 640 px file for a 56 px logo |
| Guard against the default card | `scripts/check-site.mjs` | keep it fixed |
| Windows path fix | `scripts/check-performance.mjs` | false failure on the owner's PC |

Not touched: homepage design, translated text, Analytics, security headers,
access system, database, environment variables, dependencies.

Found during the work: the first version of the prefetch change made section
links on the homepage slower (the router fetched the page before scrolling).
It was rewritten before release; those links now make no request.
