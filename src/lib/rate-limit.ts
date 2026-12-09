import "server-only";
import { createHash } from "node:crypto";
import { getDb } from "@/lib/db/client";

/**
 * Rate limits shared by every server instance.
 *
 * Fixed windows counted in PostgreSQL: one row per bucket and window, and one
 * atomic upsert per hit, so two instances serving the same client count
 * together. Without a database the counts fall back to this process's memory,
 * which is what the site had before: a speed bump per instance, not a limit.
 *
 * A bucket is named by a scope and a subject. The subject (an address, an
 * email) is hashed first, so the table holds no personal data.
 */

export type RateLimitRule = { limit: number; windowSeconds: number };

export type RateLimitResult = { allowed: boolean; count: number; retryAfterSeconds: number };

/** The limits, in one place. Generous to a person, tight for a script. */
export const RATE_LIMITS = {
  /** Failed admin sign-ins per client. */
  adminLogin: { limit: 5, windowSeconds: 15 * 60 },
  /** Failed admin sign-ins from everywhere, against a distributed guess. */
  adminLoginGlobal: { limit: 60, windowSeconds: 15 * 60 },
  accessRequest: { limit: 5, windowSeconds: 60 * 60 },
  /** Fresh magic links sent to one address. */
  magicLinkEmail: { limit: 3, windowSeconds: 60 * 60 },
  magicLinkVerify: { limit: 20, windowSeconds: 10 * 60 },
  decision: { limit: 30, windowSeconds: 10 * 60 },
  cvRequest: { limit: 10, windowSeconds: 60 * 60 },
  contact: { limit: 5, windowSeconds: 60 * 60 },
  /** The same message from the same sender, sent again. */
  contactDuplicate: { limit: 1, windowSeconds: 10 * 60 },
} as const satisfies Record<string, RateLimitRule>;

export type RateLimitScope = keyof typeof RATE_LIMITS;

const memory = new Map<string, { count: number; windowStart: number }>();

function bucketName(scope: string, subject: string): string {
  return `${scope}:${createHash("sha256").update(subject).digest("hex").slice(0, 32)}`;
}

function windowStartFor(rule: RateLimitRule, now: number): number {
  const size = rule.windowSeconds * 1000;
  return Math.floor(now / size) * size;
}

function result(rule: RateLimitRule, count: number, windowStart: number, now: number): RateLimitResult {
  const retryAfterSeconds = Math.max(1, Math.ceil((windowStart + rule.windowSeconds * 1000 - now) / 1000));
  return { allowed: count <= rule.limit, count, retryAfterSeconds };
}

function memoryHit(bucket: string, rule: RateLimitRule, now: number, increment: boolean): RateLimitResult {
  const windowStart = windowStartFor(rule, now);
  // Bounded, so a flood of distinct subjects cannot grow it without limit.
  if (memory.size > 5000) memory.clear();
  const entry = memory.get(bucket);
  let count = entry && entry.windowStart === windowStart ? entry.count : 0;
  if (increment) {
    count += 1;
    memory.set(bucket, { count, windowStart });
  }
  return result(rule, count, windowStart, now);
}

async function run(scope: RateLimitScope, subject: string, increment: boolean): Promise<RateLimitResult> {
  const rule: RateLimitRule = RATE_LIMITS[scope];
  const bucket = bucketName(scope, subject);
  const now = Date.now();
  const windowStart = windowStartFor(rule, now);

  const db = getDb();
  if (!db) return memoryHit(bucket, rule, now, increment);

  try {
    if (!increment) {
      const { rows } = await db.query<{ count: number }>(
        "SELECT count FROM rate_limits WHERE bucket = $1 AND window_start = $2",
        [bucket, new Date(windowStart)]
      );
      return result(rule, rows[0]?.count ?? 0, windowStart, now);
    }
    const { rows } = await db.query<{ count: number }>(
      `INSERT INTO rate_limits (bucket, window_start) VALUES ($1, $2)
       ON CONFLICT (bucket, window_start) DO UPDATE SET count = rate_limits.count + 1
       RETURNING count`,
      [bucket, new Date(windowStart)]
    );
    // Old windows are useless. Clearing them on about one hit in fifty keeps
    // the table small without a scheduled job.
    if (Math.random() < 0.02) {
      await db.query("DELETE FROM rate_limits WHERE window_start < now() - interval '1 day'");
    }
    return result(rule, rows[0].count, windowStart, now);
  } catch (error) {
    // A database fault must not take the forms down with it, and must not
    // remove the limit either: count in memory until it is back.
    console.error("[rate-limit] falling back to memory:", error instanceof Error ? error.name : "error");
    return memoryHit(bucket, rule, now, increment);
  }
}

/** Counts one hit and says whether it is within the limit. */
export function hitRateLimit(scope: RateLimitScope, subject: string): Promise<RateLimitResult> {
  return run(scope, subject, true);
}

/** Reads the current count without adding to it. */
export function peekRateLimit(scope: RateLimitScope, subject: string): Promise<RateLimitResult> {
  return run(scope, subject, false);
}

/** `allowed` is false once the count has reached the limit, before another hit. */
export async function isRateLimited(scope: RateLimitScope, subject: string): Promise<RateLimitResult> {
  const current = await peekRateLimit(scope, subject);
  return { ...current, allowed: current.count < RATE_LIMITS[scope].limit };
}

/**
 * The address a request came from.
 *
 * On Vercel the platform sets these headers itself and discards what the
 * client sent, so they can be trusted there. Anywhere else they are only a
 * best effort, which is all a rate limit needs.
 */
export function clientAddress(request: Request): string {
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/** The 429 every limited route answers with. */
export function tooManyRequests(retryAfterSeconds: number, message = "Too many requests. Please try again later.") {
  return Response.json(
    { error: message },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfterSeconds), "Cache-Control": "no-store, private" },
    }
  );
}

/** Tests only. */
export function resetMemoryRateLimits(): void {
  memory.clear();
}
