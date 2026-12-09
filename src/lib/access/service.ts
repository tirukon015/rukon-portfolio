import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { site } from "@/content/site";
import { getDb, requireDb, type Db } from "@/lib/db/client";
import { canEmailVisitors, escapeHtml, sendEmail } from "@/lib/email";
import { hitRateLimit } from "@/lib/rate-limit";
import { getSecret, requireSecret } from "./secrets";
import {
  clearSession,
  consumeMagicToken,
  deleteAdminSession,
  findActiveApprovalByEmail,
  findRequest,
  insertAdminSession,
  insertRequest,
  isAdminSessionLive,
  isSessionLive,
  listAuditLogs,
  listRequests,
  logAction,
  markApproved,
  markRejected,
  markRevoked,
  replaceMagicToken,
} from "./store";
import type { AccessAuditLog, AccessRequest } from "./types";

/**
 * Secrets come from ./secrets and have no fallback. Records live in
 * PostgreSQL (./store) and have no fallback either.
 *
 * - ACCESS_SECRET signs visitor tokens: the owner's decision link, the magic
 *   link and the session cookie.
 * - ADMIN_SECRET signs the admin session cookie.
 * - ADMIN_PASSWORD is what the owner types to get that cookie.
 *
 * Anything that creates a token requires its secret and throws
 * MissingSecretError without it. Anything that stores a record requires the
 * database and throws StorageUnavailableError without it. Anything that
 * verifies a token answers false when either is missing, so a deployment with
 * something missing is closed, not open.
 *
 * A signature proves this server issued a token. It does not prove the token
 * is still good: a magic link works once, and a session ends when its holder
 * signs out or the owner revokes the grant. Both of those are facts in the
 * database, checked on every use.
 */

export { ADMIN_COOKIE_NAME, SESSION_COOKIE_NAME } from "./cookie-names";
export const DEFAULT_SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours

const MAX_ACCESS_DAYS = 90;
const REQUEST_ID = /^req_\d{1,16}_[a-f0-9]{8}$/;

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

