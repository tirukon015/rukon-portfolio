import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content-Security-Policy.
 *
 * Every public page is prerendered and served from the edge cache, so there is
 * no request in which to mint a nonce: a nonce-based policy would make every
 * page dynamic and undo that. This is the policy Next documents for static
 * pages instead. It keeps 'unsafe-inline' for scripts and styles, because the
 * framework's hydration data, the theme script that runs before first paint
 * and the JSON-LD blocks are all inline.
 *
 * What it still does: nothing loads from, connects to, frames, or posts a form
 * to an origin that is not listed here. An injected script could not pull code
 * from elsewhere or send data anywhere but this site and Google Analytics,
 * plugins are off, and the page cannot be framed by another site.
 *
 * The Google entries are the ones Google lists for GA4 without Signals.
 * Fonts are self-hosted by next/font and there are no third-party images.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com${isDev ? " ws:" : ""}`,
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  // Only where the site is really served over HTTPS: on a plain-HTTP local
  // server this would send the browser looking for https://localhost.
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

/**
 * Security headers, on every response.
 */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Older browsers; frame-ancestors above is the modern equivalent.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/**
 * Old URLs, kept working.
 *
 * On 2026-09-24 the blog's six categories were folded into six clusters, and
 * one article was merged into the one it duplicated. Every URL that existed
 * before still answers, with a permanent redirect to where the content lives
 * now, so nothing indexed or linked breaks.
 */
const permanentRedirects = [
  { from: "/blog/category/operations", to: "/blog/category/building-real-systems" },
  { from: "/blog/category/it-systems", to: "/blog/category/building-real-systems" },
  { from: "/blog/category/software-engineering", to: "/blog/category/full-stack-development" },
  { from: "/blog/category/web-development", to: "/blog/category/full-stack-development" },
  { from: "/blog/category/business-automation", to: "/blog/category/ai-and-automation" },
  { from: "/blog/category/ui-ux", to: "/blog/category/ui-ux-and-product" },
  {
    from: "/blog/why-production-operations-need-digital-systems",
    to: "/blog/common-problems-manual-production-tracking",
  },
  // Aliases redirected to authentic project URLs
  { from: "/work/enterprise-device-operations", to: "/work/rpoms" },
  { from: "/work/enterprise-device-operations/case-study", to: "/work/rpoms/case-study" },
  { from: "/work/device-print-engine", to: "/work/rpoms-print-engine" },
  { from: "/work/device-print-engine/case-study", to: "/work/rpoms-print-engine/case-study" },
  { from: "/work/device-vision-grading", to: "/work/rpoms-ai" },
  { from: "/work/device-vision-grading/case-study", to: "/work/rpoms-ai/case-study" },
  { from: "/work/asset-inventory-management", to: "/work/itms" },
  { from: "/work/asset-inventory-management/case-study", to: "/work/itms/case-study" },
  // Projects with a confidential affiliation are served only at their public
  // slugs. Older aliases and the original slugs redirect there, never the other
  // way round, so a redirect never puts a confidential name in the address bar.
  { from: "/work/hardware-qc-tool", to: "/work/laptop-qc-tool" },
  { from: "/work/hardware-qc-tool/case-study", to: "/work/laptop-qc-tool/case-study" },
  { from: "/work/bbtech-laptop-tool", to: "/work/laptop-qc-tool" },
  { from: "/work/bbtech-laptop-tool/case-study", to: "/work/laptop-qc-tool/case-study" },
  { from: "/work/bbtech-laptop-inspection-tool", to: "/work/driver-inspection-tool" },
  { from: "/work/bbtech-laptop-inspection-tool/case-study", to: "/work/driver-inspection-tool/case-study" },
  { from: "/work/device-operations-cleaning", to: "/work/router-retest-distribution" },
  { from: "/work/device-operations-cleaning/case-study", to: "/work/router-retest-distribution/case-study" },
  { from: "/work/erth-router-distribution", to: "/work/router-retest-distribution" },
  { from: "/work/erth-router-distribution/case-study", to: "/work/router-retest-distribution/case-study" },
  { from: "/work/erth", to: "/work/e-waste-circularity-platform" },
  { from: "/work/erth/case-study", to: "/work/e-waste-circularity-platform/case-study" },
];

/**
 * URLs people type or tools guess that the site has no page for.
 *
 * About and Contact are homepage sections and the résumé lives at /cv, so
 * /about, /contact and /resume returned 404 to anyone who tried the obvious
 * address. Feed readers commonly probe /rss.xml. These are temporary (307),
 * not permanent: if a standalone page is added at one of them later, no
 * browser or crawler will have cached the redirect.
 */
const aliasRedirects = [
  { from: "/about", to: "/#about" },
  { from: "/contact", to: "/#contact" },
  { from: "/resume", to: "/cv" },
  { from: "/cv.pdf", to: "/cv" },
  { from: "/projects", to: "/work" },
  { from: "/projects/:slug", to: "/work/:slug" },
  { from: "/articles", to: "/blog" },
  { from: "/rss", to: "/feed.xml" },
  { from: "/rss.xml", to: "/feed.xml" },
  { from: "/blog/feed", to: "/feed.xml" },
];

/**
 * Routes that must never be indexed, said in a response header as well as in
 * the page. A header covers responses that have no <head> (redirects, JSON,
 * the token route), and unlike robots.txt it removes a URL from an index
 * rather than only asking crawlers not to fetch it.
 */
const noIndexSources = [
  // The request form may be fetched and its links followed; it is only kept
  // out of the index, which is what its own robots meta tag says too.
  { source: "/access", value: "noindex" },
  { source: "/access/:path+", value: "noindex, nofollow" },
  { source: "/admin/:path*", value: "noindex, nofollow" },
  { source: "/api/:path*", value: "noindex, nofollow" },
  // The session route tree (src/proxy.ts answers 404 to a direct request).
  { source: "/private/:path*", value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  // The framework name is of no use to a visitor and of some use to a scanner.
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...noIndexSources.map(({ source, value }) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value }],
      })),
      // The addresses of these two pages contain a token. Listed after the
      // site-wide rule so that this value is the one sent.
      ...["/access/verify", "/api/access/decision"].map((source) => ({
        source,
        headers: [{ key: "Referrer-Policy", value: "same-origin" }],
      })),
    ];
  },
  async redirects() {
    return [
      // The production deployment also answers on its Vercel address. One
      // public host: everything there moves to the canonical one. Preview
      // deployments have other host names and are not affected.
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "rukon-portfolio.vercel.app" }],
        destination: "https://www.rukon.dev/:path*",
        permanent: true,
      },
      ...permanentRedirects.map(({ from, to }) => ({ source: from, destination: to, permanent: true })),
      ...aliasRedirects.map(({ from, to }) => ({ source: from, destination: to, permanent: false })),
    ];
  },
};

export default nextConfig;
