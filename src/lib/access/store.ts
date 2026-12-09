import "server-only";
import { requireDb, type Db } from "@/lib/db/client";
import type { AccessAuditAction, AccessAuditLog, AccessRequest, AccessRequestStatus } from "./types";

/**
 * Access requests and their audit trail, in PostgreSQL.
 *
 * Every function takes the database it should use, so a caller can run
 * several of them in one transaction. Status changes are single UPDATE
 * statements guarded by the status they expect to find: two decisions racing
 * each other cannot both win, and a request that was already decided is not
 * silently decided again.
 */

type RequestRow = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  role: string | null;
  reason: string;
  status: AccessRequestStatus;
  created_at: Date;
  updated_at: Date;
  approved_at: Date | null;
  expires_at: Date | null;
  decision_reason: string | null;
};

// Never `SELECT *`: the token hash and the session nonce stay in the database.
const COLUMNS =
  "id, name, email, company, role, reason, status, created_at, updated_at, approved_at, expires_at, decision_reason";

function toRequest(row: RequestRow): AccessRequest {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    company: row.company ?? undefined,
    role: row.role ?? undefined,
    reason: row.reason,
    status: row.status,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
    approvedAt: row.approved_at?.toISOString(),
    expiresAt: row.expires_at?.toISOString(),
    decisionReason: row.decision_reason ?? undefined,
  };
}

