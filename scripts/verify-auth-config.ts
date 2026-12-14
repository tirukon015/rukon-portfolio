/**
 * Authentication configuration tests.
 *
 *   tsx --conditions=react-server scripts/verify-auth-config.ts
 *
 * Covers what happens when a secret is missing, too short, a retired public
 * default, or rotated; that tokens are validated strictly; that the routes
 * answer 503 rather than fall back; and that no secret value reaches a log or
 * a response. It runs with no database on purpose: everything here must hold
 * before storage is reachable. scripts/verify-database.ts covers the rest.
 */
import { createHmac } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  getSecret,
  isSecretConfigured,
  MissingSecretError,
  requireSecret,
  type SecretName,
} from "../src/lib/access/secrets";
import {
  ADMIN_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  approveAccessRequest,
  createAdminSession,
  isAccessConfigured,
  isAdminLoginConfigured,
  submitAccessRequest,
  verifyAccessSession,
  verifyAdminPassword,
  verifyAdminSession,
  verifyDecisionToken,
  verifyMagicToken,
} from "../src/lib/access/service";
import { setDbForTests } from "../src/lib/db/client";
import { sessionRouteFor } from "../src/lib/access/session-routing";
import { createGrantToken, isGrantConfigured, verifyGrantToken } from "../src/lib/cv-access/grant";
import { POST as adminLogin } from "../src/app/api/admin/login/route";
import { POST as accessRequest } from "../src/app/api/access/request/route";

let passed = 0;
let failed = 0;

function assert(condition: boolean, name: string, detail?: string) {
  if (condition) {
    passed++;
    console.log(`  [PASS] ${name}`);
  } else {
    failed++;
    console.log(`  [FAIL] ${name} ${detail ? "- " + detail : ""}`);
  }
}

// Everything the code under test logs is captured, then searched for secrets.
const captured: string[] = [];
for (const level of ["error", "warn", "info"] as const) {
  console[level] = (...args: unknown[]) => {
    captured.push(args.map((a) => (a instanceof Error ? `${a.name}: ${a.message}` : String(a))).join(" "));
  };
}

const NAMES: SecretName[] = ["ACCESS_SECRET", "ADMIN_SECRET", "ADMIN_PASSWORD", "CV_ACCESS_SECRET"];
const env = process.env as Record<string, string | undefined>;

function configure(mode: "production" | "development", values: Partial<Record<SecretName, string>> = {}) {
  env.NODE_ENV = mode;
  for (const name of NAMES) delete env[name];
  delete env.RESEND_API_KEY; // no test may send email
  delete env.EMAIL_FROM;
  for (const [name, value] of Object.entries(values)) env[name] = value;
}

// Test-only values. Distinct, so a leak can be traced to the variable.
const GOOD = {
  ACCESS_SECRET: "test-access-secret-0123456789abcdef-0123456789",
  ADMIN_SECRET: "test-admin-secret-0123456789abcdef-01234567890",
  ADMIN_PASSWORD: "test-admin-password-42",
  CV_ACCESS_SECRET: "test-cv-secret-0123456789abcdef",
} satisfies Record<SecretName, string>;
const ROTATED = {
  ACCESS_SECRET: "rotated-access-secret-fedcba9876543210-fedcba98",
  ADMIN_SECRET: "rotated-admin-secret-fedcba9876543210-fedcba987",
  ADMIN_PASSWORD: "rotated-admin-password-43",
  CV_ACCESS_SECRET: "rotated-cv-secret-fedcba9876543210",
} satisfies Record<SecretName, string>;

// The defaults this repository used to ship. Assembled from pieces so the
// values are not written out in the source again.
const RETIRED = {
  ACCESS_SECRET: ["rukon", "portfolio", "access", "hmac", "key", "2026"].join("-"),
  ADMIN_SECRET: ["rukon", "admin", "access", "key", "2026"].join("-"),
  ADMIN_PASSWORD: ["rukon", "2026"].join(""),
  CV_ACCESS_SECRET: ["rukon", "portfolio", "secure", "cv", "access", "key", "2026"].join("-"),
} satisfies Record<SecretName, string>;

