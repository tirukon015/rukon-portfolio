#!/usr/bin/env node
/**
 * Functional checks against a running build, over HTTP.
 *
 *   node scripts/check-functions.mjs [--base http://localhost:3100]
 *
 * check-site.mjs covers pages, links, metadata and structured data, and
 * browser-check.mjs covers what needs a real browser. This covers the rest:
 * redirects, error statuses, security headers, the machine-readable files,
 * and every API route's refusals.
 *
 * It never sends a request that would succeed at doing something: no valid
 * form submission, no real password, no token. So it needs no secret, writes
 * no record and sends no email, and it is safe to run against any build.
 */
import http from "node:http";

const args = process.argv.slice(2);
const BASE = (args.includes("--base") ? args[args.indexOf("--base") + 1] : process.env.CHECK_BASE) || "http://localhost:3100";
const ORIGIN = process.env.SITE_ORIGIN || "https://www.rukon.dev";

const failures = [];
let passed = 0;
const check = (name, ok, detail = "") => {
  if (ok) passed++;
  else failures.push(`${name}${detail ? `: ${detail}` : ""}`);
};

const get = (path, init = {}) => fetch(BASE + path, { redirect: "manual", ...init });
const post = (path, body, headers = { "Content-Type": "application/json" }) =>
  get(path, { method: "POST", headers, body: typeof body === "string" ? body : JSON.stringify(body) });
const locationOf = (r) => {
  const l = r.headers.get("location");
  if (!l) return null;
  const u = new URL(l, BASE);
  return u.pathname + u.search + u.hash;
};

// ------------------------------------------------------------ redirects
// One hop each, to a page that answers 200. A chain or a loop fails here.
const redirects = [
  ["/blog/category/operations", "/en/blog/category/building-real-systems", 308],
  ["/blog/category/ui-ux", "/en/blog/category/ui-ux-and-product", 308],
  ["/blog/why-production-operations-need-digital-systems", "/en/blog/common-problems-manual-production-tracking", 308],
  ["/work/enterprise-device-operations", "/en/work/rpoms", 308],
  ["/work/enterprise-device-operations/case-study", "/en/work/rpoms/case-study", 308],
  ["/work/erth", "/en/work/e-waste-circularity-platform", 308],
  ["/about", "/en#about", 307],
  ["/contact", "/en#contact", 307],
  ["/resume", "/en/cv", 307],
  ["/projects", "/en/work", 307],
  ["/projects/rpoms", "/en/work/rpoms", 307],
  ["/articles", "/en/blog", 307],
  ["/rss.xml", "/feed.xml", 307],
  // Pages used to have no language in their address. Permanent, one hop.
  ["/work", "/en/work", 308],
  ["/work/rpoms", "/en/work/rpoms", 308],
  ["/work/rpoms/case-study", "/en/work/rpoms/case-study", 308],
  ["/blog", "/en/blog", 308],
  ["/blog/page/2", "/en/blog/page/2", 308],
  ["/blog/category/ai-and-automation", "/en/blog/category/ai-and-automation", 308],
  ["/blog/one-pure-function-for-preview-and-commit?utm_source=x", "/en/blog/one-pure-function-for-preview-and-commit?utm_source=x", 308],
  ["/cv", "/en/cv", 308],
  ["/access", "/en/access", 308],
  ["/en/blog/page/1", "/en/blog", 308],
  // The guessed addresses work under a language too.
  ["/en/about", "/en#about", 307],
  ["/en/resume", "/en/cv", 307],
  ["/en/projects/rpoms", "/en/work/rpoms", 307],
  // Trailing slashes are removed, so each page has one address.
  ["/en/blog/", "/en/blog", 308],
  ["/en/work/rpoms/", "/en/work/rpoms", 308],
];
for (const [from, to, status] of redirects) {
  const r = await get(from);
  check(`redirect ${from}`, r.status === status && locationOf(r) === to, `got ${r.status} -> ${locationOf(r)}, wanted ${status} -> ${to}`);
  const target = await get(to.split("#")[0]);
  check(`redirect target ${to}`, target.status === 200, `status ${target.status}`);
}

