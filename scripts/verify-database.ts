/**
 * Database, authentication and authorization tests against a real PostgreSQL.
 *
 *   DATABASE_URL=postgres://.../portfolio_test \
 *     tsx --conditions=react-server scripts/verify-database.ts
 *
 * The database is wiped at the start, so the suite refuses to run unless the
 * database name contains "test". Without DATABASE_URL it is skipped (exit 0)
 * and says so: a skipped suite is reported as skipped, never as passed.
 */
import { execFileSync } from "node:child_process";
import { createHmac } from "node:crypto";
import fs from "node:fs";
import { isDeepStrictEqual } from "node:util";
import os from "node:os";
import path from "node:path";
import { closeDb, getDb, requireDb, setDbForTests } from "../src/lib/db/client";
import {
  ADMIN_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  approveAccessRequest,
  createAdminSession,
  endAccessSession,
  endAdminSession,
  getAccessAuditLogs,
  getAccessRequest,
  listAccessRequests,
  reissueMagicLink,
  rejectAccessRequest,
  revokeAccessRequest,
  submitAccessRequest,
  verifyAccessSession,
  verifyAdminSession,
  verifyMagicToken,
} from "../src/lib/access/service";
import { RATE_LIMITS, hitRateLimit, isRateLimited } from "../src/lib/rate-limit";
import { getStoredCVInfo, loadCVDocument, saveCVDocument } from "../src/lib/cv-access/document";
import { createGrantToken, grantCookie } from "../src/lib/cv-access/grant";
import { POST as adminLogin } from "../src/app/api/admin/login/route";
import { POST as adminLogout } from "../src/app/api/admin/logout/route";
import { POST as adminAction } from "../src/app/api/admin/requests/[id]/action/route";
import { GET as adminCvGet, PUT as adminCvPut } from "../src/app/api/admin/cv/route";
import { POST as accessRequest } from "../src/app/api/access/request/route";
import { POST as accessLogout } from "../src/app/api/access/logout/route";
import { GET as decisionGet, POST as decisionPost } from "../src/app/api/access/decision/route";
import { GET as verifyGet, POST as verifyPost } from "../src/app/access/verify/route";
import { POST as cvRequest } from "../src/app/api/cv/request-access/route";
import { GET as i18nGet } from "../src/app/api/admin/i18n/route";
import { PUT as i18nSettingsPut } from "../src/app/api/admin/i18n/settings/route";
import { PATCH as i18nLanguagePatch } from "../src/app/api/admin/i18n/languages/[locale]/route";
import { setLocaleContentForTests } from "../src/content/locales";
import { DEFAULT_CONFIG, SAFE_CONFIG, chooseLocale, type I18nConfig } from "../src/lib/i18n/config";
import {
  I18nSettingsError,
  addCountry,
  forgetI18nConfig,
  getI18nConfig,
  listI18nAudit,
  readI18nConfig,
  removeCountry,
  restoreDefaults,
  setLanguageEnabled,
  updateCountry,
  updateSettings,
} from "../src/lib/i18n/config-store";
import { GET as cvDocument } from "../src/app/api/cv/document/route";
import { POST as contact } from "../src/app/api/contact/route";

const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.log("DATABASE SUITE: SKIPPED (DATABASE_URL is not set). Nothing was tested.");
  process.exit(0);
}
if (!/test/i.test(new URL(url).pathname)) {
  console.log('DATABASE SUITE: REFUSED. The database name must contain "test"; this suite deletes every row.');
  process.exit(1);
}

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

const captured: string[] = [];
for (const level of ["error", "warn", "info"] as const) {
  console[level] = (...args: unknown[]) => {
    captured.push(args.map((a) => (a instanceof Error ? `${a.name}: ${a.message}` : String(a))).join(" "));
  };
}

const env = process.env as Record<string, string | undefined>;
env.NODE_ENV = "production";
env.ACCESS_SECRET = "test-access-secret-0123456789abcdef-0123456789";
env.ADMIN_SECRET = "test-admin-secret-0123456789abcdef-01234567890";
env.ADMIN_PASSWORD = "test-admin-password-42";
env.CV_ACCESS_SECRET = "test-cv-secret-0123456789abcdef";
delete env.RESEND_API_KEY; // no test may send email
delete env.EMAIL_FROM;
delete env.CV_DOCUMENT_URL;

const ORIGIN = "https://www.rukon.dev";
const hmac = (payload: string, secret: string) => createHmac("sha256", secret).update(payload).digest("base64url");
const tokenOf = (magicLink: string) => new URL(magicLink).searchParams.get("token") as string;
let ipCounter = 0;
const freshIp = () => `198.51.100.${(ipCounter += 1)}`;

type Init = {
  method?: string;
  json?: unknown;
  form?: Record<string, string>;
  body?: BodyInit;
  cookie?: string;
  origin?: string | null;
  ip?: string;
  headers?: Record<string, string>;
};

function req(pathname: string, init: Init = {}) {
  const headers: Record<string, string> = {
    "x-forwarded-for": init.ip ?? freshIp(),
    host: "www.rukon.dev",
    "x-forwarded-proto": "https",
    ...init.headers,
  };
  if (init.origin !== null) headers.origin = init.origin ?? ORIGIN;
  if (init.cookie) headers.cookie = init.cookie;
  let body: BodyInit | undefined = init.body;
  if (init.json !== undefined) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(init.json);
  } else if (init.form) {
    headers["content-type"] = "application/x-www-form-urlencoded";
    body = new URLSearchParams(init.form).toString();
  }
  return new Request(`${ORIGIN}${pathname}`, { method: init.method ?? (body ? "POST" : "GET"), headers, body });
}
const cookieFrom = (res: Response, name: string) => {
  const header = res.headers.get("set-cookie") ?? "";
  const match = header
    .split(/,(?=\s*[^;,=\s]+=)/)
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split(";")[0].slice(name.length + 1)) : "";
};
const params = (id: string) => ({ params: Promise.resolve({ id }) });
const PERSON = {
  name: "Test Person",
  email: "person@example.com",
  company: "Example Ltd",
  role: "Recruiter",
  reason: "Reviewing a candidate",
};
const ALL_TABLES =
  "access_audit_logs, access_requests, cv_access_requests, admin_sessions, rate_limits, private_documents, i18n_audit_logs, country_language_mappings, i18n_settings, supported_languages, schema_migrations";

