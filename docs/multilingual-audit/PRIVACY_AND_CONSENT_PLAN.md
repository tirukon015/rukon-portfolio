# Privacy, Cookie Consent & GDPR / TDDDG Compliance Plan

**Scope:** Decision 6 evaluation covering Google Analytics 4 (`_ga`), strictly necessary cookies, `portfolio_locale` preference cookie, stateless GeoIP processing, and privacy documentation—with particular attention to Germany (`DE`) and EU visitors.

---

## 1. Regulatory & Practical Context

Because `rukon.dev` is actively targeting clients and employers in **Germany**, two EU/German frameworks apply to any website serving visitors in the EEA:
1. **GDPR (DSGVO):** Governs personal data processing (contact form submissions, access request records, CV access records, IP addresses during transit, analytics identifiers).
2. **German TDDDG §25 (Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz, formerly TTDSG):** Governs storing or reading information on a visitor's device (cookies and `localStorage`).
   - **§25(1):** Requires clear, informed, prior opt-in consent for non-essential storage/access (such as GA4 `_ga` cookies).
   - **§25(2) Nr. 2:** Exempts storage **strictly necessary** to provide an explicit service requested by the user.

---

## 2. Complete Cookie & Browser Storage Audit

| Name | Storage Type | Purpose | Duration | Legal Category | Consent Required? |
| --- | --- | --- | --- | --- | --- |
| `portfolio_auth_session` | Cookie (`HttpOnly`, `Secure`, `SameSite=Lax`) | Verifies approved confidential portfolio access session | 7–90 days | Strictly Necessary (user requested access) | **No** |
| `portfolio_admin_session` | Cookie (`HttpOnly`, `Secure`, `SameSite=Lax`) | Owner admin authentication | 24 hours | Strictly Necessary (owner only) | **No** |
| `cv_access` | Cookie (`HttpOnly`, `Secure`, `SameSite=Lax`) | Verifies CV download grant after form submit | 12 hours | Strictly Necessary (user requested CV) | **No** |
| `theme` | `localStorage` (`next-themes`) | Remembers Light / Dark / Premium Black preference | Persistent | Functional / Strictly Necessary | **No** |
| `portfolio_locale` *(proposed)* | Cookie (`Secure`, `SameSite=Lax`) | Remembers manual language choice **only** when visitor clicks switcher and admin enabled preferences | 1 year | Functional / Strictly Necessary (explicitly requested by visitor) | **No** |
| `portfolio_consent` *(proposed)* | Cookie / `localStorage` | Stores visitor's analytics consent decision (`necessary` \| `analytics`) | 6–12 months | Strictly Necessary (records consent state) | **No** |
| `_ga`, `_ga_*` *(existing GA4)* | Cookies (`gtag.js`) | Google Analytics 4 audience & traffic measurement | Up to 2 years | **Non-Essential Analytics** | **Yes (Opt-In)** |

---

## 3. Stateless GeoIP Processing (Zero Personal Data Stored)

- Visitor IP -> MaxMind `GeoLite2-Country.mmdb` lookup runs **in memory** inside the Ubuntu Node.js process solely to derive the 2-letter country code (`DE`, `MY`, `BD`, etc.) for routing `/`.
- **No raw IP address, country code, or GeoIP lookup event is logged or persisted in PostgreSQL.**
- Rate-limiting (`src/lib/rate-limit.ts`) already stores only a truncated SHA-256 hash in `rate_limits` and purges windows older than 24 hours.
- **GDPR Basis:** Legitimate interest in routing first-time visitors to an appropriate language (Art. 6(1)(f) GDPR), with zero retention and zero third-party GeoIP data processors.

---

## 4. Recommended Implementation for GA4 Consent

### Option A (Recommended — Keep GA4 with Opt-In Consent Gate)
1. **Default Closed (Privacy-by-Design):**
   - Do **not** load `<GoogleTag gaId={gaId} />` on initial page load until `portfolio_consent === "analytics"`.
   - Maintain existing exclusion: `app/private` and `/admin/*` **never** load GA4 regardless of consent (`docs/ARCHITECTURE.md` §3).
2. **Minimal, Design-System-Native Consent Bar:**
   - Small floating/bottom card styled with existing `--color-bg-elevated`, `--color-border-strong`, and button primitives (`src/components/ui/button.tsx`), localized in `en`, `de`, `ms`, `bn`.
   - Equal visual weight buttons (required under German/EU guidance—no dark patterns): **"Accept analytics"** and **"Essential only"**.
   - Link to `/{locale}/privacy`.
3. **Revocation / Change Consent:**
   - Add a **"Privacy & Cookies"** link in `src/components/layout/footer.tsx` opening the privacy page and/or reopening the consent preference dialog.
   - If a visitor switches from `analytics` back to `necessary`, set `window["ga-disable-" + gaId] = true` (reusing the existing `AnalyticsOptOut` mechanism in `src/components/analytics/google-analytics.tsx`) and expire existing `_ga` cookies on client side.

### Option B (Zero-Banner Alternative)
If the owner prefers **no cookie banner at all** on a minimalist portfolio:
- Unset `NEXT_PUBLIC_GA_ID` (completely disabling GA4), relying instead on privacy-preserving server/Cloudflare aggregate metrics without client cookies. Under Option B, **every remaining cookie/storage item is strictly necessary**, so no consent banner is legally required.

*(Decision 6 defaults to **Option A** unless the owner selects Option B during Phase 0 sign-off.)*

---

## 5. Planned Privacy Notice (`/{locale}/privacy`)

Create a clean, static, localized Privacy Notice page (linked from the Footer and Consent Bar) covering:
1. **Controller:** Touhidul Islam Rukon (`tirukon015@gmail.com`).
2. **Data Processed & Purposes:**
   - **Contact Form (`/api/contact`):** Name, email, subject, message -> emailed via **Resend**; retained only in owner inbox for correspondence.
   - **Confidential Access Requests (`/access`):** Name, email, company, role, reason -> stored in PostgreSQL `access_requests` + `access_audit_logs` to manage NDA approvals.
   - **CV Gate (`/cv`):** Full name, email -> stored in PostgreSQL `cv_access_requests` (`cv_access` 12h cookie).
   - **Language Detection & Preference:** Ephemeral local GeoLite2 lookup (no IP stored); optional `portfolio_locale` cookie when manually chosen.
   - **Infrastructure:** Cloudflare Tunnel / Edge transit security & DDoS protection; self-hosted Ubuntu server.
   - **Analytics (if accepted):** Google Analytics 4 (`_ga` cookies), opt-in only, revocable anytime.
3. **Visitor Rights (GDPR Art. 15–21):** Access, rectification, deletion, restriction, and withdrawal of consent via `tirukon015@gmail.com`.
4. **SEO:** `/{locale}/privacy` is indexable (`index, follow`) with localized metadata and `hreflang`.
