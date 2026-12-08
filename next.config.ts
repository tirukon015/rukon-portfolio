import type { NextConfig } from "next";

/**
 * Baseline security headers.
 *
 * The site served none of these. They are all response headers rather than
 * anything the pages have to cooperate with, so none of them can change how
 * the site looks or behaves.
 *
 * Deliberately not included: a Content-Security-Policy. Next injects inline
 * scripts for hydration and the theme provider writes an inline style before
 * paint, so a useful CSP here needs per-request nonces threaded through the
 * document. That is a real change with a real chance of breaking the theme
 * flash-prevention, and it does not belong in a content update.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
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
  outputFileTracingIncludes: {
    "/api/cv/document": ["./private/cv/**/*"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...noIndexSources.map(({ source, value }) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value }],
      })),
    ];
  },
  async redirects() {
    return [
      ...permanentRedirects.map(({ from, to }) => ({ source: from, destination: to, permanent: true })),
      ...aliasRedirects.map(({ from, to }) => ({ source: from, destination: to, permanent: false })),
    ];
  },
};

export default nextConfig;