async function main() {
  // Looked up on every call: several tests close the pool on purpose.
  const db = { query: <T extends Record<string, unknown>>(text: string, p?: unknown[]) => requireDb().query<T>(text, p) };
  const sql = async <T extends Record<string, unknown>>(text: string, p: unknown[] = []) =>
    (await db.query<T>(text, p)).rows;
  const count = async (table: string) => Number((await sql<{ n: number }>(`SELECT count(*)::int AS n FROM ${table}`))[0].n);
  const nodeEnv = process.env as NodeJS.ProcessEnv;

  console.log("==================================================");
  console.log("DATABASE, AUTHENTICATION AND AUTHORIZATION SUITE");
  console.log("==================================================\n");

  // ------------------------------------------------------------------
  console.log("1. Migrations...");
  await db.query(`DROP TABLE IF EXISTS ${ALL_TABLES} CASCADE`);
  const migrate = (...args: string[]) =>
    execFileSync(process.execPath, ["scripts/db-migrate.mjs", ...args], { env: nodeEnv, encoding: "utf8" });
  const first = migrate();
  assert(/3 applied/.test(first), "A fresh database gets every migration applied", first.trim());
  assert(/0 applied, 3 already in place/.test(migrate()), "Running it again applies nothing");
  assert(/applied\s+001_initial\.sql[\s\S]*applied\s+002_i18n_settings\.sql[\s\S]*applied\s+003_enable_translations\.sql/.test(migrate("--status")), "--status lists them as applied");
  const tables = (await sql<{ tablename: string }>("SELECT tablename FROM pg_tables WHERE schemaname = 'public'"))
    .map((r) => r.tablename)
    .sort();
  for (const t of ALL_TABLES.split(", ")) {
    assert(tables.includes(t), `Table ${t} exists`);
  }
  assert(!first.includes(url!) && !first.includes(new URL(url!).host), "The migration output does not contain the connection string");
  // A changed file must stop the run.
  await db.query("UPDATE schema_migrations SET checksum = 'tampered'");
  let tamperStopped = false;
  try {
    execFileSync(process.execPath, ["scripts/db-migrate.mjs"], { env: nodeEnv, encoding: "utf8", stdio: "pipe" });
  } catch {
    tamperStopped = true;
  }
  assert(tamperStopped, "A migration whose file changed after it was applied stops the run");
  await db.query(`DROP TABLE IF EXISTS ${ALL_TABLES} CASCADE`);
  migrate();

  // ------------------------------------------------------------------
  console.log("\n2. Schema constraints...");
  const rejects = async (text: string, p: unknown[] = []) => {
    try {
      await db.query(text, p);
      return false;
    } catch {
      return true;
    }
  };
  assert(await rejects("INSERT INTO access_requests (id, name, email, reason, status) VALUES ('req_1_aaaaaaaa','a','a@b.c','reason','owner')"), "An unknown status is refused by the database");
  assert(await rejects("INSERT INTO access_requests (id, name, email, reason, status) VALUES ('req_1_aaaaaaaa','a','a@b.c','reason','approved')"), "An approval with no expiry is refused by the database");
  assert(await rejects("INSERT INTO access_requests (id, name, email, reason) VALUES ('req_1_aaaaaaaa','','a@b.c','reason')"), "An empty name is refused by the database");
  assert(await rejects("INSERT INTO access_audit_logs (request_id, action) VALUES ('req_missing', 'approved')"), "An audit event for a request that does not exist is refused (foreign key)");
  assert(await rejects("INSERT INTO access_audit_logs (action) VALUES ('made_up')"), "An unknown audit action is refused");
  assert(await rejects("INSERT INTO private_documents (name, content_type, bytes, sha256) VALUES ('x','application/pdf', ''::bytea, 'x')"), "An empty document is refused");
  assert((await count("access_requests")) === 0, "Refused rows left nothing behind");

  // ------------------------------------------------------------------
  console.log("\n3. Request lifecycle and persistence...");
  const created = await submitAccessRequest(PERSON);
  assert(created.outcome === "created", "A new request is recorded");
  const id = created.outcome === "created" ? created.request.id : "";
  assert((await submitAccessRequest({ ...PERSON, email: "PERSON@example.com" })).outcome === "duplicate", "A second open request from the same address (any case) is not a second record");
  assert((await count("access_requests")) === 1, "Exactly one row is stored");

  // "Persistence": a different connection pool sees the same data.
  await closeDb();
  const reread = await getAccessRequest(id);
  assert(reread?.status === "pending" && reread.email === "person@example.com" && reread.company === "Example Ltd", "The request survives the connection pool being closed and reopened");
  assert(!("magicToken" in (reread ?? {})) && !("sessionToken" in (reread ?? {})), "A request object carries no token");
  assert((await listAccessRequests()).length === 1, "The admin list returns it");

  const injection = await submitAccessRequest({ name: "x'); DROP TABLE access_requests; --", email: "inject@example.com", reason: "'; DELETE FROM access_requests; --" });
  const injectionId = injection.outcome === "created" ? injection.request.id : "";
  assert(injection.outcome === "created" && (await count("access_requests")) === 2, "SQL in a field is stored as text and executes nothing");
  assert((await getAccessRequest("req_1_abcd1234")) === null && (await getAccessRequest("' OR 1=1 --")) === null, "Unknown and malformed ids find nothing");

  assert((await approveAccessRequest("req_9_deadbeef")) === null, "Approving a request that does not exist returns nothing");
  assert((await revokeAccessRequest(id)) === null, "A pending request cannot be revoked");
  assert((await reissueMagicLink(id)) === null, "A pending request cannot be issued a link");

  const approval = await approveAccessRequest(id, 7);
  assert(approval?.request.status === "approved" && Boolean(approval.request.expiresAt), "Approval sets the status and an expiry");
  assert(approval?.emailed === false, "With no visitor email configured the link is not reported as emailed");
  const days = (Date.parse(approval!.request.expiresAt!) - Date.now()) / 86400000;
  assert(days > 6.99 && days < 7.01, "Access lasts the requested 7 days");
  const capped = await approveAccessRequest(injectionId, 99999);
  assert((Date.parse(capped!.request.expiresAt!) - Date.now()) / 86400000 <= 90.01, "A grant is capped at 90 days");

  const stored = (await sql<{ magic_token_hash: string; session_nonce: string | null }>("SELECT magic_token_hash, session_nonce FROM access_requests WHERE id = $1", [id]))[0];
  const magic = tokenOf(approval!.magicLink);
  assert(/^[a-f0-9]{64}$/.test(stored.magic_token_hash) && stored.magic_token_hash !== magic && !JSON.stringify(stored).includes(magic), "Only a hash of the magic link is stored");

  // ------------------------------------------------------------------
  console.log("\n4. Magic links and visitor sessions...");
  const [idPart, rawPart, sigPart] = magic.split(".");
  assert(!(await verifyMagicToken(`${idPart}.${rawPart}.${sigPart.slice(0, -2)}xx`)).valid, "A magic link with an edited signature is rejected");
  assert(!(await verifyMagicToken(`${idPart}.${"0".repeat(48)}.${hmac(`${idPart}:${"0".repeat(48)}`, env.ACCESS_SECRET!)}`)).valid, "A correctly signed link that was never issued is rejected");
  const used = await verifyMagicToken(magic);
  assert(used.valid && Boolean(used.sessionToken), "The issued magic link is accepted");
  assert(!(await verifyMagicToken(magic)).valid, "The same magic link is rejected the second time (single use)");
  const session = used.sessionToken!;
  assert(await verifyAccessSession(session), "The session it returned is valid");
  assert(Math.abs((used.maxAge ?? 0) - 7 * 86400) < 60, "The session lasts as long as the grant");
  const [sId, sExp, sNonce, sSig] = session.split(".");
  assert(!(await verifyAccessSession(`${sId}.${Number(sExp) + 60}.${sNonce}.${sSig}`)), "A session with an extended expiry is rejected");
  assert(!(await verifyAccessSession(`${sId}.${sExp}.${"f".repeat(32)}.${hmac(`${sId}:${sExp}:${"f".repeat(32)}`, env.ACCESS_SECRET!)}`)), "A correctly signed session with a nonce the server never issued is rejected");
  assert(!(await verifyAccessSession(`${sId}.${sExp}.${sNonce}.${hmac(`${sId}:${sExp}:${sNonce}`, env.ADMIN_SECRET!)}`)), "A session signed with the admin key is rejected");
  assert(!(await verifyAdminSession(session)), "A visitor session is not an admin session");

  // Two people racing the same link: exactly one wins.
  const reissued = await reissueMagicLink(id);
  assert(Boolean(reissued) && (await verifyAccessSession(session)), "A new link can be issued without ending the live session");
  const racers = await Promise.all(Array.from({ length: 8 }, () => verifyMagicToken(tokenOf(reissued!.magicLink))));
  const winners = racers.filter((r) => r.valid);
  assert(winners.length === 1, "Eight simultaneous uses of one link produce exactly one session", `${winners.length} succeeded`);
  const session2 = winners[0]?.sessionToken ?? "";
  assert(!(await verifyAccessSession(session)) && (await verifyAccessSession(session2)), "Signing in again replaces the earlier session");

  await endAccessSession(session2);
  assert(!(await verifyAccessSession(session2)), "After sign-out the same cookie value is rejected (server-side invalidation)");
  const afterLogout = await reissueMagicLink(id);
  const session3 = (await verifyMagicToken(tokenOf(afterLogout!.magicLink))).sessionToken!;
  assert(await verifyAccessSession(session3), "A fresh link signs the visitor in again");

  const resubmit = await submitAccessRequest(PERSON);
  assert(resubmit.outcome === "link-reissued" && (await count("access_requests")) === 2, "Submitting the form again with an approved address creates no new request");

  await db.query("UPDATE access_requests SET expires_at = now() - interval '1 minute' WHERE id = $1", [id]);
  assert(!(await verifyAccessSession(session3)), "A session is rejected once the grant has expired, even though the cookie has not");
  assert((await reissueMagicLink(id)) === null, "An expired grant cannot be issued a new link");
  await db.query("UPDATE access_requests SET expires_at = now() + interval '7 days' WHERE id = $1", [id]);
  assert(await verifyAccessSession(session3), "(grant restored for the next checks)");

  const unusedLink = tokenOf((await reissueMagicLink(id))!.magicLink);
  assert((await revokeAccessRequest(id))?.status === "revoked", "The owner can revoke an approval");
  assert(!(await verifyAccessSession(session3)), "Revocation ends the live session immediately");
  assert(!(await verifyMagicToken(unusedLink)).valid, "Revocation kills an unused magic link too");
  assert((await rejectAccessRequest(id)) === null, "A revoked request cannot be rejected");
  const reapproved = await approveAccessRequest(id, 1);
  assert(reapproved?.request.status === "approved" && !(await verifyAccessSession(session3)), "Re-approval issues a new link and does not revive an old session");
  assert((await rejectAccessRequest(id, "No longer needed"))?.decisionReason === "No longer needed", "An approval can be rejected, with a reason");
  assert(!(await verifyMagicToken(tokenOf(reapproved!.magicLink))).valid, "Rejection kills the link that approval issued");

  // ------------------------------------------------------------------
  console.log("\n5. Admin sessions...");
  const admin = await createAdminSession();
  assert(await verifyAdminSession(admin), "An admin session is valid after sign-in");
  const adminRows = await sql<{ id_hash: string }>("SELECT id_hash FROM admin_sessions");
  assert(adminRows.length === 1 && !admin.includes(adminRows[0].id_hash), "The session is recorded as a hash, not as the cookie value");
  const aExp = admin.split(".")[1];
  assert(!(await verifyAdminSession(`${"9".repeat(32)}.${aExp}.${hmac(`admin:${"9".repeat(32)}:${aExp}`, env.ADMIN_SECRET!)}`)), "A correctly signed admin session the server never issued is rejected");
  await db.query("UPDATE admin_sessions SET expires_at = now() - interval '1 second'");
  assert(!(await verifyAdminSession(admin)), "An admin session past its recorded expiry is rejected");
  await db.query("UPDATE admin_sessions SET expires_at = now() + interval '1 day'");
  await endAdminSession(admin);
  assert(!(await verifyAdminSession(admin)), "After admin sign-out the same cookie value is rejected");

  // ------------------------------------------------------------------
  console.log("\n6. Shared rate limiting...");
  await db.query("DELETE FROM rate_limits");
  const results = [];
  for (let i = 0; i < RATE_LIMITS.contact.limit + 1; i++) results.push(await hitRateLimit("contact", "203.0.113.50"));
  assert(results.slice(0, -1).every((r) => r.allowed) && !results.at(-1)!.allowed, "The limit allows exactly the configured number of hits");
  assert(results.at(-1)!.retryAfterSeconds > 0 && results.at(-1)!.retryAfterSeconds <= RATE_LIMITS.contact.windowSeconds, "A refused hit says when to retry");
  await closeDb();
  assert(!(await hitRateLimit("contact", "203.0.113.50")).allowed, "The count is in the database: a new connection pool (another instance) is still limited");
  assert((await hitRateLimit("contact", "203.0.113.51")).allowed, "Another client is not affected");
  const buckets = await sql<{ bucket: string }>("SELECT bucket FROM rate_limits");
  assert(buckets.every((b) => !b.bucket.includes("203.0.113")), "No address is stored in the clear");
  const burst = await Promise.all(Array.from({ length: 20 }, () => hitRateLimit("cvRequest", "203.0.113.60")));
  const burstAllowed = burst.filter((r) => r.allowed).length;
  assert(burstAllowed === RATE_LIMITS.cvRequest.limit, "Twenty simultaneous hits are counted exactly (atomic upsert)", `${burstAllowed} allowed`);
  setDbForTests(null);
  assert((await hitRateLimit("contact", "203.0.113.50")).allowed, "Without a database the limiter falls back to memory and does not fail");
  setDbForTests(undefined);

  // ------------------------------------------------------------------
  console.log("\n7. Admin routes: authentication, authorization, CSRF...");
  await db.query("DELETE FROM rate_limits");
  let res = await adminLogin(req("/api/admin/login", { json: {} }));
  assert(res.status === 401, "Sign-in with no password answers 401");
  res = await adminLogin(req("/api/admin/login", { json: { password: "wrong-password-xx" } }));
  assert(res.status === 401 && !res.headers.get("set-cookie"), "Sign-in with a wrong password answers 401 and sets no cookie");
  res = await adminLogin(req("/api/admin/login", { json: { password: env.ADMIN_PASSWORD }, origin: "https://evil.example" }));
  assert(res.status === 403 && !res.headers.get("set-cookie"), "Sign-in posted from another site is refused");
  res = await adminLogin(req("/api/admin/login", { json: { password: env.ADMIN_PASSWORD } }));
  const adminCookie = cookieFrom(res, ADMIN_COOKIE_NAME);
  const setCookie = res.headers.get("set-cookie") ?? "";
  assert(res.status === 200 && Boolean(adminCookie), "Sign-in with the correct password answers 200 and sets the cookie");
  assert(/HttpOnly/i.test(setCookie) && /Secure/i.test(setCookie) && /SameSite=lax/i.test(setCookie) && /Max-Age=86400/i.test(setCookie), "The admin cookie is HttpOnly, Secure, SameSite=Lax, 24 hours");
  assert(/no-store/.test(res.headers.get("cache-control") ?? ""), "The sign-in response is not cacheable");
  const asAdmin = `${ADMIN_COOKIE_NAME}=${encodeURIComponent(adminCookie)}`;

  const blockedIp = freshIp();
  let last = 0;
  for (let i = 0; i < 6; i++) {
    last = (await adminLogin(req("/api/admin/login", { json: { password: `guess-${i}` }, ip: blockedIp }))).status;
  }
  assert(last === 429, "The sixth failed sign-in from one address answers 429");
  await closeDb();
  res = await adminLogin(req("/api/admin/login", { json: { password: env.ADMIN_PASSWORD }, ip: blockedIp }));
  assert(res.status === 429, "The block holds on another instance and even for the right password");
  assert((await isRateLimited("adminLoginGlobal", "all-clients")).count >= 6, "Failures are also counted across all clients");

  const target = await submitAccessRequest({ name: "Second Person", email: "second@example.com", reason: "Evaluating a hire" });
  const targetId = target.outcome === "created" ? target.request.id : "";
  const act = (body: unknown, init: Init = {}, rid = targetId) =>
    adminAction(req(`/api/admin/requests/${rid}/action`, { json: body, ...init }), params(rid));

  assert((await act({ action: "approve" })).status === 401, "Approving with no session answers 401");
  assert((await act({ action: "approve" }, { cookie: `${ADMIN_COOKIE_NAME}=forged.9999999999.sig` })).status === 401, "Approving with a forged admin cookie answers 401");
  const visitorSession = (await verifyMagicToken(tokenOf((await approveAccessRequest(id, 7))!.magicLink))).sessionToken!;
  assert((await act({ action: "approve" }, { cookie: `${SESSION_COOKIE_NAME}=${visitorSession}` })).status === 401, "A signed-in visitor cannot approve a request");
  assert((await act({ action: "approve" }, { cookie: `${ADMIN_COOKIE_NAME}=${encodeURIComponent(visitorSession)}` })).status === 401, "A visitor session presented as the admin cookie is refused (no privilege escalation)");
  assert((await getAccessRequest(targetId))?.status === "pending", "None of those attempts changed the request");
  assert((await act({ action: "approve" }, { cookie: asAdmin, origin: "https://evil.example" })).status === 403, "A cross-site POST with the real admin cookie is refused (CSRF)");
  assert((await act({ action: "approve" }, { cookie: asAdmin, origin: null })).status === 403, "A cookie-authorised POST with no Origin header is refused");
  assert((await getAccessRequest(targetId))?.status === "pending", "The refused requests changed nothing");
  assert((await act({ action: "delete-everything" }, { cookie: asAdmin })).status === 400, "An unknown action answers 400");
  assert((await act({ action: "approve" }, { cookie: asAdmin }, "req_9_deadbeef")).status === 404, "An unknown request answers 404");

  res = await act({ action: "approve", expiresInDays: 3 }, { cookie: asAdmin });
  let json = await res.json();
  assert(res.status === 200 && json.request.status === "approved" && typeof json.magicLink === "string" && json.emailed === false, "The admin can approve, and is handed the link once");
  assert(!/hash|nonce/i.test(JSON.stringify(json.request)), "The response carries no stored token material");
  res = await act({ action: "reissue" }, { cookie: asAdmin });
  const reissueJson = await res.json();
  assert(res.status === 200 && reissueJson.magicLink !== json.magicLink, "The admin can issue a new link");
  assert(!(await verifyMagicToken(tokenOf(json.magicLink))).valid, "Issuing a new link invalidates the previous one");
  res = await act({ action: "revoke" }, { cookie: asAdmin });
  assert(res.status === 200 && (await res.json()).request.status === "revoked", "The admin can revoke");
  res = await act({ action: "reject" }, { cookie: asAdmin });
  assert(res.status === 404, "Rejecting a revoked request is refused");

  res = await adminLogout(req("/api/admin/logout", { method: "POST", cookie: asAdmin, origin: "https://evil.example" }));
  assert(res.status === 403 && (await verifyAdminSession(adminCookie)), "A cross-site sign-out is refused and the session stays");
  res = await adminLogout(req("/api/admin/logout", { method: "POST", cookie: asAdmin }));
  assert(res.status === 200 && !(await verifyAdminSession(adminCookie)), "Sign-out ends the session on the server");
  assert((await act({ action: "approve" }, { cookie: asAdmin })).status === 401, "The signed-out cookie no longer authorises anything");

  // ------------------------------------------------------------------
  console.log("\n8. Emailed decision links...");
  const third = await submitAccessRequest({ name: "Third <b>Person</b>", email: "third@example.com", reason: "Checking the decision link" });
  const thirdId = third.outcome === "created" ? third.request.id : "";
  const decision = hmac(`${thirdId}:decision`, env.ACCESS_SECRET!);
  res = await decisionGet(req(`/api/access/decision?id=${thirdId}&action=approve&token=${decision}`));
  let html = await res.text();
  assert(res.status === 200 && /<form method="post"/.test(html), "Opening the approve link shows a confirmation form");
  assert((await getAccessRequest(thirdId))?.status === "pending", "Opening the link (as a mail scanner would) decides nothing");
  assert(html.includes("Third &lt;b&gt;Person&lt;/b&gt;") && !html.includes("<b>Person</b>"), "Visitor text is escaped on the page");
  assert(res.headers.get("referrer-policy") === "same-origin" && /no-store/.test(res.headers.get("cache-control") ?? ""), "The page is uncacheable and its address is never sent to another site");
  res = await decisionGet(req(`/api/access/decision?id=${thirdId}&action=approve&token=${decision.slice(0, -3)}abc`));
  assert(res.status === 403, "A decision link with a wrong token answers 403");
  res = await decisionGet(req(`/api/access/decision?id=${targetId}&action=approve&token=${decision}`));
  assert(res.status === 403, "A token for one request does not work on another");
  res = await decisionPost(req("/api/access/decision", { form: { id: thirdId, action: "approve", token: "forged" } }));
  assert(res.status === 403 && (await getAccessRequest(thirdId))?.status === "pending", "A requester cannot approve their own request without the owner's token");
  res = await decisionPost(req("/api/access/decision", { form: { id: thirdId, action: "approve", token: decision }, origin: "https://evil.example" }));
  assert(res.status === 403, "A decision posted from another site is refused");
  res = await decisionPost(req("/api/access/decision", { form: { id: thirdId, action: "approve", token: decision } }));
  html = await res.text();
  assert(res.status === 200 && (await getAccessRequest(thirdId))?.status === "approved", "Confirming approves the request");
  const handedLink = /https:\/\/www\.rukon\.dev\/access\/verify\?token=[A-Za-z0-9_.-]+/.exec(html)?.[0] ?? "";
  assert(Boolean(handedLink), "With no visitor email the owner is shown the link to pass on");
  res = await decisionPost(req("/api/access/decision", { form: { id: thirdId, action: "reject", token: decision } }));
  assert(res.status === 409 && (await getAccessRequest(thirdId))?.status === "approved", "The emailed link decides once; using it again changes nothing");

  // ------------------------------------------------------------------
  console.log("\n9. Magic-link route and visitor sign-out...");
  const linkToken = tokenOf(handedLink);
  res = await verifyGet(req(`/access/verify?token=${linkToken}`));
  html = await res.text();
  assert(res.status === 200 && /<form method="post" action="\/access\/verify"/.test(html) && !res.headers.get("set-cookie"), "Opening the magic link shows a Continue button and signs nobody in");
  const stillThere = (await sql<{ magic_token_hash: string | null }>("SELECT magic_token_hash FROM access_requests WHERE id = $1", [thirdId]))[0];
  assert(Boolean(stillThere.magic_token_hash), "Opening the link does not spend it");
  res = await verifyPost(req("/access/verify", { form: { token: linkToken }, origin: "https://evil.example" }));
  assert(res.status === 403, "A magic link posted from another site is refused");
  res = await verifyPost(req("/access/verify", { form: { token: linkToken } }));
  const visitorCookie = cookieFrom(res, SESSION_COOKIE_NAME);
  const visitorSetCookie = res.headers.get("set-cookie") ?? "";
  assert(res.status === 303 && Boolean(visitorCookie) && (await verifyAccessSession(visitorCookie)), "Continue signs the visitor in and redirects");
  assert(/HttpOnly/i.test(visitorSetCookie) && /Secure/i.test(visitorSetCookie) && /SameSite=lax/i.test(visitorSetCookie), "The visitor cookie is HttpOnly, Secure, SameSite=Lax");
  res = await verifyPost(req("/access/verify", { form: { token: linkToken } }));
  assert(res.status === 303 && /error=invalid_or_expired/.test(res.headers.get("location") ?? "") && !res.headers.get("set-cookie"), "The link is refused when used a second time");
  res = await verifyPost(req("/access/verify", { form: { token: "not.a.token" } }));
  assert(/error=invalid_or_expired/.test(res.headers.get("location") ?? ""), "A malformed link is refused");

  const asVisitor = `${SESSION_COOKIE_NAME}=${encodeURIComponent(visitorCookie)}`;
  res = await accessLogout(req("/api/access/logout", { method: "POST", cookie: asVisitor, origin: "https://evil.example" }));
  assert(res.status === 403 && (await verifyAccessSession(visitorCookie)), "A cross-site visitor sign-out is refused");
  res = await accessLogout(req("/api/access/logout", { method: "POST", cookie: asVisitor }));
  assert(res.status === 200 && !(await verifyAccessSession(visitorCookie)), "Visitor sign-out ends the session on the server");

  // ------------------------------------------------------------------
  console.log("\n10. Public forms and email...");
  await db.query("DELETE FROM rate_limits");
  const formIp = freshIp();
  const submit = (body: unknown, ip = formIp) => accessRequest(req("/api/access/request", { json: body, ip }));
  res = await submit({ name: "Form Person", email: "form@example.com", reason: "Through the route" });
  const firstBody = await res.text();
  assert(res.status === 200 && !/req_\d/.test(firstBody), "The access form answers 200 and returns no request id");
  res = await submit({ name: "Form Person", email: "form@example.com", reason: "Through the route" });
  assert(res.status === 200 && (await res.text()) === firstBody, "A repeat submission gets the identical answer");
  res = await submit({ name: "Third", email: "third@example.com", reason: "Already approved address" });
  assert(res.status === 200 && (await res.text()) === firstBody, "An address that already has access gets the identical answer (no account enumeration)");
  assert((await submit({ name: "", email: "x@example.com", reason: "No name given" })).status === 400, "A missing name answers 400");
  assert((await submit({ name: { $ne: "" }, email: ["x@example.com"], reason: 12345 })).status === 400, "Non-string fields answer 400, not 500");
  assert((await submit({ name: "X", email: "not-an-email", reason: "Bad address" })).status === 400, "An invalid address answers 400");
  assert((await accessRequest(req("/api/access/request", { body: "{not json", headers: { "content-type": "application/json" } }))).status === 400, "A malformed body answers 400");
  assert((await accessRequest(req("/api/access/request", { json: PERSON, origin: "https://evil.example" }))).status === 403, "The access form posted from another site is refused");
  let limited = 0;
  for (let i = 0; i < 4; i++) {
    limited = (await submit({ name: "Flood", email: `flood${i}@example.com`, reason: "Flooding the form" })).status;
  }
  assert(limited === 429, "The access form is rate limited per client");
  assert((await submit({ name: "Other", email: "other@example.com", reason: "A different client" }, freshIp())).status === 200, "Another client is not limited");

  res = await contact(req("/api/contact", { json: { name: "A", email: "a@example.com", subject: "Hi", message: "Hello" } }));
  assert(res.status === 503, "The contact form answers 503 while email is not configured (no false success)");
  res = await contact(req("/api/contact", { json: { name: "Bot", email: "bot@example.com", subject: "Hi", message: "Hello", website: "http://spam.example" } }));
  assert(res.status === 200, "A submission that fills the hidden field is discarded with a 200");
  assert((await contact(req("/api/contact", { json: { name: "A", email: "bad", subject: "Hi", message: "Hello" } }))).status === 400, "The contact form validates the address on the server");
  assert((await contact(req("/api/contact", { json: { name: "A", email: "a@example.com", subject: "Hi\r\nBcc: x@example.com", message: "Hello" } }))).status === 400, "A line break in the subject is refused (header injection)");
  assert((await contact(req("/api/contact", { json: { name: "A", email: "a@example.com", subject: "Hi", message: "Hello" }, origin: "https://evil.example" }))).status === 403, "The contact form posted from another site is refused");

  // Delivery path, with the provider replaced by a local stub: nothing leaves this machine.
  const realFetch = globalThis.fetch;
  type Sent = { to: string[]; subject: string; reply_to?: string; from: string };
  const sent: Sent[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).startsWith("https://api.resend.com/")) {
      sent.push(JSON.parse(String(init?.body)) as Sent);
      return new Response(JSON.stringify({ id: "stub" }), { status: 200 });
    }
    return realFetch(input, init);
  }) as typeof fetch;
  env.RESEND_API_KEY = "re_test_stub_key_never_sent_anywhere";
  const contactIp = freshIp();
  const message = { name: "Real Person", email: "real@example.com", subject: "A question", message: "Line one\n<script>alert(1)</script>" };
  res = await contact(req("/api/contact", { json: message, ip: contactIp }));
  assert(res.status === 200 && sent.length === 1 && sent[0].reply_to === "real@example.com" && sent[0].subject === "[Portfolio] A question", "A valid message is handed to the email provider with the sender as reply-to");
  assert(!JSON.stringify(sent[0]).includes("<script>"), "Message text is escaped in the email");
  res = await contact(req("/api/contact", { json: message, ip: contactIp }));
  assert(res.status === 200 && sent.length === 1, "The same message sent twice is delivered once (duplicate submission)");
  let contactLimited = 0;
  for (let i = 0; i < 6; i++) {
    contactLimited = (await contact(req("/api/contact", { json: { ...message, message: `Different ${i}` }, ip: contactIp }))).status;
  }
  assert(contactLimited === 429, "The contact form is rate limited per client");
  const before = sent.length;
  const fourth = await submitAccessRequest({ name: "Fourth", email: "fourth@example.com", reason: "Owner notification check" });
  const fourthId = fourth.outcome === "created" ? fourth.request.id : "";
  assert(sent.length === before + 1 && /decision\?id=/.test(JSON.stringify(sent.at(-1))), "A new access request notifies the owner with decision links");
  const fourthApproval = await approveAccessRequest(fourthId, 7);
  assert(fourthApproval?.emailed === false && sent.length === before + 1, "Without a verified sender no email is attempted to the visitor");
  env.EMAIL_FROM = "Rukon <hello@example.com>";
  const fifthApproval = await reissueMagicLink(fourthId);
  assert(fifthApproval?.emailed === true && sent.at(-1)?.to[0] === "fourth@example.com" && sent.at(-1)?.from === "Rukon <hello@example.com>", "With a verified sender the visitor is emailed the link");
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) =>
    String(input).startsWith("https://api.resend.com/") ? new Response("{}", { status: 422 }) : realFetch(input, init)) as typeof fetch;
  res = await contact(req("/api/contact", { json: { ...message, message: "Provider says no" } }));
  assert(res.status === 502, "A provider rejection is reported as a failure, not as sent");
  globalThis.fetch = realFetch;
  delete env.RESEND_API_KEY;
  delete env.EMAIL_FROM;

  // ------------------------------------------------------------------
  console.log("\n11. Private CV storage...");
  const pdf = new Uint8Array(Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(2048, 7), Buffer.from("\n%%EOF")]));
  assert((await loadCVDocument()).ok === false, "With nothing stored, and in production mode, there is no document (no bundled file is used)");
  assert((await saveCVDocument(new Uint8Array(Buffer.from("<html>not a pdf</html>")))).ok === false, "A file that is not a PDF is refused");
  assert((await saveCVDocument(new Uint8Array(5 * 1024 * 1024))).ok === false, "A file over the size limit is refused");

  const login = await adminLogin(req("/api/admin/login", { json: { password: env.ADMIN_PASSWORD } }));
  const cvAdmin = `${ADMIN_COOKIE_NAME}=${encodeURIComponent(cookieFrom(login, ADMIN_COOKIE_NAME))}`;
  const put = (init: Init) => adminCvPut(req("/api/admin/cv", { method: "PUT", body: pdf as unknown as BodyInit, ...init }));
  assert((await put({})).status === 401, "Uploading with no admin session answers 401");
  assert((await put({ cookie: asVisitor })).status === 401, "A visitor cannot upload");
  assert((await put({ cookie: cvAdmin, origin: "https://evil.example" })).status === 403, "A cross-site upload with the admin cookie is refused");
  assert((await getStoredCVInfo()) === null, "The refused uploads stored nothing");
  res = await adminCvPut(req("/api/admin/cv", { method: "PUT", body: "plain text", cookie: cvAdmin }));
  assert(res.status === 400, "The upload route refuses a non-PDF");
  res = await put({ cookie: cvAdmin });
  json = await res.json();
  assert(res.status === 200 && json.document.size === pdf.byteLength && /^[a-f0-9]{64}$/.test(json.document.sha256), "The admin can upload the PDF");
  assert((await adminCvGet(req("/api/admin/cv"))).status === 401, "The stored-document status needs the admin session too");
  res = await adminCvGet(req("/api/admin/cv", { cookie: cvAdmin }));
  assert(res.status === 200 && (await res.json()).document.size === pdf.byteLength, "The admin can see what is stored");

  res = await cvDocument(req("/api/cv/document"));
  assert(res.status === 401 && /no-store/.test(res.headers.get("cache-control") ?? ""), "The document route answers 401, uncacheable, without a grant");
  assert((await cvDocument(req("/api/cv/document", { cookie: `${grantCookie.name}=9999999999.forged` }))).status === 401, "A forged grant is refused");
  const otherSessions = [(await cvDocument(req("/api/cv/document", { cookie: asVisitor }))).status, (await cvDocument(req("/api/cv/document", { cookie: cvAdmin }))).status];
  assert(otherSessions.every((s) => s === 401), "Other sessions are not a CV grant");
  res = await cvRequest(req("/api/cv/request-access", { json: { fullName: "CV Reader", email: "Reader@Example.com", source: "hero" } }));
  const grant = cookieFrom(res, grantCookie.name);
  const grantSetCookie = res.headers.get("set-cookie") ?? "";
  assert(res.status === 200 && Boolean(grant), "Requesting the CV issues a grant");
  assert(/HttpOnly/i.test(grantSetCookie) && /Secure/i.test(grantSetCookie) && /SameSite=lax/i.test(grantSetCookie), "The grant cookie is HttpOnly, Secure, SameSite=Lax");
  const recorded = await sql<{ full_name: string; email: string; source: string }>("SELECT full_name, email, source FROM cv_access_requests");
  assert(recorded.length === 1 && recorded[0].email === "reader@example.com" && recorded[0].source === "hero", "The CV request is recorded in the database");
  res = await cvDocument(req("/api/cv/document", { cookie: `${grantCookie.name}=${grant}` }));
  const served = new Uint8Array(await res.arrayBuffer());
  assert(res.status === 200 && Buffer.from(served).equals(Buffer.from(pdf)), "With a grant the stored document is served byte for byte");
  assert(res.headers.get("cache-control") === "no-store, private" && res.headers.get("x-robots-tag") === "noindex, nofollow" && res.headers.get("content-type") === "application/pdf", "It is served private, uncacheable and unindexable");
  assert(Boolean(createGrantToken()), "(grant secret configured)");
  await saveCVDocument(new Uint8Array(Buffer.concat([Buffer.from("%PDF-1.7\nsecond version"), Buffer.alloc(64, 1)])));
  assert((await count("private_documents")) === 1, "Uploading again replaces the document instead of adding a second");
  assert((await cvRequest(req("/api/cv/request-access", { json: { fullName: "X", email: "x@example.com" }, origin: "https://evil.example" }))).status === 403, "The CV form posted from another site is refused");

  // ------------------------------------------------------------------
  console.log("\n12. Language settings...");
  assert(isDeepStrictEqual(await readI18nConfig(), DEFAULT_CONFIG), "A migrated database holds exactly the built-in defaults", JSON.stringify(await readI18nConfig()));
  const refusal = async (change: Promise<unknown>) => change.then(() => "accepted", (e) => (e instanceof I18nSettingsError ? String(e.status) : `crashed: ${e}`));
  const rule = (c: I18nConfig, code: string) => c.countries.find((x) => x.code === code);
  // The tests below start from English alone, to cover disabled languages.
  for (const locale of ["de", "ms", "bn"] as const) await setLanguageEnabled(locale, false);

  let config = await addCountry({ code: "AT", locale: "en", automatic: true });
  assert(isDeepStrictEqual(rule(config, "AT"), { code: "AT", locale: "en", automatic: true }), "A country rule is added");
  assert((await refusal(addCountry({ code: "AT", locale: "en", automatic: false }))) === "409", "A second rule for the same country is refused");
  assert((await refusal(addCountry({ code: "ZZ", locale: "en", automatic: true }))) === "400", "A code that is no country is refused");
  assert((await refusal(addCountry({ code: "CH", locale: "de", automatic: true }))) === "409", "A rule cannot point at a disabled language");
  assert((await refusal(updateCountry("AT", { locale: "de" }))) === "409", "Nor can an existing rule be moved to one");
  assert((await refusal(updateCountry("FR", { automatic: true }))) === "404", "A country without a rule cannot be changed");
  assert(rule(await updateCountry("DE", { automatic: false }), "DE")?.automatic === false, "A rule can be switched off even while its language is disabled");
  assert((await refusal(updateCountry("DE", { automatic: true }))) === "409", "Switching it back on needs the language");
  assert((await refusal(setLanguageEnabled("en", false))) === "409", "English cannot be disabled");
  assert((await refusal(updateSettings({ fallback: "de" }))) === "409", "A disabled language cannot be the fallback");

  config = await setLanguageEnabled("de", true);
  assert(config.enabled.join() === "en,de", "A language is enabled");
  config = await updateCountry("DE", { automatic: true });
  assert(chooseLocale(await getI18nConfig(), { country: "DE" }) === "de", "With German enabled, a first visit from Germany gets German");
  assert((await updateSettings({ fallback: "de" })).fallback === "de", "An enabled language can be the fallback");
  assert((await refusal(setLanguageEnabled("de", false))) === "409", "The fallback language cannot be disabled");
  await updateSettings({ fallback: "en", countryDetection: false });
  assert(chooseLocale(await getI18nConfig(), { country: "DE" }) === "en", "A change is read back at once on this instance");
  config = await setLanguageEnabled("de", false);
  assert(config.enabled.join() === "en" && rule(config, "DE")?.locale === "de", "Disabling a language keeps its country rules");
  assert(!rule(await removeCountry("AT"), "AT") && (await refusal(removeCountry("AT"))) === "404", "A rule is removed, once");

  const [a, b] = await Promise.all([refusal(addCountry({ code: "SG", locale: "en", automatic: true })), refusal(addCountry({ code: "SG", locale: "en", automatic: true }))]);
  assert([a, b].sort().join() === "409,accepted", "Two simultaneous additions make one rule", `${a} ${b}`);
  assert(isDeepStrictEqual(await restoreDefaults(), { ...DEFAULT_CONFIG, enabled: ["en"] }), "Restoring the defaults gives Germany German and everywhere else English");
  await setLanguageEnabled("ms", true);
  assert((await restoreDefaults()).enabled.includes("ms"), "Restoring the defaults does not switch languages on or off");
  await setLanguageEnabled("ms", false);

  const i18nLog = await listI18nAudit(100);
  for (const action of ["country_created", "country_updated", "country_deleted", "language_updated", "settings_updated", "defaults_restored"]) {
    assert(i18nLog.some((e) => e.action === action), `The change history has a "${action}" entry`);
  }
  assert(i18nLog.length > 10 && i18nLog.every((e, i) => i === 0 || Number(e.id) < Number(i18nLog[i - 1].id)), "The history is newest first, past the tenth entry too");
  const historyLength = i18nLog.length;
  await setLanguageEnabled("ms", false);
  assert((await listI18nAudit(100)).length === historyLength, "A change that changes nothing is not recorded");
  let dbRefused = 0;
  for (const bad of [
    "UPDATE supported_languages SET enabled = false WHERE locale = 'en'",
    "INSERT INTO i18n_settings (id, fallback_locale) VALUES (2, 'en')",
    "INSERT INTO country_language_mappings (country_code, locale) VALUES ('DE', 'en')",
    "INSERT INTO country_language_mappings (country_code, locale) VALUES ('XY', 'fr')",
  ]) await db.query(bad).catch(() => dbRefused++);
  assert(dbRefused === 4, "The database itself refuses the same mistakes", `${dbRefused} of 4`);

  // The endpoints, as far as they go without a running Next server. Saving
  // through them, and the pages that follow, is scripts/check-language-settings.mjs.
  const edit = (init: Init) => i18nSettingsPut(req("/api/admin/i18n/settings", { method: "PUT", ...init }));
  assert((await edit({ json: { fallback: "en" } })).status === 401, "Changing settings needs the admin session");
  assert((await edit({ json: { fallback: "en" }, cookie: asVisitor })).status === 401, "A visitor's session is not enough");
  assert((await edit({ json: { fallback: "en" }, cookie: cvAdmin, origin: "https://evil.example" })).status === 403, "A change posted from another site is refused, even with the session");
  for (const json of [{}, [], { fallback: "fr" }, { fallback: 1 }, { countryDetection: "yes" }]) {
    assert((await edit({ json, cookie: cvAdmin })).status === 400, `Settings ${JSON.stringify(json)} are refused`);
  }
  setLocaleContentForTests({ de: {} }); // whatever has been translated by now
  res = await i18nLanguagePatch(req("/api/admin/i18n/languages/de", { method: "PATCH", json: { enabled: true }, cookie: cvAdmin }), { params: Promise.resolve({ locale: "de" }) });
  assert(res.status === 409 && /not complete/.test(await res.text()), "A language without a finished translation cannot be enabled by the admin");
  res = await i18nGet(req("/api/admin/i18n", { cookie: cvAdmin }));
  const state = await res.json();
  assert(res.status === 200 && state.config.fallback === "en" && state.translations.de.ready === false && state.audit.length > 0, "The admin reads settings, translation progress and history");
  setLocaleContentForTests(undefined);
  assert((await i18nGet(req("/api/admin/i18n"))).status === 401, "Nobody else does");

  // ------------------------------------------------------------------
  console.log("\n13. Audit trail...");
  const logs = await getAccessAuditLogs();
  const actions = new Set(logs.map((l) => l.action));
  for (const a of ["request_submitted", "approved", "rejected", "revoked", "session_authenticated", "session_revoked", "link_reissued", "admin_signed_in", "admin_signed_out", "cv_document_replaced"] as const) {
    assert(actions.has(a), `The audit trail has a "${a}" event`);
  }
  assert(logs.every((l, i) => i === 0 || l.timestamp <= logs[i - 1].timestamp), "Events are returned newest first");
  await db.query("DELETE FROM access_requests WHERE id = $1", [thirdId]);
  const orphaned = await sql<{ n: number }>("SELECT count(*)::int AS n FROM access_audit_logs WHERE details LIKE '%Third%' AND request_id IS NULL");
  assert(Number(orphaned[0].n) > 0, "Deleting a request keeps its audit events (the link is set to null)");

  // ------------------------------------------------------------------
  console.log("\n14. Importing the old JSON store...");
  const fixture = path.join(os.tmpdir(), `access-import-${Date.now()}.json`);
  const legacy = {
    requests: [
      { id: "req_1700000000000_aaaa1111", name: "Old One", email: "Old.One@Example.com", reason: "From the JSON file", status: "approved", createdAt: "2026-09-01T00:00:00.000Z", updatedAt: "2026-09-02T00:00:00.000Z", approvedAt: "2026-09-02T00:00:00.000Z", expiresAt: "2026-09-09T00:00:00.000Z", magicToken: "legacy.magic.token", sessionToken: "legacy.session.token" },
      { id: "req_1700000000001_bbbb2222", name: "Old Two", email: "old.two@example.com", company: "Co", role: "HR", reason: "Also from the file", status: "revoked", createdAt: "2026-09-03T00:00:00.000Z", updatedAt: "2026-09-04T00:00:00.000Z" },
      { id: "req_1700000000002_cccc3333", name: "No Expiry", email: "noexpiry@example.com", reason: "Approved without an end date", status: "approved", createdAt: "2026-09-05T00:00:00.000Z", updatedAt: "2026-09-05T00:00:00.000Z", approvedAt: "2026-09-05T00:00:00.000Z" },
      { id: "req_bad", name: "", email: "bad", reason: "", status: "nonsense", createdAt: "never" },
    ],
    logs: [
      { id: "log_1", requestId: "req_1700000000000_aaaa1111", action: "approved", timestamp: "2026-09-02T00:00:00.000Z", details: "Approved access for Old One" },
      { id: "log_2", requestId: "req_gone", action: "revoked", timestamp: "2026-09-04T00:00:00.000Z", details: "Request no longer exists" },
      { id: "log_3", action: "not_an_action", timestamp: "2026-09-04T00:00:00.000Z" },
    ],
  };
  fs.writeFileSync(fixture, JSON.stringify(legacy));
  const fixtureBefore = fs.readFileSync(fixture, "utf8");
  const importer = (...args: string[]) =>
    execFileSync(process.execPath, ["scripts/db-import-json.mjs", fixture, ...args], { env: nodeEnv, encoding: "utf8" });
  const rowsBefore = await count("access_requests");
  const dry = importer("--dry-run");
  assert(/"imported":3/.test(dry) && (await count("access_requests")) === rowsBefore, "A dry run reports what would be imported and keeps nothing", dry.trim());
  const real = importer();
  assert(/"requests":4/.test(real) && /"imported":3/.test(real) && /"skippedInvalid":1/.test(real) && /"logsImported":2/.test(real) && /"logsSkipped":1/.test(real), "Valid records are imported and invalid ones are counted, not guessed at", real.trim());
  assert((await count("access_requests")) === rowsBefore + 3, "The row count matches the import report");
  const again = importer();
  assert(/"imported":0/.test(again) && /"alreadyPresent":3/.test(again) && /"logsImported":0/.test(again) && (await count("access_requests")) === rowsBefore + 3, "Importing the same file again changes nothing", again.trim());
  const old = await getAccessRequest("req_1700000000000_aaaa1111");
  assert(old?.email === "old.one@example.com" && old.status === "approved" && old.createdAt === "2026-09-01T00:00:00.000Z" && old.expiresAt === "2026-09-09T00:00:00.000Z", "Identifiers, status and timestamps are preserved");
  const oldRow = (await sql<{ magic_token_hash: string | null; session_nonce: string | null }>("SELECT magic_token_hash, session_nonce FROM access_requests WHERE id = 'req_1700000000000_aaaa1111'"))[0];
  assert(oldRow.magic_token_hash === null && oldRow.session_nonce === null, "Old clear-text tokens are not imported");
  assert((await getAccessRequest("req_1700000000002_cccc3333"))?.expiresAt === "2026-09-12T00:00:00.000Z", "An approval with no end date gets the old seven-day default");
  assert(fs.readFileSync(fixture, "utf8") === fixtureBefore, "The JSON file is left exactly as it was (it is the backup)");
  assert(!/Old One|old\.one|example\.com/i.test(real), "The import prints counts only, no names or addresses");
  fs.unlinkSync(fixture);

  // ------------------------------------------------------------------
  console.log("\n15. Failure handling and leaks...");
  const realUrl = env.DATABASE_URL;
  env.DATABASE_URL = "postgres://nobody:wrong-password-value@127.0.0.1:1/none";
  await closeDb();
  assert(!(await verifyAccessSession(session3)), "An unreachable database means a session is refused, not waved through");
  assert(!(await verifyAdminSession(admin)), "An unreachable database means an admin session is refused");
  res = await accessRequest(req("/api/access/request", { json: { name: "Down", email: "down@example.com", reason: "Database is down" } }));
  const downBody = await res.text();
  assert(res.status === 500 || res.status === 503, "The access form answers an error, not a false success, when storage is down", `got ${res.status}`);
  assert(!/postgres|127\.0\.0\.1|ECONNREFUSED|wrong-password-value/i.test(downBody), "The error body reveals nothing about the database");
  assert((await hitRateLimit("contact", "203.0.113.99")).allowed, "The rate limiter keeps working from memory while the database is down");
  const lastKnown = await getI18nConfig();
  assert(lastKnown.enabled.includes("en"), "Language settings fall back to the last ones read while the database is down");
  forgetI18nConfig();
  assert(isDeepStrictEqual(await getI18nConfig(), SAFE_CONFIG), "With none read yet, they fall back to English only");
  assert((await refusal(updateSettings({ fallback: "en" }))).startsWith("crashed"), "Saving fails loudly while the database is down");
  env.DATABASE_URL = realUrl;
  await closeDb();
  forgetI18nConfig();
  assert(getDb() !== null && (await count("access_requests")) > 0, "The pool recovers when the database is back");

  const log = captured.join("\n");
  const secrets = [env.ACCESS_SECRET!, env.ADMIN_SECRET!, env.ADMIN_PASSWORD!, env.CV_ACCESS_SECRET!, "wrong-password-value"];
  assert(!secrets.some((s) => log.includes(s)), "No secret or database password appears in anything logged");
  assert(!/person@example\.com|second@example\.com|reader@example\.com/i.test(log), "No visitor email address appears in anything logged");

  await closeDb();
  console.log("\n==================================================");
  console.log(`SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log("==================================================");
  if (failed > 0) process.exit(1);
}

main().catch(async (err) => {
  console.log("Suite crashed:", err instanceof Error ? err.stack : err);
  await closeDb();
  process.exit(1);
});
