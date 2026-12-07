import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE,
  createAdminSession,
  isAdminLoginConfigured,
  verifyAdminPassword,
} from "@/lib/access/service";
import { MissingSecretError } from "@/lib/access/secrets";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private" };

/**
 * Failed sign-ins per client, to slow down guessing.
 *
 * Held in memory, so it is per server instance and resets on a cold start: a
 * speed bump, not a lockout. The real protection is a long ADMIN_PASSWORD.
 */
const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isBlocked(key: string, now: number): boolean {
  const entry = failures.get(key);
  if (!entry) return false;
  if (entry.resetAt <= now) {
    failures.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILURES;
}

function recordFailure(key: string, now: number) {
  // Bounded, so a flood of distinct addresses cannot grow it without limit.
  if (failures.size > 5000) failures.clear();
  const entry = failures.get(key);
  if (!entry || entry.resetAt <= now) {
    failures.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function unavailable() {
  return NextResponse.json(
    { error: "Admin sign-in is not available on this deployment." },
    { status: 503, headers: NO_STORE }
  );
}

export async function POST(request: Request) {
  // Checked first: without both secrets nobody can sign in, and saying so is
  // more useful than "wrong password". The response names no variable.
  if (!isAdminLoginConfigured()) return unavailable();

  const key = clientKey(request);
  const now = Date.now();
  if (isBlocked(key, now)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429, headers: NO_STORE }
    );
  }

  let password: unknown;
  try {
    const body = (await request.json()) as { password?: unknown } | null;
    password = body?.password;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400, headers: NO_STORE });
  }

  try {
    if (!verifyAdminPassword(password)) {
      recordFailure(key, now);
      return NextResponse.json({ error: "Invalid admin password." }, { status: 401, headers: NO_STORE });
    }

    const session = createAdminSession();
    failures.delete(key);

    const response = NextResponse.json({ ok: true }, { headers: NO_STORE });
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: session,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_SESSION_MAX_AGE,
    });
    return response;
  } catch (err) {
    if (err instanceof MissingSecretError) return unavailable();
    // The error name only: never the request body or anything derived from it.
    console.error("Admin login failed:", err instanceof Error ? err.name : "unknown error");
    return NextResponse.json({ error: "Failed to authenticate." }, { status: 500, headers: NO_STORE });
  }
}