// --------------------------------------------------- the language router
// `/` sends each visitor to a language. The answer depends on the visitor,
// so it must never be cached or permanent.
{
  const visit = (cookie, headers = {}) => get("/?utm_source=x", { headers: { ...headers, ...(cookie ? { cookie } : {}) } });
  const plain = await visit();
  check("/ redirects temporarily", plain.status === 307, `status ${plain.status}`);
  check("/ goes to English and keeps the query", locationOf(plain) === "/en?utm_source=x", locationOf(plain));
  check("/ is never cached", /private/.test(plain.headers.get("cache-control") || "") && /no-store/.test(plain.headers.get("cache-control") || ""), plain.headers.get("cache-control"));
  check("/ varies by cookie", /cookie/i.test(plain.headers.get("vary") || ""), plain.headers.get("vary"));
  check("/ sets no cookie", !plain.headers.get("set-cookie"));
  check("/ follows a saved English preference", locationOf(await visit("portfolio_locale=en")) === "/en?utm_source=x");
  for (const bad of ["xx", "//evil.example", "%0d%0aSet-Cookie:x=1", ""]) {
    check(`/ ignores the preference "${bad}"`, locationOf(await visit(`portfolio_locale=${bad}`)) === "/en?utm_source=x");
  }
  // Off Vercel the country header is the client's own claim and is ignored;
  // on Vercel the platform overwrites it. Either way it cannot cause an error.
  check("/ survives a nonsense country", (await visit("", { "x-vercel-ip-country": "<script>" })).status === 307);

  // A language is either published, or its addresses lead to the fallback.
  const sitemap = await (await get("/sitemap.xml")).text();
  for (const locale of ["de", "ms", "bn"]) {
    if (sitemap.includes(`<loc>${ORIGIN}/${locale}`)) {
      check(`/${locale} is published`, (await get(`/${locale}`)).status === 200);
      continue;
    }
    for (const [path, to] of [["", "/en"], ["/work/rpoms?a=1", "/en/work/rpoms?a=1"], ["/blog", "/en/blog"]]) {
      const r = await get(`/${locale}${path}`);
      check(`disabled /${locale}${path} leads to English`, r.status === 307 && locationOf(r) === to, `${r.status} ${locationOf(r)}`);
      check(`disabled /${locale}${path} is not cached`, /no-store/.test(r.headers.get("cache-control") || ""));
    }
    check(`a saved preference for disabled ${locale} is ignored`, locationOf(await visit(`portfolio_locale=${locale}`)) === "/en?utm_source=x");
    const home = await (await get("/en")).text();
    check(`the page does not offer ${locale}`, !new RegExp(`href="(${ORIGIN})?/${locale}["/]`).test(home));
  }
}

// The deployment's Vercel address is not a second public site. `fetch` cannot
// set Host, so this one request is made with node:http.
if (BASE.startsWith("http://")) {
  const { hostname, port } = new URL(BASE);
  const r = await new Promise((resolve, reject) => {
    http.get({ hostname, port, path: "/work/rpoms?a=1", headers: { host: "rukon-portfolio.vercel.app" } }, (res) => {
      res.resume();
      resolve(res);
    }).on("error", reject);
  });
  check("vercel.app host redirects to the canonical host", r.statusCode === 308 && r.headers.location === `${ORIGIN}/work/rpoms?a=1`, `${r.statusCode} ${r.headers.location}`);
}