const hmac = (payload: string, secret: string) => createHmac("sha256", secret).update(payload).digest("base64url");
const nowSeconds = () => Math.floor(Date.now() / 1000);
const throwsMissing = (fn: () => unknown, variable: SecretName) => {
  try {
    fn();
    return false;
  } catch (err) {
    return err instanceof MissingSecretError && err.variable === variable;
  }
};
const rejectsMissing = async (fn: () => Promise<unknown>, variable: SecretName) => {
  try {
    await fn();
    return false;
  } catch (err) {
    return err instanceof MissingSecretError && err.variable === variable;
  }
};

// Well-formed identifiers, so a rejection below is about the signature or the
// expiry and not about the shape of the id.
const RID = "req_1_abcd1234";
const RID2 = "req_2_abcd1234";
const SID = "ab".repeat(16);
const NONCE = "cd".repeat(16);
const adminToken = (expiry: number | string, secret: string, sid = SID) =>
  `${sid}.${expiry}.${hmac(`admin:${sid}:${expiry}`, secret)}`;
const sessionToken = (expiry: number | string, secret: string, id = RID) =>
  `${id}.${expiry}.${NONCE}.${hmac(`${id}:${expiry}:${NONCE}`, secret)}`;

// No database for this whole suite, whatever the environment says.
setDbForTests(null);

const jsonRequest = (url: string, body: unknown, ip = "203.0.113.10") =>
  new Request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });

