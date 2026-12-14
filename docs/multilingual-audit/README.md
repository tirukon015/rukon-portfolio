# Multilingual Architecture Audit & Implementation Blueprint — `rukon.dev`

**Project:** `rukon-portfolio` (`www.rukon.dev` / `rukon.dev`)  
**Audit Date:** 2026-12-14  
**Repository Baseline:** `main` at commit `4153d1a` (with uncommitted governance files `CLAUDE.md`, `CLAUDE_LANGUAGE_POLICY.md`, `docs/CHANGELOG.md`, and `docs/translation/` present in the working tree)  
**Scope:** Read-only technical audit and implementation blueprint. No application source code, database schema/data, production configuration, or server state was modified.

> **Built on 2026-12-14.** These documents are the plan, kept as a record. What
> exists is described in [ARCHITECTURE §3a](../ARCHITECTURE.md). It differs from
> the plan in these points: the country comes from the hosting platform's
> header, not a GeoLite2 file; country names are not stored; Malaysia and
> Bangladesh start with English and automatic off; hosting stays on Vercel; the
> analytics consent gate is not built, because the owner has not chosen a policy.

---

## 1. Document Index

| # | Document | Purpose |
| --- | --- | --- |
| 1 | [README.md](README.md) | Package index, baseline metadata, and reading guide |
| 2 | [ARCHITECTURE_DECISIONS.md](ARCHITECTURE_DECISIONS.md) | **Phase 0:** Finalized recommendations for all 6 architecture decisions |
| 3 | [DATABASE_DESIGN.md](DATABASE_DESIGN.md) | **Phase 0:** Dedicated PostgreSQL 17 plan, `002_i18n_settings.sql` schema, and live cache design |
| 4 | [ROUTING_AND_GEOIP_DESIGN.md](ROUTING_AND_GEOIP_DESIGN.md) | **Phase 0:** Visitor resolution priority, scenarios, trusted IP chain, and GeoLite2 design |
| 5 | [SEO_IMPLEMENTATION_PLAN.md](SEO_IMPLEMENTATION_PLAN.md) | **Phase 0:** Locale URLs, `hreflang`, `x-default`, fallback `noindex`, sitemap, and GSC plan |
| 6 | [PRIVACY_AND_CONSENT_PLAN.md](PRIVACY_AND_CONSENT_PLAN.md) | **Phase 0:** Germany/EU GDPR & TDDDG cookie inventory, opt-in GA4 gate, and `/privacy` plan |
| 7 | [PHASE_1_CHECKLIST.md](PHASE_1_CHECKLIST.md) | **Phase 0:** Pre-flight and acceptance checklist for Phase 1 (pending owner approval) |
| 8 | [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) | Sequential Phase 0 -> Phase 9 execution roadmap |
| 9 | [CURRENT_ARCHITECTURE.md](CURRENT_ARCHITECTURE.md) | Verified current portfolio stack, routing, content, DB, auth, and i18n gaps |
| 10 | [REQUIREMENTS.md](REQUIREMENTS.md) | Business, functional, administrative, routing, SEO, and operational requirements |
| 11 | [COUNTRY_LANGUAGE_STRATEGY.md](COUNTRY_LANGUAGE_STRATEGY.md) | Audit-stage GeoLite2 detection & proxy analysis |
| 12 | [INTERNATIONALIZATION_ARCHITECTURE.md](INTERNATIONALIZATION_ARCHITECTURE.md) | Locale URLs, dual-tree integration, content classification, UI switcher, and script/typography fixes |
| 13 | [ADMIN_CONFIGURATION_DESIGN.md](ADMIN_CONFIGURATION_DESIGN.md) | *Language & Regional Settings* admin UI and API design |
| 14 | [SEO_IMPACT_REPORT.md](SEO_IMPACT_REPORT.md) | Audit-stage separation of existing SEO state vs. multilingual requirements |
| 15 | [SELF_HOSTING_ASSESSMENT.md](SELF_HOSTING_ASSESSMENT.md) | Audit of this Ubuntu 26.04 host (Nginx, `cloudflared`, Docker/PostgreSQL, Node 22) vs. Vercel baseline |
| 16 | [SECURITY_AND_PERFORMANCE.md](SECURITY_AND_PERFORMANCE.md) | Admin auth, CSRF, IP spoofing prevention, audit logging, and caching/runtime latency |
| 17 | [TRANSLATION_WORKFLOW.md](TRANSLATION_WORKFLOW.md) | Claude Code English-only policy, Antigravity delegation, and handover documentation system |
| 18 | [GAP_ANALYSIS.md](GAP_ANALYSIS.md) | Verified current state vs. target architecture gap matrix |
| 19 | [RISKS_AND_DECISIONS.md](RISKS_AND_DECISIONS.md) | Evidence classification, technical risks, and decision history |
| 20 | [ANTIGRAVITY_HANDOVER.md](ANTIGRAVITY_HANDOVER.md) | Token-efficient operational handover blueprint for Google Antigravity |

---

## 2. How to Use This Package

- **For Owner Review & Approval:** Start with [GAP_ANALYSIS.md](GAP_ANALYSIS.md), [RISKS_AND_DECISIONS.md](RISKS_AND_DECISIONS.md), and [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md). Approve the open architectural decisions before authorizing Phase 2 implementation.
- **For Primary Development (Claude Code):** Reference [CURRENT_ARCHITECTURE.md](CURRENT_ARCHITECTURE.md), [INTERNATIONALIZATION_ARCHITECTURE.md](INTERNATIONALIZATION_ARCHITECTURE.md), [ADMIN_CONFIGURATION_DESIGN.md](ADMIN_CONFIGURATION_DESIGN.md), [COUNTRY_LANGUAGE_STRATEGY.md](COUNTRY_LANGUAGE_STRATEGY.md), and [SELF_HOSTING_ASSESSMENT.md](SELF_HOSTING_ASSESSMENT.md) during infrastructure phases.
- **For External Translation (Google Antigravity):** Use [ANTIGRAVITY_HANDOVER.md](ANTIGRAVITY_HANDOVER.md) alongside [TRANSLATION_WORKFLOW.md](TRANSLATION_WORKFLOW.md) and `docs/translation/TRANSLATION_HANDOVER.md`.

---

## 3. Evidence Integrity Legend

Every claim across these 14 documents distinguishes:

- **Verified Existing:** Directly observed in repository files, `package.json`, SQL migrations, scripts, or read-only Ubuntu host checks on 2026-12-14.
- **Missing:** Confirmed absent from the codebase or target Ubuntu host.
- **Proposed:** Recommended target design requiring owner approval before implementation.
- **Unverified Assumption:** External state not readable from the repository or local host (e.g., Google Search Console indexing status, Vercel project settings, Cloudflare DNS/SSL dashboard settings, production PostgreSQL location).