// --------------------------------------------------------- error pages
// Next keeps rendered pages as files. Windows and macOS do not tell EN/work from
// en/work, so asking a local server for /EN/work overwrites or reads the cached
// /en/work: the test failed and then broke that page. Linux (CI, production) has
// no such problem and tests the real address; elsewhere a path with no twin.
const sharedCase = process.platform !== "linux" && /localhost|127\.0\.0\.1/.test(BASE);
const UPPERCASE = sharedCase ? "/EN/no-such-page" : "/EN/work";
for (const path of ["/this-route-does-not-exist", "/wp-admin/setup.php", "/xx/work", UPPERCASE, "/en/this-route-does-not-exist", "/en/blog/no-such-article", "/en/work/no-such-project", "/en/work/no-such-project/case-study", "/en/blog/category/no-such-category", "/en/blog/page/9999", "/private", "/en/private", "/en/private/work/rpoms", "/de/private/work"]) {
  const r = await get(path);
  const html = await r.text();
  check(`404 ${path}`, r.status === 404, `status ${r.status}`);
  check(`404 ${path} is noindex`, /<meta name="robots" content="noindex/.test(html));
  check(`404 ${path} claims no canonical`, !/<link rel="canonical"/.test(html));
}

// A query string must not create a second indexable address.
{
  const html = await (await get("/en/blog?utm_source=test&page=2")).text();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  check("canonical ignores the query string", canonical === `${ORIGIN}/en/blog`, `got ${canonical}`);
}

// ------------------------------------------------------ security headers
{
  const r = await get("/en");
  const want = {
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-frame-options": "SAMEORIGIN",
    "strict-transport-security": /max-age=\d+/,
    "permissions-policy": /camera=\(\)/,
  };
  for (const [name, value] of Object.entries(want)) {
    const got = r.headers.get(name) || "";
    check(`header ${name}`, value instanceof RegExp ? value.test(got) : got === value, `got "${got}"`);
  }
  check("no X-Powered-By", !r.headers.get("x-powered-by"), r.headers.get("x-powered-by") || "");
}

// ------------------------------------------------- machine-readable files
const files = [
  ["/robots.txt", /text\/plain/, /Sitemap: https:\/\/www\.rukon\.dev\/sitemap\.xml/],
  ["/sitemap.xml", /xml/, /<urlset/],
  ["/feed.xml", /xml/, /<rss|<feed/],
  ["/llms.txt", /text\/plain/, /^# /],
  ["/llms-full.txt", /text\/plain/, /^# /],
  ["/index.md", /text\/markdown/, /^# /],
  ["/opengraph-image", /image\//, null],
  ["/icon.svg", /image\/svg/, null],
];
for (const [path, type, body] of files) {
  const r = await get(path);
  const text = body ? await r.text() : "";
  check(`${path} status`, r.status === 200, `status ${r.status}`);
  check(`${path} type`, type.test(r.headers.get("content-type") || ""), r.headers.get("content-type") || "");
  if (body) check(`${path} body`, body.test(text));
}

// Every address /llms.txt gives must be one the sitemap also gives, or one
// of the text views: the file cannot point somewhere the site does not index.
{
  const sitemap = await (await get("/sitemap.xml")).text();
  const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  const allowed = new Set([`${ORIGIN}/llms.txt`, `${ORIGIN}/llms-full.txt`, `${ORIGIN}/index.md`, `${ORIGIN}/feed.xml`]);
  const llms = await (await get("/llms.txt")).text();
  const links = [...new Set([...llms.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]))].filter((u) => u.startsWith(ORIGIN));
  const stray = links.filter((u) => !listed.has(u) && !allowed.has(u) && !listed.has(u.replace(/\/$/, "")));
  check("llms.txt links are all in the sitemap", stray.length === 0, stray.slice(0, 5).join(", "));
  check("llms.txt has links", links.length > 20, `${links.length}`);
}

// ------------------------------------------------------------ API routes
const noStoreOrPrivate = (r) => !/public/.test(r.headers.get("cache-control") || "");

// Contact form: every refusal, and no path that sends.
{
  check("contact: GET refused", (await get("/api/contact")).status === 405);
  check("contact: invalid JSON", (await post("/api/contact", "{not json")).status === 400);
  check("contact: empty", (await post("/api/contact", {})).status === 400);
  check("contact: bad email", (await post("/api/contact", { name: "A", email: "nope", subject: "S", message: "M" })).status === 400);
  check("contact: header injection", (await post("/api/contact", { name: "A", email: "a@example.com", subject: "S\r\nBcc: x@example.com", message: "M" })).status === 400);
  check("contact: oversized message", (await post("/api/contact", { name: "A", email: "a@example.com", subject: "S", message: "x".repeat(5001) })).status === 400);
  check("contact: oversized subject", (await post("/api/contact", { name: "A", email: "a@example.com", subject: "x".repeat(201), message: "M" })).status === 400);
}

// CV gate: the document and the contact details need a grant cookie.
{
  for (const path of ["/api/cv/document", "/api/cv/contact"]) {
    const none = await get(path);
    check(`${path}: no cookie`, none.status === 401, `status ${none.status}`);
    check(`${path}: refusal not cacheable`, noStoreOrPrivate(none));
    for (const forged of ["9999999999.forged", "abc", "9999999999.", ".x", "1.1.1"]) {
      const r = await get(path, { headers: { cookie: `cv_access=${forged}` } });
      check(`${path}: forged cookie "${forged}"`, r.status === 401, `status ${r.status}`);
    }
  }
  check("cv request: invalid JSON", (await post("/api/cv/request-access", "{")).status === 400);
  check("cv request: no name", (await post("/api/cv/request-access", { email: "a@example.com" })).status === 400);
  check("cv request: bad email", (await post("/api/cv/request-access", { fullName: "A", email: "nope" })).status === 400);
  const refused = await post("/api/cv/request-access", { fullName: "A", email: "nope" });
  check("cv request: refusal sets no cookie", !refused.headers.get("set-cookie"));
}

// Access requests and the magic link. A deployment without ACCESS_SECRET
// refuses every request with 503 before reading it, which is also correct.
{
  const refused = (r) => r.status === 400 || r.status === 503;
  check("access request: no name", refused(await post("/api/access/request", { email: "a@example.com", reason: "reviewing" })));
  check("access request: bad email", refused(await post("/api/access/request", { name: "A", email: "nope", reason: "reviewing" })));
  check("access request: short reason", refused(await post("/api/access/request", { name: "A", email: "a@example.com", reason: "x" })));
  check("access request: oversized", refused(await post("/api/access/request", { name: "A".repeat(151), email: "a@example.com", reason: "reviewing" })));

  const missing = await get("/access/verify");
  check("verify: no token redirects to the form", [302, 307].includes(missing.status) && locationOf(missing) === "/en/access?error=missing_token", `${missing.status} ${locationOf(missing)}`);
  // Opening a link only shows a confirmation page. Nothing is read or spent
  // until the button on it is pressed, so a mail scanner changes nothing.
  const opened = await get("/access/verify?token=abc.def.ghi");
  const openedHtml = await opened.text();
  check("verify: opening a link shows a confirmation page", opened.status === 200 && /<form method="post" action="\/access\/verify"/.test(openedHtml), `status ${opened.status}`);
  check("verify: opening a link sets no cookie", !opened.headers.get("set-cookie"));
  check("verify: confirmation page is uncacheable and keeps its address from other sites", /no-store/.test(opened.headers.get("cache-control") || "") && opened.headers.get("referrer-policy") === "same-origin");
  const forged = await post("/access/verify", "token=abc.def.ghi", { "Content-Type": "application/x-www-form-urlencoded" });
  check("verify: forged token refused", forged.status === 303 && locationOf(forged) === "/en/access?error=invalid_or_expired", `${forged.status} ${locationOf(forged)}`);
  check("verify: forged token sets no cookie", !forged.headers.get("set-cookie"));
  const crossSite = await post("/access/verify", "token=abc.def.ghi", { "Content-Type": "application/x-www-form-urlencoded", Origin: "https://evil.example" });
  check("verify: cross-site post refused", crossSite.status === 403, `status ${crossSite.status}`);

  check("decision: missing parameters", (await get("/api/access/decision")).status === 400);
  const decision = await get("/api/access/decision?id=x&action=approve&token=forged");
  check("decision: forged token", [403, 503].includes(decision.status), `status ${decision.status}`);
  const decisionPost = await post("/api/access/decision", "id=req_1_abcd1234&action=approve&token=forged", { "Content-Type": "application/x-www-form-urlencoded" });
  check("decision: forged token cannot be posted either", [403, 503].includes(decisionPost.status), `status ${decisionPost.status}`);
}

// Admin: nothing without a session, and a wrong password gets no session.
{
  const login = await post("/api/admin/login", { password: `wrong-${Date.now()}` });
  // 429 when this check has been run several times in a quarter of an hour.
  check("admin login: wrong password", [401, 429, 503].includes(login.status), `status ${login.status}`);
  check("admin login: no cookie on failure", !login.headers.get("set-cookie"));
  check("admin login: empty body", [400, 401, 429, 503].includes((await post("/api/admin/login", {})).status));
  const crossLogin = await post("/api/admin/login", { password: "x" }, { "Content-Type": "application/json", Origin: "https://evil.example" });
  check("admin login: cross-site post refused", [403, 503].includes(crossLogin.status), `status ${crossLogin.status}`);

  const sameSite = { "Content-Type": "application/json", Origin: new URL(BASE).origin };
  const action = await post("/api/admin/requests/some-id/action", { action: "approve" }, sameSite);
  check("admin action: no session", action.status === 401, `status ${action.status}`);
  const forged = await post("/api/admin/requests/some-id/action", { action: "approve" }, { ...sameSite, cookie: "portfolio_admin_session=abababababababababababababababab.9999999999.forged" });
  check("admin action: forged session", forged.status === 401, `status ${forged.status}`);
  const noOrigin = await post("/api/admin/requests/some-id/action", { action: "approve" });
  check("admin action: no Origin header refused", noOrigin.status === 403, `status ${noOrigin.status}`);
  const crossAction = await post("/api/admin/requests/some-id/action", { action: "approve" }, { "Content-Type": "application/json", Origin: "https://evil.example" });
  check("admin action: cross-site post refused", crossAction.status === 403, `status ${crossAction.status}`);

  // The CV upload and its status are the admin's alone.
  check("admin cv: status needs a session", (await get("/api/admin/cv")).status === 401);
  const upload = await get("/api/admin/cv", { method: "PUT", headers: { "Content-Type": "application/pdf", Origin: new URL(BASE).origin }, body: "%PDF-1.7 not really" });
  check("admin cv: upload needs a session", upload.status === 401, `status ${upload.status}`);
  const crossUpload = await get("/api/admin/cv", { method: "PUT", headers: { "Content-Type": "application/pdf", Origin: "https://evil.example" }, body: "%PDF-1.7 not really" });
  check("admin cv: cross-site upload refused", crossUpload.status === 403, `status ${crossUpload.status}`);

  // Language settings: each endpoint refuses without a session, and refuses
  // another site before looking at the session.
  check("admin languages: reading needs a session", (await get("/api/admin/i18n")).status === 401);
  for (const [method, path, body] of [
    ["PUT", "settings", { fallback: "en" }],
    ["PATCH", "languages/de", { enabled: true }],
    ["POST", "countries", { code: "AT", locale: "en", automatic: true }],
    ["PATCH", "countries/DE", { automatic: false }],
    ["DELETE", "countries/DE", undefined],
    ["POST", "restore-defaults", undefined],
  ]) {
    const send = (headers) => get(`/api/admin/i18n/${path}`, { method, headers: { "Content-Type": "application/json", ...headers }, body: body && JSON.stringify(body) });
    const none = await send(sameSite);
    check(`admin languages: ${method} ${path} needs a session`, none.status === 401, `status ${none.status}`);
    check(`admin languages: ${method} ${path} refusal is not cached`, /no-store/.test(none.headers.get("cache-control") || ""));
    const cross = await send({ Origin: "https://evil.example" });
    check(`admin languages: ${method} ${path} cross-site refused`, cross.status === 403, `status ${cross.status}`);
    check(`admin languages: ${method} ${path} without Origin refused`, (await send({})).status === 403);
  }
  {
    const page = await get("/admin/language-settings");
    const html = await page.text();
    check("language settings page: asks for a password", /type="password"/.test(html) && !/Global fallback/.test(html));
    check("language settings page: noindex", /noindex/.test(page.headers.get("x-robots-tag") || ""));
  }

  // Sign-out changes state, so it is POST only and same-site only.
  check("logout: GET refused", (await get("/api/access/logout")).status === 405 && (await get("/api/admin/logout")).status === 405);
  check("logout: no Origin header refused", (await post("/api/access/logout", {})).status === 403 && (await post("/api/admin/logout", {})).status === 403);

  const page = await get("/admin/access-requests");
  const html = await page.text();
  check("admin page: asks for a password", /type="password"/.test(html));
  check("admin page: shows no request data", !/Total Audit Logs/i.test(html));
  check("admin page: noindex header", /noindex/.test(page.headers.get("x-robots-tag") || ""));
  check("admin page: noindex meta", /<meta name="robots" content="noindex/.test(html));
}

// Private media: authorized sessions only, and no path out of its folder.
{
  check("media: no session", (await get("/api/media/anything.png")).status === 401);
  check("media: traversal", [400, 401, 404].includes((await get("/api/media/..%2F..%2Fpackage.json")).status));
  check("media: forged session", (await get("/api/media/anything.png", { headers: { cookie: "portfolio_auth_session=x.9999999999.forged" } })).status === 401);
}

// A forged visitor session must get the public page, not an error and not
// the authorized one.
{
  const r = await get("/en/work", { headers: { cookie: "portfolio_auth_session=x.9999999999.forged" } });
  const html = await r.text();
  check("forged session: page still renders", r.status === 200);
  check("forged session: no authorized bar", !/Authorized session|Sign out/i.test(html));
}

// The CV is not a file this site serves. The only way to it is the gated route.
{
  for (const path of ["/private/cv/Touhidul-Islam-Rukon-CV.pdf", "/cv/Touhidul-Islam-Rukon-CV.pdf", "/Touhidul-Islam-Rukon-CV.pdf", "/_next/static/media/Touhidul-Islam-Rukon-CV.pdf", "/api/media/../cv/Touhidul-Islam-Rukon-CV.pdf"]) {
    const r = await get(path);
    const type = r.headers.get("content-type") || "";
    check(`cv not served at ${path}`, r.status !== 200 || !/pdf/.test(type), `status ${r.status} ${type}`);
  }
  const gated = await get("/api/cv/document");
  check("cv document: 401 without a grant", gated.status === 401 && /no-store/.test(gated.headers.get("cache-control") || ""));
}

// Content-Security-Policy and the other security headers, on every kind of response.
{
  for (const path of ["/", "/en", "/en/work/rpoms", "/en/blog", "/en/cv", "/en/access", "/admin/access-requests", "/admin/language-settings", "/api/cv/document", "/no-such-page"]) {
    const r = await get(path);
    const csp = r.headers.get("content-security-policy") || "";
    const missing = ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'"].filter((d) => !csp.includes(d));
    check(`csp on ${path}`, missing.length === 0, `missing ${missing.join(", ") || "header"}`);
    check(`csp on ${path} has no unsafe-eval or wildcard source`, !/unsafe-eval/.test(csp) && !/(^|[\s;])\*([\s;]|$)/.test(csp) && !/\shttps?:(\s|;|$)/.test(csp));
    check(`hsts on ${path}`, /max-age=\d{8}/.test(r.headers.get("strict-transport-security") || ""));
    check(`nosniff on ${path}`, r.headers.get("x-content-type-options") === "nosniff");
    check(`referrer-policy on ${path}`, Boolean(r.headers.get("referrer-policy")));
    check(`frame protection on ${path}`, r.headers.get("x-frame-options") === "SAMEORIGIN");
    check(`permissions-policy on ${path}`, /camera=\(\)/.test(r.headers.get("permissions-policy") || ""));
  }
}

// Cross-site form posts are refused before anything is read.
{
  const cross = { "Content-Type": "application/json", Origin: "https://evil.example" };
  check("contact: cross-site post refused", (await post("/api/contact", { name: "A", email: "a@example.com", subject: "S", message: "M" }, cross)).status === 403);
  check("cv request: cross-site post refused", (await post("/api/cv/request-access", { fullName: "A", email: "a@example.com" }, cross)).status === 403);
  check("access request: cross-site post refused", [403, 503].includes((await post("/api/access/request", { name: "A", email: "a@example.com", reason: "reviewing" }, cross)).status));
  // The hidden field: accepted and discarded, so a script learns nothing.
  const honeypot = await post("/api/contact", { name: "A", email: "a@example.com", subject: "S", message: "M", website: "http://spam.example" });
  check("contact: honeypot submission discarded", honeypot.status === 200);
}

// API responses are kept out of search indexes.
for (const path of ["/api/contact", "/api/cv/document", "/api/access/decision"]) {
  const r = await get(path);
  check(`${path}: X-Robots-Tag`, /noindex/.test(r.headers.get("x-robots-tag") || ""));
}

// -----------------------------------------------------------------------
console.log(`check-functions: ${BASE}`);
console.log(`passed: ${passed}, failed: ${failures.length}`);
for (const f of failures) console.log(`  FAIL  ${f}`);
console.log(failures.length ? "check-functions: FAILED" : "check-functions: OK");
process.exit(failures.length ? 1 : 0);