/** Constant-time. False when there is no secret to verify against. */
function verifySignature(payload: string, signature: string, secret: string | null): boolean {
  if (!secret || !signature) return false;
  const expected = sign(payload, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  // timingSafeEqual throws on a length mismatch, so that is checked first.
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return true;
}

/** Expiry in epoch seconds, or null unless it is all digits and in the future. */
function parseFutureExpiry(value: string): number | null {
  if (!/^\d{1,12}$/.test(value)) return null;
  const expiry = Number(value);
  return expiry > Math.floor(Date.now() / 1000) ? expiry : null;
}

export function isValidRequestId(id: unknown): id is string {
  return typeof id === "string" && REQUEST_ID.test(id);
}

/** True when visitor access (requests, magic links, sessions) can work. */
export function isAccessConfigured(): boolean {
  return getSecret("ACCESS_SECRET") !== null && getDb() !== null;
}

/** True when the owner can sign in to the admin dashboard. */
export function isAdminLoginConfigured(): boolean {
  return getSecret("ADMIN_PASSWORD") !== null && getSecret("ADMIN_SECRET") !== null;
}

function newMagicToken(id: string, accessSecret: string): string {
  const raw = randomBytes(24).toString("hex");
  return `${id}.${raw}.${sign(`${id}:${raw}`, accessSecret)}`;
}

function magicLinkFor(token: string): string {
  return `https://${site.canonicalHost}/access/verify?token=${token}`;
}

async function emailMagicLink(request: AccessRequest, magicLink: string, days?: number): Promise<boolean> {
  // The test sender reaches only the account owner, so without a verified
  // sender there is no point trying: the owner hands the link over instead.
  if (!canEmailVisitors()) return false;
  const result = await sendEmail({
    to: request.email,
    subject: "Your access to Touhidul Islam Rukon's confidential portfolio",
    html: `
      <p>Hi ${escapeHtml(request.name)},</p>
      <p>Your request to view the full confidential portfolio and original case studies on rukon.dev has been approved.</p>
      <p><a href="${magicLink}" style="background:#1c85b8;color:#fff;padding:10px 20px;text-decoration:none;border-radius:6px;display:inline-block;">View the portfolio</a></p>
      <p>The link works once${days ? `, and your access lasts ${days} days` : ""}. If you need a new link, submit the request form again with this email address.</p>
      <p>Best regards,<br/>Touhidul Islam Rukon</p>
    `,
  });
  return result.ok;
}

export type SubmitResult =
  /** A new request was recorded. */
  | { outcome: "created"; request: AccessRequest }
  /** That address already has an open request; nothing new was stored. */
  | { outcome: "duplicate" }
  /** That address already has access; a fresh link was issued instead. */
  | { outcome: "link-reissued" };

export async function submitAccessRequest(data: {
  name: string;
  email: string;
  company?: string;
  role?: string;
  reason: string;
}): Promise<SubmitResult> {
  // Required before anything is recorded: a request that can never be
  // approved should not be accepted.
  const accessSecret = requireSecret("ACCESS_SECRET");
  const db = requireDb();

  const email = data.email.trim().toLowerCase();

  // Someone who already has access and lost their link gets a new one, by
  // email only. The caller answers every outcome the same way, so the form
  // does not reveal who has access.
  const active = await findActiveApprovalByEmail(db, email);
  if (active) {
    const limit = await hitRateLimit("magicLinkEmail", email);
    if (limit.allowed && canEmailVisitors()) {
      const token = newMagicToken(active.id, accessSecret);
      const updated = await db.transaction(async (tx) => {
        const row = await replaceMagicToken(tx, active.id, sha256(token));
        if (row) await logAction(tx, "link_reissued", active.id, "New link requested through the access form");
        return row;
      });
      if (updated) await emailMagicLink(updated, magicLinkFor(token));
    }
    return { outcome: "link-reissued" };
  }

  const id = `req_${Date.now()}_${randomBytes(4).toString("hex")}`;
  const request = await db.transaction(async (tx) => {
    const row = await insertRequest(tx, {
      id,
      name: data.name.trim(),
      email,
      company: data.company?.trim().slice(0, 200),
      role: data.role?.trim().slice(0, 200),
      reason: data.reason.trim(),
    });
    if (row) await logAction(tx, "request_submitted", id, `Request submitted by ${row.name} (${row.email})`);
    return row;
  });
  if (!request) return { outcome: "duplicate" };

  const decisionToken = sign(`${id}:decision`, accessSecret);
  const decisionUrl = (action: "approve" | "reject") =>
    `https://${site.canonicalHost}/api/access/decision?id=${id}&action=${action}&token=${decisionToken}`;

  await sendEmail({
    to: site.email,
    fromName: "Portfolio Access",
    replyTo: request.email,
    subject: `[Portfolio] Access request: ${request.name}`,
    html: `
      <h2>New portfolio access request</h2>
      <p><strong>Name:</strong> ${escapeHtml(request.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(request.email)}</p>
      <p><strong>Company:</strong> ${escapeHtml(request.company || "N/A")}</p>
      <p><strong>Role:</strong> ${escapeHtml(request.role || "N/A")}</p>
      <p><strong>Reason:</strong> ${escapeHtml(request.reason)}</p>
      <hr />
      <p>Each button opens a page that asks you to confirm.</p>
      <p>
        <a href="${decisionUrl("approve")}" style="background:#1c85b8;color:#fff;padding:8px 16px;text-decoration:none;border-radius:4px;margin-right:10px;">Approve</a>
        <a href="${decisionUrl("reject")}" style="background:#e04f4f;color:#fff;padding:8px 16px;text-decoration:none;border-radius:4px;">Reject</a>
      </p>
      <p><small>Or manage it in the <a href="https://${site.canonicalHost}/admin/access-requests">admin dashboard</a>.</small></p>
    `,
  });

  return { outcome: "created", request };
}

export async function listAccessRequests(): Promise<AccessRequest[]> {
  return listRequests(requireDb());
}

export async function getAccessAuditLogs(): Promise<AccessAuditLog[]> {
  return listAuditLogs(requireDb());
}

export async function getAccessRequest(id: string): Promise<AccessRequest | null> {
  if (!isValidRequestId(id)) return null;
  return findRequest(requireDb(), id);
}

export type ApprovalResult = {
  request: AccessRequest;
  /** Shown to the owner once, so the link can be passed on if email could not. */
  magicLink: string;
  emailed: boolean;
};

export async function approveAccessRequest(id: string, expiresInDays = 7): Promise<ApprovalResult | null> {
  const accessSecret = requireSecret("ACCESS_SECRET");
  const db = requireDb();
  if (!isValidRequestId(id)) return null;

  // The value can come from the admin form; keep it a whole number of days
  // between 1 and MAX_ACCESS_DAYS so a grant always expires.
  const days = Number.isFinite(expiresInDays)
    ? Math.min(Math.max(Math.floor(expiresInDays), 1), MAX_ACCESS_DAYS)
    : 7;
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  const token = newMagicToken(id, accessSecret);

  const request = await db.transaction(async (tx) => {
    const row = await markApproved(tx, id, expiresAt, sha256(token));
    if (row) await logAction(tx, "approved", id, `Approved access for ${row.name} until ${expiresAt.toISOString()}`);
    return row;
  });
  if (!request) return null;

  const magicLink = magicLinkFor(token);
  const emailed = await emailMagicLink(request, magicLink, days);
  return { request, magicLink, emailed };
}

/** A new link for a grant that is still live. The old link stops working. */
export async function reissueMagicLink(id: string): Promise<ApprovalResult | null> {
  const accessSecret = requireSecret("ACCESS_SECRET");
  const db = requireDb();
  if (!isValidRequestId(id)) return null;

  const token = newMagicToken(id, accessSecret);
  const request = await db.transaction(async (tx) => {
    const row = await replaceMagicToken(tx, id, sha256(token));
    if (row) await logAction(tx, "link_reissued", id, `New link issued for ${row.name}`);
    return row;
  });
  if (!request) return null;

  const magicLink = magicLinkFor(token);
  const emailed = await emailMagicLink(request, magicLink);
  return { request, magicLink, emailed };
}

export async function rejectAccessRequest(id: string, reason?: string): Promise<AccessRequest | null> {
  const db = requireDb();
  if (!isValidRequestId(id)) return null;
  const cleanReason = typeof reason === "string" && reason.trim() ? reason.trim().slice(0, 500) : null;

  return db.transaction(async (tx) => {
    const row = await markRejected(tx, id, cleanReason);
    if (row) {
      await logAction(tx, "rejected", id, `Rejected access request for ${row.name}. Reason: ${cleanReason || "None specified"}`);
    }
    return row;
  });
}

export async function revokeAccessRequest(id: string): Promise<AccessRequest | null> {
  const db = requireDb();
  if (!isValidRequestId(id)) return null;

  return db.transaction(async (tx) => {
    const row = await markRevoked(tx, id);
    if (row) await logAction(tx, "revoked", id, `Revoked access for ${row.name} (${row.email})`);
    return row;
  });
}

export function verifyDecisionToken(id: string, token: string): boolean {
  if (!isValidRequestId(id)) return false;
  return verifySignature(`${id}:decision`, token, getSecret("ACCESS_SECRET"));
}

/**
 * Exchanges a magic link for a session. The link is spent by this call: a
 * second call with the same link, from anyone, is refused.
 */
export async function verifyMagicToken(
  token: string
): Promise<{ valid: boolean; request?: AccessRequest; sessionToken?: string; maxAge?: number }> {
  if (!token || token.length > 400) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 3) return { valid: false };

  const accessSecret = getSecret("ACCESS_SECRET");
  if (!accessSecret) return { valid: false };

  const [id, rawToken, signature] = parts;
  if (!isValidRequestId(id) || !verifySignature(`${id}:${rawToken}`, signature, accessSecret)) {
    return { valid: false };
  }

  const db = getDb();
  if (!db) return { valid: false };

  try {
    const nonce = randomBytes(16).toString("hex");
    const request = await db.transaction(async (tx) => {
      const row = await consumeMagicToken(tx, id, sha256(token), nonce);
      if (row) await logAction(tx, "session_authenticated", id, `Session created for ${row.name}`);
      return row;
    });
    if (!request || !request.expiresAt) return { valid: false };

    // The session ends when the grant does.
    const expiry = Math.floor(new Date(request.expiresAt).getTime() / 1000);
    const sessionToken = `${id}.${expiry}.${nonce}.${sign(`${id}:${expiry}:${nonce}`, accessSecret)}`;
    const maxAge = Math.max(1, expiry - Math.floor(Date.now() / 1000));
    return { valid: true, request, sessionToken, maxAge };
  } catch (error) {
    console.error("[access] magic link check failed:", error instanceof Error ? error.name : "error");
    return { valid: false };
  }
}

