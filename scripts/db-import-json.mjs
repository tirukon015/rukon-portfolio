// Imports the old JSON access store into PostgreSQL.
//
//   node scripts/db-import-json.mjs <path-to-access-requests.json> [--dry-run]
//
// Safe to run more than once: a request that is already there (same id) is
// left alone, and so is an audit event that is already there. The JSON file is
// only read. It is never changed or deleted, so it remains the backup.
// Old magic links and session tokens are not imported: they were stored in
// the clear, and every session from before the move is invalid anyway.
// Prints counts only, never a name or an address.
import fs from "node:fs";
import pg from "pg";

const file = process.argv[2];
const dryRun = process.argv.includes("--dry-run");
const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();

if (!file || file.startsWith("--")) {
  console.error("usage: node scripts/db-import-json.mjs <access-requests.json> [--dry-run]");
  process.exit(1);
}
if (!url) {
  console.error("db-import-json: DATABASE_URL is not set.");
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(file, "utf8"));
const requests = Array.isArray(data.requests) ? data.requests : [];
const logs = Array.isArray(data.logs) ? data.logs : [];
const STATUSES = new Set(["pending", "approved", "rejected", "revoked"]);
const ACTIONS = new Set(["request_submitted", "approved", "rejected", "revoked", "session_authenticated", "session_revoked"]);
const cut = (value, max) => (typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null);

const report = { requests: requests.length, imported: 0, alreadyPresent: 0, skippedInvalid: 0, logs: logs.length, logsImported: 0, logsAlreadyPresent: 0, logsSkipped: 0 };
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query("BEGIN");

  // Oldest first, so that of two open requests from one address the first is kept.
  for (const r of [...requests].sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)))) {
    const valid = typeof r.id === "string" && r.id && cut(r.name, 150) && cut(r.email, 250) && cut(r.reason, 2000) && STATUSES.has(r.status) && !Number.isNaN(Date.parse(r.createdAt));
    if (!valid) { report.skippedInvalid += 1; continue; }

    // An approval must have an end date. One without is given the old default of seven days.
    let expiresAt = r.expiresAt && !Number.isNaN(Date.parse(r.expiresAt)) ? new Date(r.expiresAt) : null;
    if (r.status === "approved" && !expiresAt) {
      expiresAt = new Date(Date.parse(r.approvedAt || r.updatedAt || r.createdAt) + 7 * 86400000);
    }

    await client.query("SAVEPOINT one");
    try {
      const res = await client.query(
        `INSERT INTO access_requests (id, name, email, company, role, reason, status, created_at, updated_at, approved_at, expires_at, decision_reason)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT DO NOTHING`,
        [r.id, cut(r.name, 150), cut(r.email, 250).toLowerCase(), cut(r.company, 200), cut(r.role, 200), cut(r.reason, 2000), r.status,
         new Date(r.createdAt), new Date(r.updatedAt || r.createdAt), r.approvedAt ? new Date(r.approvedAt) : null, expiresAt, cut(r.decisionReason, 500)]
      );
      if (res.rowCount) report.imported += 1; else report.alreadyPresent += 1;
      await client.query("RELEASE SAVEPOINT one");
    } catch {
      await client.query("ROLLBACK TO SAVEPOINT one");
      report.skippedInvalid += 1;
    }
  }

  const known = new Set((await client.query("SELECT id FROM access_requests")).rows.map((row) => row.id));
  for (const l of logs) {
    if (!ACTIONS.has(l.action) || Number.isNaN(Date.parse(l.timestamp))) { report.logsSkipped += 1; continue; }
    const requestId = known.has(l.requestId) ? l.requestId : null;
    const res = await client.query(
      `INSERT INTO access_audit_logs (request_id, action, details, created_at)
       SELECT $1, $2, $3, $4
       WHERE NOT EXISTS (SELECT 1 FROM access_audit_logs
                         WHERE action = $2 AND created_at = $4 AND request_id IS NOT DISTINCT FROM $1)`,
      [requestId, l.action, cut(l.details, 1000), new Date(l.timestamp)]
    );
    if (res.rowCount) report.logsImported += 1; else report.logsAlreadyPresent += 1;
  }

  // Integrity: every valid request in the file must now be in the table.
  const ids = requests.filter((r) => typeof r.id === "string").map((r) => r.id);
  const present = (await client.query("SELECT count(*)::int AS n FROM access_requests WHERE id = ANY($1)", [ids])).rows[0].n;
  report.presentAfter = present;
  const expected = report.imported + report.alreadyPresent;
  if (present < expected) throw new Error(`integrity check failed: ${present} present, ${expected} expected`);

  await client.query(dryRun ? "ROLLBACK" : "COMMIT");
  console.log(`db-import-json${dryRun ? " (dry run, nothing kept)" : ""}: ${JSON.stringify(report)}`);
} catch (error) {
  await client.query("ROLLBACK").catch(() => undefined);
  console.error(`db-import-json: ${error.message}. Nothing was imported.`);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => undefined);
}
