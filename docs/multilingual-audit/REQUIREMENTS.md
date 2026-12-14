# Multilingual Architecture Requirements

Derived from the project owner's specification for transforming `rukon.dev` into an English-first, country-aware multilingual portfolio.

---

## 1. Business & Market Requirements

| Requirement | Detail |
| --- | --- |
| Primary Goal | Attract international clients and employers, especially in **Germany**, ahead of a planned move to Germany, while maintaining global reach. |
| Priority Markets | Germany (`DE`), Malaysia (`MY`), Bangladesh (`BD`), plus international visitors outside those three countries. |
| Canonical Source | **English (`en`)** remains the canonical source of truth for all content, features, and engineering updates. |
| Visual Identity | Preserve the existing design system (`src/app/globals.css`, typography, Dark/Light/Premium Black themes, layout rhythm). No redesign. |
| Cost & Dependencies | Zero paid third-party geolocation APIs, zero external SaaS CMS/TMS lock-in, minimal npm dependencies. |

---

## 2. Supported Languages

| Language | Locale Slug | Native Label | Role |
| --- | --- | --- | --- |
| English | `en` | English | Primary source-of-truth language |
| German | `de` | Deutsch | German market audience |
| Malay | `ms` | Bahasa Melayu | Malaysian market audience |
| Bangla | `bn` | বাংলা | Bangladeshi market audience |

- Supported languages must be manageable dynamically by the administrator (enable/disable, set global fallback) rather than permanently locked to hardcoded country assumptions.
- A country does **not** automatically get its native language unless configured by the administrator (e.g., administrator may assign `DE -> en` or `DE -> de`, `BD -> en` or `BD -> bn`).

---

## 3. Administrator Control Requirements (*Language & Regional Settings*)

Protected inside the existing administrator console (`/admin`), persisted in PostgreSQL, and applied **without redeployment**:

1. View and edit country-to-language assignments (initial priority: `DE`, `MY`, `BD`).
2. Assign any currently enabled language to any mapped country.
3. Add new country mappings (ISO 3166-1 alpha-2 code + language).
4. Remove custom country mappings.
5. Enable or disable automatic country-based language detection globally.
6. Select the global fallback language (used when detection is off, IP lookup fails, or visitor country has no explicit mapping).
7. Enable or disable saved visitor language preferences (cookie persistence).
8. Enable or disable supported languages and view translation/configuration status.
9. Log every configuration change in an administrative audit trail.
10. Protect all endpoints against unauthenticated access, CSRF, and invalid input.

---

## 4. Routing & Country Detection Requirements

### 4.1 URL Structure
- Locale-prefixed paths for all supported languages:
  - `/en/...`, `/de/...`, `/ms/...`, `/bn/...`
  - E.g., `/de/work`, `/ms/blog`, `/bn/cv`, `/en/work/rpoms` *(see [RISKS_AND_DECISIONS.md](RISKS_AND_DECISIONS.md) regarding `/work` vs `/projects` and `/#about` / `/#contact` anchor sections vs standalone pages)*.

### 4.2 Routing Priority Order (Strict)
1. **Explicit language URL** (e.g., `/de/work` always serves German regardless of visitor IP or cookie).
2. **Saved manual visitor preference** (if enabled by admin and valid/enabled locale).
3. **Administrator-configured language for detected country** (if automatic detection is enabled and country mapping is enabled).
4. **Administrator-configured global fallback language**.

### 4.3 Behavioral Guardrails
- Country detection must **never** override an explicit locale URL.
- Browser `Accept-Language` header must **never** override administrator country mapping.
- Never repeatedly redirect visitors or auto-redirect away from an explicit locale URL.
- IP-to-country lookup must run server-side using a **local MaxMind GeoLite2 country database** and a **trusted proxy IP** (never trusting arbitrary client-spoofed `X-Forwarded-For` headers).

---

## 5. Visitor Experience Requirements

- Language selector placed in the existing site header (`src/components/layout/header.tsx`), integrated into both desktop navigation and mobile drawer without breaking header proportions or accessibility.
- Displays native language names: `English`, `Deutsch`, `Bahasa Melayu`, `বাংলা`.
- Switching language preserves the equivalent page path whenever a translation exists.
- If a specific page (e.g., an untranslated blog post) does not yet exist in the target language, provide a graceful, non-broken fallback (never a 404 or broken layout).

---

## 6. SEO & Indexing Requirements

- Independent, indexable URLs for every localized page (`/en/...`, `/de/...`, `/ms/...`, `/bn/...`).
- Correct `hreflang` annotations across all translated equivalents plus `x-default`.
- Self-referencing `<link rel="canonical">` on every localized page.
- Localized `<title>`, `<meta name="description">`, Open Graph (`locale`, `alternateLocale`, localized copy), and JSON-LD `inLanguage`.
- Dynamic `<html lang="...">` matching the active locale.
- Multilingual XML sitemap (`/sitemap.xml`) exposing all indexable localized URLs cleanly so Google discovers every language without relying on IP redirects.
- Zero accidental `noindex` on public localized pages, zero blocked translations in `robots.txt`, and continued `noindex` enforcement on `/access`, `/admin`, `/api`, `/private`.

---

## 7. Self-Hosted Infrastructure & Delegation Requirements

- Compatible with the owner's self-hosted Ubuntu server (`Nginx` + `cloudflared` Cloudflare Tunnel + `PostgreSQL` + `Node.js` + Next.js App Router).
- Strict separation of duties between **Claude Code** (English development + shared infrastructure + handover tracking) and **Google Antigravity** (external translation into `de`, `ms`, `bn` using `CLAUDE_LANGUAGE_POLICY.md` and `docs/translation/`).
