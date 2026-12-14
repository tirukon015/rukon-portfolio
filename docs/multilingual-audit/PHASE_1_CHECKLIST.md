# Phase 1 Implementation Checklist (Pre-Execution Gate)

**Target Phase:** Phase 1 — Internationalization Foundation & Locale Routing  
**Prerequisites:** Explicit owner approval of Phase 0 [ARCHITECTURE_DECISIONS.md](ARCHITECTURE_DECISIONS.md) and authorization to begin Phase 1.  
**Do NOT execute any step below until Phase 1 is explicitly authorized.**

---

## 1. Pre-Flight Verification Before Writing Code

- [ ] Owner confirmed Decision 1 (`/en/`, `/de/`, `/ms/`, `/bn/` URLs + `308` legacy subpath redirects).
- [ ] Owner confirmed Decision 2 (`/work`, `/blog`, `/cv`, `/#about`, `/#contact` canonical routes + locale aliases).
- [ ] Owner confirmed Decision 3 (Initial seed `DE -> de`, `MY -> ms`, `BD -> en`).
- [ ] Owner confirmed Decision 4 (`<html lang>` primary subtags `en`, `de`, `ms`, `bn`).
- [ ] Owner confirmed Decision 5 (Dedicated PostgreSQL 17 instance on Ubuntu host).
- [ ] Owner confirmed Decision 6 (Opt-in GA4 consent banner + `/[locale]/privacy` vs. disabling GA4).
- [ ] Confirm baseline tests currently pass before branching (`npm run typecheck`, `npm run lint`, `npm test`, `npm run audit:articles`).
- [ ] Create feature branch from clean `main` (never commit directly to `main`).

---

## 2. Phase 1 Engineering Scope Checklist

### 2.1 Locale Registry & Core Helpers
- [ ] Create `src/lib/i18n/locales.ts`: define `SUPPORTED_LOCALES = ["en", "de", "ms", "bn"] as const`, `Locale` type, native labels (`English`, `Deutsch`, `Bahasa Melayu`, `বাংলা`), `og:locale` tags, `bcp47` tags, and `isValidLocale()` guard.
- [ ] Create `src/lib/i18n/format.ts`: locale-aware `formatDate()` and `formatNumber()` helpers using `Intl.DateTimeFormat` / `Intl.NumberFormat` (preserving `timeZone: "UTC"` for `YYYY-MM-DD` strings).

### 2.2 Route Tree & Dual-Tree Session Mirroring
- [ ] Refactor `src/app/layout.tsx` and introduce `src/app/[locale]/layout.tsx` so `<html lang={locale}>` renders statically per locale without reading `cookies()` or `headers()`.
- [ ] Move public routes into `src/app/[locale]/(site)/...` (`page.tsx`, `work/`, `blog/`, `cv/`, `access/`, `privacy/` placeholder if approved).
- [ ] Move private session routes into `src/app/[locale]/private/...`, verifying `isAuthorizedSession()` in `src/app/[locale]/private/layout.tsx` and all 4 view wrappers.
- [ ] Keep `/admin/*` and `/api/*` outside `[locale]/` so admin authentication and API endpoints stay unprefixed.
- [ ] Update `src/lib/access/session-routing.ts` (`sessionRouteFor()`) to strip/preserve `/{locale}` prefixes in `MIRRORED` and reject direct `/private` or `/{locale}/private` requests with 404.
- [ ] Update `src/proxy.ts` to keep anonymous `/{locale}/...` static/cacheable (no cookie = no proxy rewrite) while handling session rewrites.
- [ ] Update `next.config.ts`:
  - Add locale-aware aliases (`/:locale/projects -> /:locale/work`, `/:locale/about -> /:locale/#about`, `/:locale/contact -> /:locale/#contact`, `/:locale/resume -> /:locale/cv`).
  - Update existing `permanentRedirects` to point directly to `/en/...`.
  - Add `308` redirects from legacy `/work/*`, `/blog/*`, `/cv`, `/access` -> `/en/...`.
  - Add `/:locale/access`, `/:locale/access/:path+`, `/:locale/private/:path*` to `noIndexSources`.
  - Fix line 39 `upgrade-insecure-requests` condition so it works in self-hosted HTTPS production, not only `process.env.VERCEL`.

### 2.3 UI String Extraction & Content Overlay Foundation
- [ ] Create typed `UiDictionary` interface and complete English dictionary `src/content/locales/en/ui.ts` extracting all hardcoded UI copy from `header.tsx`, `footer.tsx`, `hero.tsx`, `about.tsx`, `capabilities.tsx`, `experience.tsx`, `contact.tsx`, `latest-writing.tsx`, `github-activity.tsx`, `blog-index.tsx`, `cv-access.tsx`, `access-request-form.tsx`, `work-filter.tsx`, `hr-project-card.tsx`, `project-overview.tsx`, `project-case-study.tsx`, `blog-article.tsx`, `not-found.tsx`, `error.tsx`, and `reading-time.ts`.
- [ ] Create `src/lib/i18n/content-resolver.ts` (`server-only`) returning English canonical content merged with optional `src/content/locales/{locale}/...` overlays and `{ isTranslated: boolean }` metadata.
- [ ] Keep all `projects`, `experience`, and `posts` modules strictly `server-only`.

### 2.4 Non-Latin Script & Text Processing Fixes
- [ ] Load `Noto_Sans_Bengali` via `next/font/google` in root/locale layout (`--font-bengali`) and configure font stack fallback in `src/app/globals.css` when `[lang="bn"]`.
- [ ] Fix `headingId()` in `src/content/posts/index.ts` so non-Latin/Bangla headings generate valid non-empty URL fragment anchors (or stable section-keyed IDs).
- [ ] Fix `splitSentences()` in `src/content/posts/index.ts` to recognize Bangla sentence terminator `।` (U+0964) alongside `. ! ?`.
- [ ] Replace hardcoded `"en-GB"` / `"en-US"` date and number formatting in `post-list.tsx`, `latest-writing.tsx`, `github-activity.tsx`, and `heatmap-tooltip.tsx`.

### 2.5 Test & Governance Sync
- [ ] Update `scripts/verify-auth-config.ts` for localized `sessionRouteFor()` paths and verify zero session leaks in `app/[locale]/(site)`.
- [ ] Update `scripts/check-functions.mjs` for `/en/...` routes and `308` legacy redirects.
- [ ] Update `docs/translation/TRANSLATION_HANDOVER.md` §1, §4, §5.1 with the implemented `src/content/locales/` paths and `/en/`, `/de/`, `/ms/`, `/bn/` URL structure (leaving English content untranslated per `CLAUDE_LANGUAGE_POLICY.md`).

---

## 3. Phase 1 Acceptance Criteria (Must All Pass)

1. `npm run typecheck` — 0 errors.
2. `npm run lint` — 0 errors.
3. `npm test` — all confidentiality, auth-config, and session-routing assertions pass (with zero confidential terms leaked into public HTML or JS chunks).
4. `npm run audit:articles` — all 183 articles pass strict metadata and link checks.
5. `npm run build` — all `/en/...` static pages prerender cleanly; `/{locale}/private/...` remains dynamic.
6. `npm run check:site` & `npm run check:functions` & `npm run check:browser` — pass against running production build (`next start`).
7. **Zero non-English translations generated** by Claude Code during Phase 1 (compliance with `CLAUDE_LANGUAGE_POLICY.md`).