function parseAccessSession(token: string): { id: string; nonce: string } | null {
  if (!token || token.length > 400) return null;
  const parts = token.split(".");
  if (parts.length !== 4) return null;

  const [id, expiryStr, nonce, signature] = parts;
  if (!isValidRequestId(id) || !/^[a-f0-9]{32}$/.test(nonce)) return null;
  if (!verifySignature(`${id}:${expiryStr}:${nonce}`, signature, getSecret("ACCESS_SECRET"))) return null;
  if (parseFutureExpiry(expiryStr) === null) return null;
  return { id, nonce };
}

export async function verifyAccessSession(token: string): Promise<boolean> {
  const session = parseAccessSession(token);
  if (!session) return false;

  const db = getDb();
  if (!db) return false;
  try {
    return await isSessionLive(db, session.id, session.nonce);
  } catch (error) {
    // Closed on a database fault: an unverifiable session is not a session.
    console.error("[access] session check failed:", error instanceof Error ? error.name : "error");
    return false;
  }
}

/** Signs a visitor out on the server, so the cookie is dead even if it was copied. */
export async function endAccessSession(token: string | undefined): Promise<void> {
  const session = token ? parseAccessSession(token) : null;
  const db = getDb();
  if (!session || !db) return;
  try {
    await db.transaction(async (tx) => {
      const row = await clearSession(tx, session.id, session.nonce);
      if (row) await logAction(tx, "session_revoked", session.id, `Session ended by ${row.name}`);
    });
  } catch (error) {
    console.error("[access] sign-out failed:", error instanceof Error ? error.name : "error");
  }
}

