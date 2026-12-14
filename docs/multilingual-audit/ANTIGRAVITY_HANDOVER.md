# Antigravity Translation Handover Blueprint

This document is the concise, token-efficient operational bridge for **Google Antigravity** (and any owner-approved external translation agent) once the shared i18n infrastructure (Phases 2–7) is built.

---

## 1. Current Readiness Status (As of 2026-12-14 Audit)

- **Are translations ready to start today?** **No.**
  - Shared i18n infrastructure (`src/app/[locale]/`, `src/content/locales/{de,ms,bn}/`, Unicode `headingId()`, Bengali `।` sentence splitter, `Noto_Sans_Bengali` font) does **not** exist yet.
  - Per `docs/translation/TRANSLATION_HANDOVER.md` §5.1, Claude Code (or an authorized infrastructure phase) must build Phase 2–7 first and populate `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md`.
- **What already exists for governance:**
  - `CLAUDE_LANGUAGE_POLICY.md` (restricts Claude Code to English-only unless explicitly authorized)
  - `docs/translation/README.md` (status workflow & row rules)
  - `docs/translation/TRANSLATION_HANDOVER.md` (baseline `4153d1a`, §3 English content inventory, §5 technical/confidentiality rules)

---

## 2. Token-Efficient Reading Protocol for Antigravity

When the owner assigns a translation batch to Google Antigravity, Antigravity should **NOT** re-read the entire codebase or re-audit the architecture. Read only:
1. `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md` *(to be created in Phase 7)*
2. `docs/translation/TRANSLATION_HANDOVER.md` (§2 Pending Tasks + §5 Rules)
3. The exact English source file(s) named in the assigned row(s) — or run `git log -p --since=<row date> -- <path>` for incremental updates.

---

## 3. Target Locale Scope & Rollout Waves

| Language | Locale | Native Label | Target Script/Font | Rollout Priority |
| --- | --- | --- | --- | --- |
| German | `de` | Deutsch | Latin (`Geist`) | **Wave 1** (High — priority Germany market) |
| Malay | `ms` | Bahasa Melayu | Latin (`Geist`) | **Wave 1 / 2** (Medium — Malaysia market) |
| Bangla | `bn` | বাংলা | Bengali (`Noto Sans Bengali`) | **Wave 1 / 2** (Medium — Bangladesh market) |

### Recommended Content Wave Grouping (Using §3 Inventory IDs)
- **Wave 1 (Launch Core):**
  - `ui:layout`, `ui:home`, `ui:work`, `ui:blog`, `ui:cv`, `ui:access`, `ui:errors`
  - `site:*`, `nav:*`, `footer:*`, `about`, `skills:*`, `experience:*`, `cv:*`, `seo:*`, `api:*`, `email`
  - Priority projects (`project:rpoms`, `project:rpoms-print-engine`, `project:rpoms-ai`, `project:researchforge`, `project:erth`)
- **Wave 2 (Full Portfolio & Taxonomy):**
  - Remaining 11 public `project:<slug>`, `experiments`, `project-categories`, `blog-category:<slug>`, `education`, `ai-text`
- **Wave 3 (Technical Blog Backlog):**
  - 183 articles (`post:<slug>`) processed in small batches (e.g., 5–10 posts per PR) starting with flagship architecture and AI posts.

---

## 4. Non-Negotiable Safety & Quality Rules

1. **Confidentiality Projection Rule (`TRANSLATION_HANDOVER.md` §5.3):**
   - `src/lib/confidentiality/projector.ts` only sanitizes English strings.
   - **NEVER** read or translate raw confidential fields from `allProjects`, `masterExperience`, or `allPosts`.
   - **ALWAYS** translate from the **public** projected exports (`projects`, `publicExperience`, `publishedPosts()`) or live `/en/...` pages.
2. **Preserve Structure & Identifiers:**
   - Never translate slugs (`rpoms`), object keys, CSS tokens, `href` paths (except adding `/{locale}` prefix if handled by link helper), `src` image paths, dates, code blocks (`CodeBlock.code`), or status enum keys (`implemented`, `available`, `not-connected`).
   - Preserve inline markdown `[label](href)` (translate `label` only) and `` `code` `` spans.
3. **SEO Length Discipline:**
   - Keep `seoTitle` near `<= 60` characters and `seoDescription` `<= 160` characters (especially watch German compound nouns).
4. **Validation Before Marking `COMPLETED`:**
   - Run: `npm run typecheck`, `npm run lint`, `npm test`, `npm run audit:articles`, `npm run check:translations` *(Phase 7)*, `npm run build`, `npm run check:site`, `npm run check:functions`, and `npm run check:browser`.
   - Record commit/PR, translated file paths, and check results in the `Agent / evidence` column of `docs/translation/TRANSLATION_HANDOVER.md`.
