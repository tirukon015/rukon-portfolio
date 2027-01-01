# Organic Search & Keyword Strategy Master Document

This document defines the organic search strategy, keyword clusters, search intent mapping, and on-page optimization standards for `rukon.dev`.

> **Status, 2027-01-01.** Ideas from 2026, not measurements: no search volume,
> rank or Search Console data is behind the "opportunity" column. Addresses are
> now under `/en`. The checked, prioritised list is
> [seo-audit/AEO_GEO_OPTIMIZATION_REPORT.md §5](seo-audit/AEO_GEO_OPTIMIZATION_REPORT.md).

---

## 1. Executive Strategy & Market Positioning

Rather than chasing broad, generic search terms with massive competition (e.g., "full stack developer" or "javascript tutorial"), the portfolio's SEO strategy is built on **high-intent, problem-solving technical queries** and **specialized engineering capability searches**.

### Core Audiences:
1. **Senior Engineering Peers & Technical Leads:** Searching for specific production debugging solutions, architectural patterns, and hardware/software integration challenges (problem-aware queries).
2. **Technical Recruiters & Engineering Hiring Managers:** Searching for full-stack, reverse logistics, and systems developers in Malaysia / APAC or globally remote, evaluating real-world operational ownership and technical depth.
3. **Product Founders & Enterprise Operators:** Seeking proven experience in warehouse management, inventory tracking, hardware-tethered QC workstations, and high-performance local-first mobile applications.

---

## 2. Target Keyword Clusters & URL Mapping

| Cluster / Category | Target Keyword / Query | Secondary & Long-Tail Queries | Search Intent | Target Canonical URL | SERP Competition & Opportunity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Supabase & Postgres Scalability** | `supabase connection pool exhaustion` | `supavisor emaxconnsession`, `max client connections reached supabase`, `session mode 5432 vs transaction mode 6543`, `prisma serverless connection limits supabase` | Problem-Aware / Diagnostic | `/blog/supabase-connection-pool-exhaustion-supavisor-production` | Competes with forum threads (GitHub Discussions, Reddit) and generic documentation. Wins by providing an end-to-end production incident postmortem (INC-2026-10-11-01) with metrics and configuration diffs. |
| **SwiftData & Local-First Sync** | `swiftdata local first outbox sync` | `swiftdata offline sync engine`, `swiftdata outbox pattern NWPathMonitor`, `swiftdata background task sync`, `modelcontext save latency swiftdata` | Problem-Aware / Architecture | `/blog/swiftdata-local-first-outbox-sync-engine` | High technical interest post-iOS 17/18. Apple Docs are theoretical; this article details exact 0.240 ms latency benchmarks and idempotent sequence queuing. |
| **Windows Win32 System APIs** | `windows appbar api exclude monitor strip` | `shappbarmessage abm_new c#`, `reserve desktop margin windows wpf`, `damaged screen margin workarea`, `virtual screen coordinates multi monitor` | Problem-Aware / How-to | `/blog/excluding-damaged-monitor-strip-windows-appbar-api` | Zero modern high-quality documentation exists; developers rely on 15-year-old MSDN forum snippets. High likelihood of capturing #1 ranking. |
| **Hardware ID & Asset Tracking** | `immutable hardware serial smbios wmi` | `asset tag vs serial number refurbishment`, `wmi serial number c# wpf`, `dpapi localmachine test journal`, `preventing duplicate stock barcodes` | Informational / Systems | `/blog/hardware-identity-vs-generated-stock-prefixes-refurbishment` | Highly relevant to enterprise IT, refurbishers, and asset managers. |
| **Android ML Kit & OCR** | `offline receipt ocr android ml kit` | `ml kit text recognition bitmap rotation exif`, `room sqlite outbox pattern android`, `integer sen currency arithmetic mobile`, `offline first expense scanner` | Problem-Aware / Implementation | `/blog/offline-receipt-ocr-on-android-with-ml-kit` | Outperforms boilerplate ML Kit guides by solving real-world camera orientation metadata bugs and transaction queues. |
| **Multi-Vendor Network Diagnostics** | `lan serial number extraction router` | `extract serial upnp cstecgi snmp`, `router diagnostic tool c#`, `detect wan mac address lan script`, `kaon huawei tp link lan serial` | Technical / Diagnostic | `/blog/lan-serial-number-extraction-across-router-vendors` | Niche telecom/ISP engineering intent; highly authoritative with protocol-specific payloads. |
| **Reverse Logistics & Warehouse Ops** | `reverse logistics management system architecture` | `refurbishment tracking software`, `router retest cleaning operations`, `scan and print barcode workstation`, `rpoms warehouse management` | Solution-Aware / Commercial | `/work/rpoms` | High-value B2B/enterprise positioning showcasing end-to-end production operations tracking. |
| **Industrial Desktop Utilities** | `c# wpf hardware diagnostic tool` | `laptop qc checklist automated testing`, `wmi battery health test suite c#`, `portable net 8 diagnostic app` | Evaluation / Engineering | `/work/laptop-qc-tool` | Demonstrates native desktop engineering, Windows internals, and 685 automated tests. |
| **Multi-Tenant SaaS Architecture** | `multi tenant supabase row level security` | `sharing one supabase project two apps`, `privacy preserving contact broker`, `whatsapp presets deep link nextjs`, `link in bio saas architecture` | Architectural / Solution | `/work/link-nest` & `/blog/sharing-one-supabase-project-between-two-apps` | Shows security rigor, multi-tenant database isolation, and SaaS quota enforcement. |
| **Recruiter Intent: APAC & Global** | `full stack engineer cyberjaya` | `systems software developer kuala lumpur`, `nextjs typescript developer malaysia`, `operations software engineer` | Navigational / Hiring Intent | `/` (Homepage) & `/work` | Optimizes local and regional discoverability for technical leadership and senior engineering roles. |