/* --------------------------------- admin --------------------------------- */

/**
 * `<session id>.<expiry>.<signature>`
 *
 * With a database the session id is recorded (as a hash) and has to be there
 * for the cookie to count, which is what lets sign-out end a session. Without
 * one the signature and the expiry are all there is, as before.
 */
export async function createAdminSession(): Promise<string> {
  const secret = requireSecret("ADMIN_SECRET");
  const sid = randomBytes(16).toString("hex");
  const expiry = Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE;

  const db = getDb();
  if (db) {
    await db.transaction(async (tx) => {
      await insertAdminSession(tx, sha256(sid), new Date(expiry * 1000));
      await logAction(tx, "admin_signed_in", null, "Admin signed in");
    });
  }
  return `${sid}.${expiry}.${sign(`admin:${sid}:${expiry}`, secret)}`;
}

/**
 * Checks a submitted admin password.
 *
 * Throws MissingSecretError when ADMIN_PASSWORD is not configured, so the
 * caller can answer "unavailable" instead of "wrong password". Both sides are
 * hashed to a fixed length before a constant-time comparison, so neither the
 * length nor the content of the real password leaks through timing.
 */
export function verifyAdminPassword(candidate: unknown): boolean {
  const expected = requireSecret("ADMIN_PASSWORD");
  if (typeof candidate !== "string" || candidate.length === 0 || candidate.length > 1024) {
    return false;
  }
  const a = createHash("sha256").update(candidate).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

function parseAdminSession(token: string | undefined): string | null {
  if (!token || token.length > 300) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [sid, expiryStr, signature] = parts;
  if (!/^[a-f0-9]{32}$/.test(sid)) return null;
  if (!verifySignature(`admin:${sid}:${expiryStr}`, signature, getSecret("ADMIN_SECRET"))) return null;
  if (parseFutureExpiry(expiryStr) === null) return null;
  return sid;
}

export async function verifyAdminSession(token: string | undefined): Promise<boolean> {
  const sid = parseAdminSession(token);
  if (!sid) return false;

  const db = getDb();
  if (!db) return true;
  try {
    return await isAdminSessionLive(db, sha256(sid));
  } catch (error) {
    console.error("[access] admin session check failed:", error instanceof Error ? error.name : "error");
    return false;
  }
}

export async function endAdminSession(token: string | undefined): Promise<void> {
  const sid = parseAdminSession(token);
  const db = getDb();
  if (!sid || !db) return;
  try {
    await db.transaction(async (tx: Db) => {
      if (await deleteAdminSession(tx, sha256(sid))) {
        await logAction(tx, "admin_signed_out", null, "Admin signed out");
      }
    });
  } catch (error) {
    console.error("[access] admin sign-out failed:", error instanceof Error ? error.name : "error");
  }
}
