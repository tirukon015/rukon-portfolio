# Translation Governance & Google Antigravity Workflow

This document audits the existing handover governance files and specifies the complete, token-efficient operational workflow between the **Owner**, **Claude Code** (primary English developer), and **Google Antigravity** (external translator).

---

## 1. Audit of Required Handover Files

Prompt §9 specifies four handover files:

| # | Required File | Current Repo Status | Audit Findings |
| --- | --- | --- | --- |
| 1 | `CLAUDE_LANGUAGE_POLICY.md` | **Verified Existing** (62 lines) | Loaded via `CLAUDE.md`. Clearly enforces English-only development by Claude Code, explicit owner authorization rule for any translation, handover table rules, and mandatory `Translation Handover` report block. **Fits requirements well.** |
| 2 | `docs/translation/README.md` | **Verified Existing** (57 lines) | Defines 5 statuses (`PENDING`, `IN PROGRESS`, `COMPLETED`, `REVIEW REQUIRED`, `NOT REQUIRED`), row format (`T-0001+`), evidence requirements, and external agent steps. **Fits requirements well.** |
| 3 | `docs/translation/TRANSLATION_HANDOVER.md` | **Verified Existing** (164 lines) | Contains baseline (`4153d1a`), §1 current state, §2 pending tasks table (empty), §3 full English content inventory (`site`, `nav`, `footer`, `about`, `skills`, `experience`, `education`, `cv`, `project`, `experiments`, `project-categories`, `post`, `blog-category`, `ui:*`, `seo:*`, `api:*`, `email`, `ai-text`), §4 languages, and §5 technical/confidentiality rules. **Will need §1/§4/§5.1 updated once Phase 2 i18n infrastructure is implemented.** |
| 4 | `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md` | **Missing** | Must be created during Phase 7 (or before Phase 8 translation starts) as the concise execution playbook specifically tailored to Google Antigravity. |

*(Note: During this audit-only task, existing files `CLAUDE_LANGUAGE_POLICY.md`, `docs/translation/README.md`, and `docs/translation/TRANSLATION_HANDOVER.md` were inspected and left untouched.)*

---

## 2. Division of Responsibilities

### Claude Code (Default Permissions)
- **Allowed:** All English feature/content work, shared i18n routing/middleware/admin/GeoIP/SEO infrastructure, detecting English content changes, updating `docs/translation/TRANSLATION_HANDOVER.md` §2 (`PENDING` rows), reporting pending translations.
- **Strictly Prohibited (unless explicitly authorized for a named task):** Translating `de`/`ms`/`bn`, modifying translated files, rewriting existing translations, calling translation APIs, auto-syncing locale files.

### Google Antigravity (External Translation Agent)
- **Allowed:** Reading `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md`, `docs/translation/TRANSLATION_HANDOVER.md`, and the specific English source files referenced in `PENDING` rows; creating/updating `src/content/locales/{de,ms,bn}/...`; validating translations; updating task rows (`IN PROGRESS` -> `COMPLETED` with evidence or `REVIEW REQUIRED`).
- **Prohibited:** Modifying English source files, altering URLs/slugs/IDs/enum keys, modifying auth/proxy/DB/GeoIP code, exposing confidential names from `allProjects` / `masterExperience` / `allPosts`.

---

## 3. Change Detection & Handover Lifecycle

```text
1. Claude Code updates English content (e.g., src/content/projects.ts or src/content/site.ts)
      │
      ▼
2. Claude Code adds/extends a PENDING row in docs/translation/TRANSLATION_HANDOVER.md
   (Content ID, Source Path, Short Change Summary, Target Languages, Priority)
   + appends the mandatory "Translation Handover" block to its final report.
      │
      ▼
3. Owner authorizes Google Antigravity for specific languages / IDs / priority tier
      │
      ▼
4. Antigravity reads ONLY:
   - docs/translation/ANTIGRAVITY_INSTRUCTIONS.md
   - docs/translation/TRANSLATION_HANDOVER.md (§2 PENDING rows)
   - Targeted English source file + `git log -p --since=<date> -- <path>`
      │
      ▼
5. Antigravity writes/updates locale files in src/content/locales/{de,ms,bn}/
   following confidentiality (§5.3) & markup (§5.2) rules, runs checks.
      │
      ▼
6. Antigravity updates row status to COMPLETED with file paths + commit + checks passed
   (or REVIEW REQUIRED if technical verification/human review is needed).
```

### Optional Phase 7 Automation Script (Token- & Error-Saving)
Add a lightweight read-only check script `scripts/check-translations.mjs`:
- Compares English content IDs (`site`, `ui`, `projects`, `posts`, `categories`) against `src/content/locales/{de,ms,bn}/`.
- Reports missing keys, missing fields, length overflows (`title > 60`, `description > 160`), broken `[label](href)` / `` `code` `` preservation, and confidential terms.
- Gives both Claude Code and Antigravity a 1-second deterministic validation check without reading every file manually.

---

## 4. Blueprint for `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md`

When created in Phase 7, `docs/translation/ANTIGRAVITY_INSTRUCTIONS.md` should stay under ~120 lines (token-efficient) and cover:
1. **Quick Start (3-file read cap):** Only read `ANTIGRAVITY_INSTRUCTIONS.md`, `TRANSLATION_HANDOVER.md` §2/§5, and the target source file(s). Never re-audit the whole repository.
2. **File Mapping Table:** Exact map from `Content ID` (e.g., `ui:home`, `project:rpoms`, `post:<slug>`) to target locale file paths once Phase 2 creates `src/content/locales/{de,ms,bn}/`.
3. **Strict Confidentiality Rule:** Extract English source **only** from public exports (`projects`, `publicExperience`, `publishedPosts()`) or rendered `/en/...` output — **never** translate `allProjects`, `masterExperience`, or `allPosts` raw strings directly.
4. **Language Style & Register:**
   - `de` (German): Professional *Sie*-register or clear technical/engineering tone suitable for German CTOs, engineering leads, and recruiters; keep English tech terms (`Next.js`, `PostgreSQL`, `Row Level Security`, `App Router`) where standard in German software engineering.
   - `ms` (Bahasa Melayu): Clear modern professional Malay suitable for Malaysian enterprise/tech contexts; keep standard technical nouns where natural.
   - `bn` (Bangla): Natural, clear standard Bengali (সাধু নয়, চলিত রীতি / standard modern Bangla), clean technical phrasing, keep code identifiers and product names in Latin script inside backticks.
5. **Validation Gate:** Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run check:translations` (new), `npm run build`, and visual/DOM checks before marking `COMPLETED`.
