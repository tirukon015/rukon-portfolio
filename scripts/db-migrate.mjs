// Applies db/migrations/*.sql in order, once each.
//
//   npm run db:migrate                 apply pending migrations
//   npm run db:migrate -- --status     list applied and pending, change nothing
//   npm run db:migrate -- --if-configured
//                                      exit 0 quietly when there is no DATABASE_URL
//                                      (used by the Vercel build)
//
// Each migration runs in its own transaction, under an advisory lock so two
// deployments cannot apply the same file at once. A file that was applied is
// never run again; if its contents changed since, the run stops, because an
// edited migration means the database and the repository disagree.
// The connection string is never printed.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const args = new Set(process.argv.slice(2));
const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "db", "migrations");

if (!url) {
  if (args.has("--if-configured")) {
    console.log("db-migrate: no DATABASE_URL, skipping.");
    process.exit(0);
  }
  console.error("db-migrate: DATABASE_URL is not set.");
  process.exit(1);
}
// A preview or development build must never change the production schema.
if (args.has("--if-configured") && process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
  console.log(`db-migrate: VERCEL_ENV is ${process.env.VERCEL_ENV}, skipping.`);
  process.exit(0);
}

const files = fs.readdirSync(dir).filter((f) => /^\d{3}_[a-z0-9_]+\.sql$/.test(f)).sort();
const client = new pg.Client({ connectionString: url });

try {
  await client.connect();
  await client.query("SELECT pg_advisory_lock(727001)");
  await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version text PRIMARY KEY, checksum text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now())`);
  const applied = new Map(
    (await client.query("SELECT version, checksum FROM schema_migrations")).rows.map((r) => [r.version, r.checksum])
  );

  let ran = 0;
  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), "utf8").replace(/\r\n/g, "\n");
    const checksum = createHash("sha256").update(sql).digest("hex");
    const version = file.replace(/\.sql$/, "");

    if (applied.has(version)) {
      if (applied.get(version) !== checksum) {
        throw new Error(`${file} was changed after it was applied. Add a new migration instead.`);
      }
      if (args.has("--status")) console.log(`applied  ${file}`);
      continue;
    }
    if (args.has("--status")) {
      console.log(`pending  ${file}`);
      continue;
    }

    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (version, checksum) VALUES ($1, $2)", [version, checksum]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw new Error(`${file} failed and was rolled back: ${error.message}`);
    }
    console.log(`applied  ${file}`);
    ran += 1;
  }
  if (!args.has("--status")) console.log(`db-migrate: ${ran} applied, ${files.length - ran} already in place.`);
} catch (error) {
  // error.message from pg does not contain the connection string.
  console.error(`db-migrate: ${error.message}`);
  process.exitCode = 1;
} finally {
  await client.query("SELECT pg_advisory_unlock(727001)").catch(() => undefined);
  await client.end().catch(() => undefined);
}
