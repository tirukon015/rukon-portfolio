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
  { from: "/blog/category/operations", to: "/en/blog/category/building-real-systems" },
  { from: "/blog/category/it-systems", to: "/en/blog/category/building-real-systems" },
  { from: "/blog/category/software-engineering", to: "/en/blog/category/full-stack-development" },
  { from: "/blog/category/web-development", to: "/en/blog/category/full-stack-development" },
  { from: "/blog/category/business-automation", to: "/en/blog/category/ai-and-automation" },
  { from: "/blog/category/ui-ux", to: "/en/blog/category/ui-ux-and-product" },
  {
    from: "/blog/why-production-operations-need-digital-systems",
    to: "/en/blog/common-problems-manual-production-tracking",
  },
  // Aliases redirected to authentic project URLs
  { from: "/work/enterprise-device-operations", to: "/en/work/rpoms" },
  { from: "/work/enterprise-device-operations/case-study", to: "/en/work/rpoms/case-study" },
  { from: "/work/device-print-engine", to: "/en/work/rpoms-print-engine" },
  { from: "/work/device-print-engine/case-study", to: "/en/work/rpoms-print-engine/case-study" },
  { from: "/work/device-vision-grading", to: "/en/work/rpoms-ai" },
  { from: "/work/device-vision-grading/case-study", to: "/en/work/rpoms-ai/case-study" },
  { from: "/work/asset-inventory-management", to: "/en/work/itms" },
  { from: "/work/asset-inventory-management/case-study", to: "/en/work/itms/case-study" },
  // Projects with a confidential affiliation are served only at their public
  // slugs. Older aliases and the original slugs redirect there, never the other
  // way round, so a redirect never puts a confidential name in the address bar.
  { from: "/work/hardware-qc-tool", to: "/en/work/laptop-lifecycle-platform" },
  { from: "/work/hardware-qc-tool/case-study", to: "/en/work/laptop-lifecycle-platform/case-study" },
  { from: "/work/bbtech-laptop-tool", to: "/en/work/laptop-lifecycle-platform" },
  { from: "/work/bbtech-laptop-tool/case-study", to: "/en/work/laptop-lifecycle-platform/case-study" },
  // Renamed on 2026-12-21: the project is a platform, not a QC tool.
  { from: "/work/laptop-qc-tool", to: "/en/work/laptop-lifecycle-platform" },
  { from: "/work/laptop-qc-tool/case-study", to: "/en/work/laptop-lifecycle-platform/case-study" },
  { from: "/work/bbtech-laptop-inspection-tool", to: "/en/work/driver-inspection-tool" },
  { from: "/work/bbtech-laptop-inspection-tool/case-study", to: "/en/work/driver-inspection-tool/case-study" },
  { from: "/work/device-operations-cleaning", to: "/en/work/router-retest-distribution" },
  { from: "/work/device-operations-cleaning/case-study", to: "/en/work/router-retest-distribution/case-study" },
  { from: "/work/erth-router-distribution", to: "/en/work/router-retest-distribution" },
  { from: "/work/erth-router-distribution/case-study", to: "/en/work/router-retest-distribution/case-study" },
  { from: "/work/erth", to: "/en/work/e-waste-circularity-platform" },
  { from: "/work/erth/case-study", to: "/en/work/e-waste-circularity-platform/case-study" },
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
  { from: "/index.html", to: "/en" },
  { from: "/about", to: "/en#about" },
  { from: "/contact", to: "/en#contact" },
  { from: "/resume", to: "/en/cv" },
  { from: "/cv.pdf", to: "/en/cv" },
  { from: "/projects", to: "/en/work" },
  { from: "/projects/:slug", to: "/en/work/:slug" },
  { from: "/articles", to: "/en/blog" },
  { from: "/rss", to: "/feed.xml" },
  { from: "/rss.xml", to: "/feed.xml" },
  { from: "/blog/feed", to: "/feed.xml" },
];

/**
 * Every English page used to live without a language in its address. Those
 * addresses are indexed, linked and bookmarked, so each moves permanently to
 * the same page under /en, in one hop (the tables above already name /en).
 * The query and, in the browser, the #anchor are carried over.
 *
 * `/` is not here: it chooses a language per visitor (src/app/route.ts). Nor
 * is anything that has no language: the API, the admin area, /access/verify,
 * feeds and text views.
 */
const unprefixedPages = ["/work", "/work/:path+", "/blog", "/blog/:path+", "/cv", "/github", "/access"];

const LOCALES = ":locale(en|de|ms|bn)";

/** The addresses people guess, under a language as well. */
const localizedAliases = [
  { from: "/about", to: "#about" },
  { from: "/contact", to: "#contact" },
  { from: "/resume", to: "/cv" },
  { from: "/projects", to: "/work" },
  { from: "/projects/:slug", to: "/work/:slug" },
  { from: "/articles", to: "/blog" },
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
  { source: `/${LOCALES}/access`, value: "noindex" },
  { source: "/access/:path+", value: "noindex, nofollow" },
  // Copies of the site as plain text, for AI tools. Google listed the long one
  // next to the pages it repeats (97 impressions, no clicks, December 2026).
  { source: "/llms.txt", value: "noindex" },
  { source: "/llms-full.txt", value: "noindex" },
  { source: "/admin/:path*", value: "noindex, nofollow" },
  { source: "/api/:path*", value: "noindex, nofollow" },
  // The session route tree (src/proxy.ts answers 404 to a direct request).
  { source: "/private/:path*", value: "noindex, nofollow" },
  { source: `/${LOCALES}/private/:path*`, value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  // The framework name is of no use to a visitor and of some use to a scanner.
  poweredByHeader: false,
  // app/global-not-found.tsx: the 404 for an address outside every language.
  // There is no single root layout for Next to render its usual one in.
  experimental: { globalNotFound: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The files never change; a new version gets a new name.
      { source: "/fonts/:file*.woff2", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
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
  async rewrites() {
    return [
      // An address outside every language (/wp-admin) gets the English 404
      // page, one cached page for all of them. Without this, app/[locale]
      // would take its first segment for a language. The target is an address
      // no page claims, not Next's own /_not-found: Vercel answers a rewrite
      // to that with status 200. The proxy uses it too. Runs after the routes with a fixed address, so the admin
      // area, feeds and text views are not affected.
      { source: "/:path((?!(?:en|de|ms|bn|api|_next|_vercel)(?:/|$)).+)", destination: "/en/not-found" },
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
      // The first listing page is /blog itself. Here as well as in the page,
      // which Next answers with a doubled Location header once it is cached.
      { source: "/blog/page/1", destination: "/en/blog", permanent: true },
      { source: `/${LOCALES}/blog/page/1`, destination: "/:locale/blog", permanent: true },
      // The laptop platform's old public address, in every language.
      { source: `/${LOCALES}/work/laptop-qc-tool`, destination: "/:locale/work/laptop-lifecycle-platform", permanent: true },
      {
        source: `/${LOCALES}/work/laptop-qc-tool/case-study`,
        destination: "/:locale/work/laptop-lifecycle-platform/case-study",
        permanent: true,
      },
      ...unprefixedPages.map((path) => ({ source: path, destination: `/en${path}`, permanent: true })),
      ...localizedAliases.map(({ from, to }) => ({
        source: `/${LOCALES}${from}`,
        destination: `/:locale${to}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
