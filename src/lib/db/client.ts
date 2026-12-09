import "server-only";
import { Pool, type PoolClient, type QueryResultRow } from "pg";

/**
 * The one place the database is opened.
 *
 * PostgreSQL through `pg`, configured by DATABASE_URL (POSTGRES_URL is read
 * too, because that is the name some providers inject). Without either there
 * is no database, and `getDb()` says so with null: callers then refuse the
 * request instead of pretending to have stored something.
 *
 * Every query is parameterised. No value is ever concatenated into SQL.
 */

export interface Db {
  query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: readonly unknown[]
  ): Promise<{ rows: T[]; rowCount: number }>;
  /** Runs `fn` in one transaction: committed if it returns, rolled back if it throws. */
  transaction<T>(fn: (tx: Db) => Promise<T>): Promise<T>;
}

/** Thrown when something must be stored and no database is configured or reachable. */
export class StorageUnavailableError extends Error {
  constructor(message = "Persistent storage is not available.") {
    super(message);
    this.name = "StorageUnavailableError";
  }
}

type DbState = { pool?: Pool; url?: string; override?: Db | null };

// Route handlers can be bundled separately; the process-wide object is shared.
const globalStore = globalThis as typeof globalThis & { __portfolioDb?: DbState };
const state: DbState = (globalStore.__portfolioDb ??= {});

function connectionString(): string | null {
  const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
  return url || null;
}

function wrap(runner: Pool | PoolClient, pool: Pool | null): Db {
  return {
    async query<T extends QueryResultRow>(text: string, params?: readonly unknown[]) {
      const result = await runner.query<T>(text, params as unknown[] | undefined);
      return { rows: result.rows, rowCount: result.rowCount ?? 0 };
    },
    async transaction<T>(fn: (tx: Db) => Promise<T>): Promise<T> {
      // Already inside a transaction: join it.
      if (!pool) return fn(this);
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const value = await fn(wrap(client, null));
        await client.query("COMMIT");
        return value;
      } catch (error) {
        await client.query("ROLLBACK").catch(() => undefined);
        throw error;
      } finally {
        client.release();
      }
    },
  };
}

/** The database, or null when none is configured. */
export function getDb(): Db | null {
  if (state.override !== undefined) return state.override;

  const url = connectionString();
  if (!url) return null;

  if (!state.pool || state.url !== url) {
    void state.pool?.end().catch(() => undefined);
    const pool = new Pool({
      connectionString: url,
      // Small on purpose: serverless instances each hold their own pool.
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
    });
    // An idle client dropping must not crash the process. The message can
    // name the host, so only the error class is logged.
    pool.on("error", (error) => console.error("[db] idle client error:", error.name));
    state.pool = pool;
    state.url = url;
  }
  return wrap(state.pool, state.pool);
}

/** The database, or a StorageUnavailableError. */
export function requireDb(): Db {
  const db = getDb();
  if (!db) throw new StorageUnavailableError();
  return db;
}

export function isDatabaseConfigured(): boolean {
  return getDb() !== null;
}

/** Closes the pool. For scripts and tests; the app never calls it. */
export async function closeDb(): Promise<void> {
  const pool = state.pool;
  state.pool = undefined;
  state.url = undefined;
  await pool?.end().catch(() => undefined);
}

/** Tests only: `null` simulates "no database", `undefined` restores the real one. */
export function setDbForTests(db: Db | null | undefined): void {
  state.override = db;
}