export async function insertRequest(
  db: Db,
  input: { id: string; name: string; email: string; company?: string; role?: string; reason: string }
): Promise<AccessRequest | null> {
  // ON CONFLICT covers the one-pending-per-email index: a duplicate
  // submission inserts nothing and returns null.
  const { rows } = await db.query<RequestRow>(
    `INSERT INTO access_requests (id, name, email, company, role, reason)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT DO NOTHING
     RETURNING ${COLUMNS}`,
    [input.id, input.name, input.email, input.company || null, input.role || null, input.reason]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

export async function findRequest(db: Db, id: string): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(`SELECT ${COLUMNS} FROM access_requests WHERE id = $1`, [id]);
  return rows[0] ? toRequest(rows[0]) : null;
}

/** The live grant for an address, if it has one. */
export async function findActiveApprovalByEmail(db: Db, email: string): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `SELECT ${COLUMNS} FROM access_requests
     WHERE lower(email) = lower($1) AND status = 'approved' AND expires_at > now()
     ORDER BY expires_at DESC LIMIT 1`,
    [email]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

export async function listRequests(db: Db, limit = 500): Promise<AccessRequest[]> {
  const { rows } = await db.query<RequestRow>(
    `SELECT ${COLUMNS} FROM access_requests ORDER BY created_at DESC LIMIT $1`,
    [limit]
  );
  return rows.map(toRequest);
}

/** Approves from any state. A fresh link replaces the old one and any live session ends. */
export async function markApproved(
  db: Db,
  id: string,
  expiresAt: Date,
  magicTokenHash: string
): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `UPDATE access_requests
     SET status = 'approved', approved_at = now(), updated_at = now(), expires_at = $2,
         magic_token_hash = $3, magic_consumed_at = NULL, session_nonce = NULL, decision_reason = NULL
     WHERE id = $1
     RETURNING ${COLUMNS}`,
    [id, expiresAt, magicTokenHash]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

/** Replaces the link of a grant that is still live. The session, if any, is kept. */
export async function replaceMagicToken(db: Db, id: string, magicTokenHash: string): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `UPDATE access_requests
     SET magic_token_hash = $2, magic_consumed_at = NULL, updated_at = now()
     WHERE id = $1 AND status = 'approved' AND expires_at > now()
     RETURNING ${COLUMNS}`,
    [id, magicTokenHash]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

export async function markRejected(db: Db, id: string, reason: string | null): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `UPDATE access_requests
     SET status = 'rejected', updated_at = now(), decision_reason = $2,
         magic_token_hash = NULL, session_nonce = NULL
     WHERE id = $1 AND status IN ('pending', 'approved')
     RETURNING ${COLUMNS}`,
    [id, reason]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

export async function markRevoked(db: Db, id: string): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `UPDATE access_requests
     SET status = 'revoked', updated_at = now(), magic_token_hash = NULL, session_nonce = NULL
     WHERE id = $1 AND status = 'approved'
     RETURNING ${COLUMNS}`,
    [id]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

/**
 * Uses a magic link. One statement: it matches only while the stored hash is
 * the one presented, and clears it, so a second use finds nothing to match.
 */
export async function consumeMagicToken(
  db: Db,
  id: string,
  magicTokenHash: string,
  sessionNonce: string
): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `UPDATE access_requests
     SET magic_token_hash = NULL, magic_consumed_at = now(), session_nonce = $3, updated_at = now()
     WHERE id = $1 AND status = 'approved' AND expires_at > now() AND magic_token_hash = $2
     RETURNING ${COLUMNS}`,
    [id, magicTokenHash, sessionNonce]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

/** True while this exact session is the live one for an approved, unexpired grant. */
export async function isSessionLive(db: Db, id: string, sessionNonce: string): Promise<boolean> {
  const { rowCount } = await db.query(
    `SELECT 1 FROM access_requests
     WHERE id = $1 AND status = 'approved' AND expires_at > now() AND session_nonce = $2`,
    [id, sessionNonce]
  );
  return rowCount > 0;
}

/** Ends a session. Only the holder of the session can name its nonce. */
export async function clearSession(db: Db, id: string, sessionNonce: string): Promise<AccessRequest | null> {
  const { rows } = await db.query<RequestRow>(
    `UPDATE access_requests SET session_nonce = NULL, updated_at = now()
     WHERE id = $1 AND session_nonce = $2
     RETURNING ${COLUMNS}`,
    [id, sessionNonce]
  );
  return rows[0] ? toRequest(rows[0]) : null;
}

export async function logAction(
  db: Db,
  action: AccessAuditAction,
  requestId?: string | null,
  details?: string
): Promise<void> {
  await db.query("INSERT INTO access_audit_logs (request_id, action, details) VALUES ($1, $2, $3)", [
    requestId ?? null,
    action,
    details ? details.slice(0, 1000) : null,
  ]);
}

export async function listAuditLogs(db: Db, limit = 200): Promise<AccessAuditLog[]> {
  const { rows } = await db.query<{
    id: string;
    request_id: string | null;
    action: AccessAuditAction;
    details: string | null;
    created_at: Date;
  }>(
    "SELECT id, request_id, action, details, created_at FROM access_audit_logs ORDER BY created_at DESC, id DESC LIMIT $1",
    [limit]
  );
  return rows.map((row) => ({
    id: String(row.id),
    requestId: row.request_id ?? undefined,
    action: row.action,
    timestamp: row.created_at.toISOString(),
    details: row.details ?? undefined,
  }));
}

/* ----------------------------- admin sessions ----------------------------- */

export async function insertAdminSession(db: Db, idHash: string, expiresAt: Date): Promise<void> {
  await db.query("INSERT INTO admin_sessions (id_hash, expires_at) VALUES ($1, $2)", [idHash, expiresAt]);
  // Housekeeping rides along with sign-in, which is rare.
  await db.query("DELETE FROM admin_sessions WHERE expires_at < now()");
}

export async function isAdminSessionLive(db: Db, idHash: string): Promise<boolean> {
  const { rowCount } = await db.query(
    "SELECT 1 FROM admin_sessions WHERE id_hash = $1 AND expires_at > now()",
    [idHash]
  );
  return rowCount > 0;
}

export async function deleteAdminSession(db: Db, idHash: string): Promise<boolean> {
  const { rowCount } = await db.query("DELETE FROM admin_sessions WHERE id_hash = $1", [idHash]);
  return rowCount > 0;
}

export { requireDb };