---

## 3. On-Page Content Optimization Standards

Every article and case study on `rukon.dev` follows strict content hygiene rules:

1. **Title Tags & Meta Descriptions:**
   - Titles aim for 60 characters or fewer, front-loaded with the primary technical entity. Articles, project pages and case studies append " | Rukon" only when the whole still fits (`brandedTitle()` in `src/lib/seo.ts`); a longer title stands alone rather than being cut.
   - Article meta descriptions are whole sentences of the article's own description, at most 160 characters, or a word-boundary cut ending in an ellipsis (`metaDescriptionFor()`). `npm run audit:articles` fails on a description that is cut mid-word, contains markup, or is duplicated.
   - Known gap: 16 article titles are longer than 60 characters, and several project descriptions exceed 160. They are the owner's wording and display truncated, not wrongly.
2. **Entity-Rich Technical Vocabulary:**
   - Mentions exact RFCs, protocol names, API symbols, and error codes (e.g., `SHAppBarMessage`, `ABM_NEW`, `Supavisor`, `emaxconnsession`, `NWPathMonitor`, `ModelContext`, `WMI Win32_Bios`, `RFC 4180`).
3. **Structured Data Markup:**
   - Every page: `Person` and `WebSite`. Articles: `BlogPosting` (`headline`, `datePublished`, `dateModified`, `author`, `image`), `BreadcrumbList`, and `FAQPage` where the article has question sections.
   - Projects: `CreativeWork` on the overview, `TechArticle` on the case study (dates from the project's git history). No `SoftwareApplication`: the pages describe work, they do not offer software.
4. **Internal Link Mesh:**
   - Every article links to its originating project case study and 2–4 related deep-dive articles using context-rich anchor text.
   - Breadcrumb navigation and contextual footer links ensure zero orphan pages.
5. **Real-World Evidence & Truthfulness:**
   - No fabricated benchmarks or inflated claims.
   - Exact test counts (685 unit tests, 84 assertions, 9,811 test cases) and latency figures (0.240 ms) match verifiable repository artifacts.

---

## 4. Technical SEO Architecture

1. **Rendering and caching:**
   - Public pages are prerendered (static, or regenerated hourly where they list articles) and served from the CDN cache. Until 2026-12-08 every page was rendered per request and sent `Cache-Control: private, no-store`, because the root layout read the session cookie. See `docs/ARCHITECTURE.md` §3 for the two-tree design that fixed it.
   - `robots.ts` disallows `/api/`, `/admin` and `/access/verify`. `/access` is crawlable and `noindex`.
2. **Canonical URL hygiene:**
   - Every indexable page declares its own canonical on `https://www.rukon.dev/...`; the apex host redirects to `www`. The 404 page declares none.
   - The sitemap lists only indexable HTML pages, with `lastmod` only where a real modification date is recorded.
3. **Core Web Vitals:**
   - No field data is recorded in this document. Earlier figures here (FCP under 0.8 s, LCP under 1.2 s, CLS 0.00) were not measurements and have been removed. Read real values from Search Console (Core Web Vitals report) or PageSpeed Insights once the site has enough traffic for field data.
   - Lab values from `npm run check:browser` are a regression check on a local build, not a ranking signal.

---

## 5. Measurement & Monitoring

**Google Analytics 4.** Loaded by the official Google tag only when `NEXT_PUBLIC_GA_ID` is set (Vercel, Production only) and only for anonymous visitors. Page views come from Enhanced Measurement ("Page changes based on browser history events"); the code sends none, so do not add a manual `page_view`. To verify after a deploy: open the site in a private window, then GA4 > Reports > Realtime should show the visit and exactly one `page_view` per navigation (DebugView with the Tag Assistant shows the events one by one).

**Google Search Console.** The domain carries a `google-site-verification` DNS record. In the property:
1. Sitemaps: submit `https://www.rukon.dev/sitemap.xml`. Remove any separately submitted `/index.md` or `/llms-full.txt`.
2. Pages (indexing): watch "Not indexed" reasons. Expected and fine: `/access` under "Excluded by 'noindex' tag". Not expected: project or article URLs under "Crawled, currently not indexed" or "Duplicate without user-selected canonical".
3. Performance: review clicks, impressions, CTR and position by query and by page monthly. Pages with impressions and a CTR well below their position's norm are the ones whose title or description to revisit.
4. Core Web Vitals and HTTPS reports: check after any change to rendering or images.
5. After any deploy that changes metadata: URL Inspection > Test live URL on `/`, one project page and one article, and confirm the rendered HTML and the canonical. The full procedure is in `docs/SEARCH_CONSOLE.md`.

**Maintenance.**
- Content refreshing: as framework versions change, verify code snippets and append dated updates (set the article's `updated`); bump a project's `updated` in `projects.ts` when its text is materially revised.
- Before a deploy: `npm test`, `npm run audit:articles`, `npm run build`, then `npm run check:site` and `npm run check:browser` against the started build (CI runs all of them).
- Nothing here guarantees a ranking or a citation by an AI system; these are hygiene and measurement steps.