async function main() {
  console.log("==================================================");
  console.log("AUTHENTICATION CONFIGURATION SUITE");
  console.log("==================================================\n");

  // ------------------------------------------------------------------
  console.log("1. Production with no secrets configured (fail closed)...");
  configure("production");
  for (const name of NAMES) {
    assert(getSecret(name) === null, `${name} unset -> no secret, no fallback`);
    assert(throwsMissing(() => requireSecret(name), name), `${name} unset -> requireSecret throws MissingSecretError`);
  }
  assert(!isAccessConfigured(), "Visitor access reports not configured");
  assert(!isAdminLoginConfigured(), "Admin sign-in reports not configured");
  assert(!isGrantConfigured(), "CV grant reports not configured");
  assert(await rejectsMissing(() => createAdminSession(), "ADMIN_SECRET"), "Admin session cannot be minted");
  assert(throwsMissing(() => verifyAdminPassword(RETIRED.ADMIN_PASSWORD), "ADMIN_PASSWORD"), "Old default password is not accepted; check refuses to run");
  assert(createGrantToken() === null, "CV grant cannot be minted");

  let submitError: unknown;
  try {
    await submitAccessRequest({ name: "Test", email: "test@example.com", reason: "config test" });
  } catch (err) {
    submitError = err;
  }
  assert(submitError instanceof MissingSecretError, "Access request is refused before anything is recorded");
  let approveError: unknown;
  try {
    await approveAccessRequest("req_0_deadbeef");
  } catch (err) {
    approveError = err;
  }
  assert(approveError instanceof MissingSecretError, "Approval is refused without the signing secret");

  // The exploit this change closes: tokens forged with the public defaults.
  const future = nowSeconds() + 3600;
  assert(!(await verifyAdminSession(adminToken(future, RETIRED.ADMIN_SECRET))), "Admin session forged with the old default key is rejected");
  assert(!verifyDecisionToken(RID, hmac(`${RID}:decision`, RETIRED.ACCESS_SECRET)), "Decision link forged with the old default key is rejected");
  assert(!(await verifyMagicToken(`${RID}.aa.${hmac(`${RID}:aa`, RETIRED.ACCESS_SECRET)}`)).valid, "Magic link forged with the old default key is rejected");
  assert(!(await verifyAccessSession(sessionToken(future, RETIRED.ACCESS_SECRET))), "Visitor session forged with the old default key is rejected");
  assert(!verifyGrantToken(`${future}.${hmac(String(future), RETIRED.CV_ACCESS_SECRET)}`), "CV grant forged with the old default key is rejected");

  // ------------------------------------------------------------------
  console.log("\n2. Production with invalid values...");
  for (const name of NAMES) {
    configure("production", { ...GOOD, [name]: "short" });
    assert(!isSecretConfigured(name), `${name} too short -> rejected`);
    configure("production", { ...GOOD, [name]: "   " });
    assert(!isSecretConfigured(name), `${name} blank -> rejected`);
    configure("production", { ...GOOD, [name]: RETIRED[name] });
    assert(!isSecretConfigured(name), `${name} set to its retired public default -> rejected`);
  }
  configure("production", { ...GOOD, ADMIN_PASSWORD: RETIRED.ADMIN_PASSWORD });
  assert(!isAdminLoginConfigured(), "Admin sign-in is disabled while the password is the retired default");

  // ------------------------------------------------------------------
  console.log("\n3. Production with valid secrets (existing behaviour preserved)...");
  configure("production", GOOD);
  assert(isAdminLoginConfigured() && isGrantConfigured(), "Admin sign-in and the CV grant report configured");
  assert(!isAccessConfigured(), "Visitor access needs a database as well as its secret, and reports not configured without one");
  const stubDb = { query: async () => ({ rows: [], rowCount: 0 }), transaction: async <T,>(fn: (tx: never) => Promise<T>) => fn(stubDb as never) };
  setDbForTests(stubDb);
  assert(isAccessConfigured(), "Visitor access reports configured once a database is present");
  setDbForTests(null);

  const admin = await createAdminSession();
  assert(await verifyAdminSession(admin), "Admin session round-trips");
  const [adminSid, adminExpiry, adminSig] = admin.split(".");
  assert(/^[a-f0-9]{32}$/.test(adminSid), "Admin session carries a random 128-bit id");
  assert((await createAdminSession()).split(".")[0] !== adminSid, "Two admin sessions never share an id");
  assert(Number(adminExpiry) - nowSeconds() <= 86400 && Number(adminExpiry) - nowSeconds() > 86000, "Admin session expires in 24 hours");
  assert(!(await verifyAdminSession(`${adminSid}.${Number(adminExpiry) + 1}.${adminSig}`)), "Admin session with an edited expiry is rejected");
  assert(!(await verifyAdminSession(`${adminSid}.${adminExpiry}.${adminSig.slice(0, -2)}`)), "Admin session with a truncated signature is rejected");
  assert(!(await verifyAdminSession(undefined)) && !(await verifyAdminSession("")) && !(await verifyAdminSession("a.b.c")), "Missing or malformed admin session is rejected");
  assert(!(await verifyAdminSession(`${"e".repeat(32)}.${adminExpiry}.${adminSig}`)), "Admin session with a swapped session id is rejected");
  assert(!(await verifyAdminSession(`${future}.${hmac(`admin:${future}`, GOOD.ADMIN_SECRET)}`)), "Admin session in the pre-database two-part format is rejected");
  const past = nowSeconds() - 10;
  assert(!(await verifyAdminSession(adminToken(past, GOOD.ADMIN_SECRET))), "Expired admin session is rejected even with a valid signature");
  for (const odd of ["1e99", "Infinity", "", " 9999999999", "0x7fffffff"]) {
    assert(!(await verifyAdminSession(adminToken(odd, GOOD.ADMIN_SECRET))), `Non-numeric expiry ${JSON.stringify(odd)} is rejected even when signed`);
  }
  assert(!(await verifyAdminSession(adminToken(future, GOOD.ACCESS_SECRET))), "Admin session signed with the visitor key is rejected");

  assert(verifyAdminPassword(GOOD.ADMIN_PASSWORD), "Correct admin password is accepted");
  assert(!verifyAdminPassword(GOOD.ADMIN_PASSWORD + "x") && !verifyAdminPassword("wrong"), "Wrong admin password is rejected");
  assert(!verifyAdminPassword(GOOD.ADMIN_SECRET), "The signing secret is not accepted as the password");
  assert(!verifyAdminPassword(undefined) && !verifyAdminPassword(12345) && !verifyAdminPassword(["x"]) && !verifyAdminPassword(""), "Non-string or empty password is rejected");

  assert(verifyDecisionToken(RID, hmac(`${RID}:decision`, GOOD.ACCESS_SECRET)), "Decision link signed with the configured key verifies");
  assert(!verifyDecisionToken(RID2, hmac(`${RID}:decision`, GOOD.ACCESS_SECRET)), "Decision link for another request is rejected");
  assert(!verifyDecisionToken(RID, "x") && !verifyDecisionToken(RID, ""), "Short or empty decision token is rejected without throwing");
  assert(!verifyDecisionToken("../etc", hmac("../etc:decision", GOOD.ACCESS_SECRET)), "A correctly signed decision token for a malformed id is rejected");

  assert(!(await verifyMagicToken("")).valid && !(await verifyMagicToken("a.b")).valid && !(await verifyMagicToken("a.b.c")).valid, "Malformed magic link is rejected");
  assert(!(await verifyMagicToken(`${RID}.aa.${hmac(`${RID}:aa`, GOOD.ACCESS_SECRET)}`)).valid, "A correctly signed magic link is refused when there is no database to check it against");
  assert(!(await verifyAccessSession(sessionToken(future, GOOD.ACCESS_SECRET))), "A correctly signed visitor session is refused when there is no database to check it against");
  assert(!(await verifyAccessSession(`${RID}.${future}.${hmac(`${RID}:${future}`, GOOD.ACCESS_SECRET)}`)), "Visitor session in the pre-database three-part format is rejected");
  assert(!(await verifyAccessSession("")) && !(await verifyAccessSession("a.b.c")), "Malformed visitor session is rejected");
  assert(!(await verifyAccessSession(sessionToken(past, GOOD.ACCESS_SECRET))), "Expired visitor session is rejected even with a valid signature");

  const grant = createGrantToken();
  assert(Boolean(grant) && verifyGrantToken(grant ?? undefined), "CV grant round-trips");
  assert(!verifyGrantToken(`${past}.${hmac(String(past), GOOD.CV_ACCESS_SECRET)}`), "Expired CV grant is rejected");
  assert(!verifyGrantToken(`1e99.${hmac("1e99", GOOD.CV_ACCESS_SECRET)}`), "CV grant with a non-numeric expiry is rejected");
  assert(!verifyGrantToken(undefined) && !verifyGrantToken("nodot") && !verifyGrantToken(".sig"), "Missing or malformed CV grant is rejected");

  // ------------------------------------------------------------------
  console.log("\n4. Secret rotation invalidates everything the old secret signed...");
  configure("production", GOOD);
  const oldAdmin = await createAdminSession();
  const oldGrant = createGrantToken();
  const oldDecision = hmac(`${RID}:decision`, GOOD.ACCESS_SECRET);
  configure("production", ROTATED);
  assert(!(await verifyAdminSession(oldAdmin)), "Admin session from before ADMIN_SECRET rotation is rejected");
  assert(!verifyGrantToken(oldGrant ?? undefined), "CV grant from before CV_ACCESS_SECRET rotation is rejected");
  assert(!verifyDecisionToken(RID, oldDecision), "Decision link from before ACCESS_SECRET rotation is rejected");
  assert(!verifyAdminPassword(GOOD.ADMIN_PASSWORD) && verifyAdminPassword(ROTATED.ADMIN_PASSWORD), "Only the new admin password works after rotation");
  assert(await verifyAdminSession(await createAdminSession()), "New sessions work with the rotated secret");

  // ------------------------------------------------------------------
  console.log("\n5. Development with nothing configured...");
  configure("development");
  for (const name of ["ACCESS_SECRET", "ADMIN_SECRET", "CV_ACCESS_SECRET"] as const) {
    const generated = getSecret(name);
    assert(Boolean(generated) && generated!.length >= 32, `${name} gets a random per-process key`);
    assert(getSecret(name) === generated, `${name} generated key is stable within the process`);
    assert(generated !== RETIRED[name], `${name} generated key is not the retired default`);
  }
  assert(getSecret("ACCESS_SECRET") !== getSecret("ADMIN_SECRET"), "Generated keys differ per purpose");
  assert(getSecret("ADMIN_PASSWORD") === null, "The admin password is never generated");
  assert(!isAdminLoginConfigured(), "Admin sign-in stays disabled in development until a password is set");
  configure("development", { ACCESS_SECRET: "short" });
  assert(getSecret("ACCESS_SECRET") === null, "A configured but invalid value is not silently replaced in development");

  // ------------------------------------------------------------------
  console.log("\n6. Routes...");
  configure("production");
  let res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: RETIRED.ADMIN_PASSWORD }));
  let text = await res.text();
  assert(res.status === 503, "POST /api/admin/login answers 503 when unconfigured", `got ${res.status}`);
  assert(!res.headers.get("set-cookie"), "No cookie is set by an unconfigured admin login");
  assert(!/ADMIN_|SECRET|PASSWORD/.test(text), "The 503 body names no variable");

  configure("production", { ADMIN_PASSWORD: GOOD.ADMIN_PASSWORD });
  res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: GOOD.ADMIN_PASSWORD }));
  assert(res.status === 503 && !res.headers.get("set-cookie"), "Admin login answers 503 when only the password is set (no signing secret)");

  configure("production", GOOD);
  res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: "wrong-password" }, "203.0.113.20"));
  assert(res.status === 401 && !res.headers.get("set-cookie"), "Wrong password answers 401 with no cookie");
  res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: RETIRED.ADMIN_PASSWORD }, "203.0.113.20"));
  assert(res.status === 401, "The old default password answers 401");
  res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: GOOD.ADMIN_PASSWORD }, "203.0.113.20"));
  const cookie = res.headers.get("set-cookie") ?? "";
  assert(res.status === 200 && cookie.startsWith(`${ADMIN_COOKIE_NAME}=`), "Correct password answers 200 and sets the admin cookie");
  assert(/HttpOnly/i.test(cookie) && /Secure/i.test(cookie) && /SameSite=lax/i.test(cookie), "Admin cookie is HttpOnly, Secure, SameSite=Lax");
  assert(/Max-Age=86400/i.test(cookie), "Admin cookie lasts 24 hours");
  const cookieValue = decodeURIComponent(cookie.split(";")[0].slice(ADMIN_COOKIE_NAME.length + 1));
  assert(await verifyAdminSession(cookieValue), "The cookie the route sets is a valid admin session");
  res = await adminLogin(new Request("http://localhost/api/admin/login", { method: "POST", body: "{not json" }));
  assert(res.status === 400, "Malformed body answers 400");

  let last = 0;
  for (let i = 0; i < 6; i++) {
    last = (await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: `guess-${i}` }, "203.0.113.30"))).status;
  }
  assert(last === 429, "Sixth failed attempt from one address answers 429", `got ${last}`);
  res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: GOOD.ADMIN_PASSWORD }, "203.0.113.30"));
  assert(res.status === 429, "A blocked address stays blocked even with the right password");
  assert(Number(res.headers.get("retry-after")) > 0, "The 429 says when to try again");
  res = await adminLogin(jsonRequest("http://localhost/api/admin/login", { password: GOOD.ADMIN_PASSWORD }, "203.0.113.31"));
  assert(res.status === 200, "Another address is not affected by the block");

  configure("production");
  res = await accessRequest(jsonRequest("http://localhost/api/access/request", { name: "Test", email: "test@example.com", reason: "config test" }));
  text = await res.text();
  assert(res.status === 503, "POST /api/access/request answers 503 when unconfigured", `got ${res.status}`);
  assert(!/ACCESS_|SECRET/.test(text), "The 503 body names no variable");

  // ------------------------------------------------------------------
  console.log("\n7. Nothing leaked, nothing written...");
  assert(!fs.existsSync(path.join(process.cwd(), "private", "data", "access-requests.json")) || !/writeFileSync|readFileSync/.test(fs.readFileSync(path.join(process.cwd(), "src", "lib", "access", "store.ts"), "utf-8")), "The access store no longer reads or writes a JSON file");
  const log = captured.join("\n");
  const secretValues = [...Object.values(GOOD), ...Object.values(ROTATED), ...Object.values(RETIRED)];
  assert(!secretValues.some((v) => log.includes(v)), "No secret value appears in anything logged");
  assert(/\[auth-config\] ADMIN_SECRET is not set/.test(log), "A missing secret is reported once by name, for the operator");
  assert(captured.filter((l) => l.includes("ADMIN_SECRET is not set")).length === 1, "The missing-secret notice is not repeated");
  const missing = new MissingSecretError("ADMIN_PASSWORD");
  assert(missing.message === "ADMIN_PASSWORD is not configured.", "MissingSecretError carries the variable name only");

  // No hard-coded fallback for anything secret-like anywhere in src/.
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (full.includes(path.join("content", "posts"))) continue; // article text, not code
        walk(full);
      } else if (/\.(ts|tsx)$/.test(entry.name)) {
        const source = fs.readFileSync(full, "utf-8");
        if (/process\.env\.\w*(SECRET|PASSWORD|TOKEN|KEY)\w*\s*(\|\||\?\?)\s*["'`]/.test(source)) offenders.push(full);
      }
    }
  };
  walk(path.join(process.cwd(), "src"));
  assert(offenders.length === 0, "No source file gives a secret a literal fallback", offenders.join(", "));

  // ------------------------------------------------------------------
  console.log("\nSession routing (public tree is cookie-free, private tree verifies)...");
  const route = (p: string, cookie: boolean) => {
    const r = sessionRouteFor(p, cookie);
    return r.action === "rewrite" ? `rewrite:${r.pathname}` : r.action;
  };
  // No cookie: nothing is ever rewritten to the session tree.
  for (const p of ["/", "/en", "/en/work", "/de/work/rpoms", "/en/work/rpoms/case-study", "/ms/blog", "/en/blog/some-article", "/bn/cv", "/en/access"]) {
    assert(route(p, false) === "pass", `No cookie: ${p} stays on the public tree`);
  }
  // The session tree has no public address, with or without a cookie.
  for (const p of ["/private", "/private/", "/private/work/rpoms", "/PRIVATE/work", "/Private/blog/x", "/en/private", "/de/private/work", "/en/Private/blog/x"]) {
    assert(route(p, false) === "not-found", `Direct request for ${p} without a cookie is refused`);
    assert(route(p, true) === "not-found", `Direct request for ${p} with a cookie is refused`);
  }
  // A cookie moves page requests, and only page requests, to the session tree.
  assert(route("/en", true) === "rewrite:/en/private", "Cookie: /en is rendered by the session tree");
  assert(route("/de/work/rpoms", true) === "rewrite:/de/private/work/rpoms", "Cookie: a project page is rendered by the session tree");
  assert(route("/de/work/rpoms/case-study", true) === "rewrite:/de/private/work/rpoms/case-study", "Cookie: a case study is rendered by the session tree");
  assert(route("/de/blog/category/ai-and-automation", true) === "rewrite:/de/private/blog/category/ai-and-automation", "Cookie: a category page is rendered by the session tree");
  assert(route("/de/blog/page/2", true) === "rewrite:/de/private/blog/page/2", "Cookie: a listing page is rendered by the session tree");
  for (const p of ["/", "/work", "/blog/some-article", "/en/access/verify", "/en/blog/some-article/opengraph-image", "/en/work/a/b/c", "/en/unknown", "/api/media/rpoms/x.png", "/api/access/logout", "/admin/access-requests", "/access/verify", "/blog/some-article/opengraph-image", "/feed.xml", "/sitemap.xml", "/work/a/b/c", "/unknown"]) {
    assert(route(p, true) === "pass", `Cookie: ${p} is not rewritten`);
  }

  // The session tree is the only place a page reads the session, and it does.
  const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf-8");
  const filesUnder = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const full = path.join(dir, e.name);
      return e.isDirectory() ? filesUnder(full) : /\.(ts|tsx)$/.test(e.name) ? [full] : [];
    });
  const READS_SESSION = /isAuthorizedSession|isAdminSession|from "next\/headers"/;
  const publicTree = filesUnder(path.join(process.cwd(), "src", "app", "[locale]"))
    .filter((f) => !f.includes(`${path.sep}private${path.sep}`));
  assert(publicTree.length > 15, "The public tree was found", String(publicTree.length));
  const leaks = publicTree.filter((f) => READS_SESSION.test(fs.readFileSync(f, "utf-8")));
  assert(leaks.length === 0, "No page in the public (prerendered) tree reads a cookie or a session", leaks.join(", "));
  for (const rel of ["src/components/layout/document.tsx", "src/components/layout/site-chrome.tsx", "src/lib/i18n/server.ts", "src/lib/i18n/page-config.ts"]) {
    assert(!READS_SESSION.test(read(rel)), `${rel} reads no cookie and no session`);
  }
  const views = filesUnder(path.join(process.cwd(), "src", "components", "pages"));
  assert(views.every((f) => !READS_SESSION.test(fs.readFileSync(f, "utf-8"))), "Shared page views take isAuthorized as a prop and read no session themselves");
  assert(/await isAuthorizedSession\(\)/.test(read("src/app/[locale]/private/layout.tsx")), "The session layout verifies the session");
  for (const rel of ["src/app/[locale]/private/work/page.tsx", "src/app/[locale]/private/work/[slug]/page.tsx", "src/app/[locale]/private/work/[slug]/case-study/page.tsx", "src/app/[locale]/private/blog/[slug]/page.tsx"]) {
    assert(/isAuthorizedSession\(\)/.test(read(rel)), `${rel} verifies the session itself`);
  }
  const publicPages = ["src/app/[locale]/(site)/work/page.tsx", "src/app/[locale]/(site)/work/[slug]/page.tsx", "src/app/[locale]/(site)/work/[slug]/case-study/page.tsx", "src/app/[locale]/(site)/blog/[slug]/page.tsx"];
  assert(publicPages.every((rel) => /isAuthorized=\{false\}/.test(read(rel))), "Public routes render the public projection unconditionally");

  // The proxy's matcher repeats the cookie names as literals; they must not drift.
  const proxySource = read("src/proxy.ts");
  assert(proxySource.includes(`key: "${SESSION_COOKIE_NAME}"`) && proxySource.includes(`key: "${ADMIN_COOKIE_NAME}"`), "Proxy matcher names both session cookies exactly");
  assert(SESSION_COOKIE_NAME === "portfolio_auth_session" && ADMIN_COOKIE_NAME === "portfolio_admin_session", "Cookie names are unchanged");
  assert(!/verifyAccessSession|verifyAdminSession|getSecret|requireSecret|process\.env/.test(proxySource), "The proxy makes no access decision and reads no secret");

  console.log("\n==================================================");
  console.log(`SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log("==================================================");
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.log("Suite crashed:", err instanceof Error ? err.stack : err);
  process.exit(1);
});
