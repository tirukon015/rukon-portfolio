import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE,
  createAdminSession,
  isAdminLoginConfigured,
  verifyAdminPassword,
} from "@/lib/access/service";
import { MissingSecretError } from "@/lib/access/secrets";
import { clientAddress, hitRateLimit, isRateLimited, tooManyRequests } from "@/lib/rate-limit";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private" };

/**
 * Failed sign-ins are counted per client and across all clients, in the
 * shared store (lib/rate-limit.ts), so the count survives a cold start and is
 * the same on every instance. Only failures count: signing in correctly never
 * locks anyone out. The real protection is still a long ADMIN_PASSWORD.
 */
const GLOBAL_SUBJECT = "all-clients";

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
  if (!isSameOrigin(request, "lenient")) return crossOriginRefused();

  const client = clientAddress(request);
  const [perClient, global] = await Promise.all([
    isRateLimited("adminLogin", client),
    isRateLimited("adminLoginGlobal", GLOBAL_SUBJECT),
  ]);
  if (!perClient.allowed || !global.allowed) {
    const blocked = !perClient.allowed ? perClient : global;
    return tooManyRequests(blocked.retryAfterSeconds, "Too many attempts. Try again later.");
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
      await Promise.all([hitRateLimit("adminLogin", client), hitRateLimit("adminLoginGlobal", GLOBAL_SUBJECT)]);
      return NextResponse.json({ error: "Invalid admin password." }, { status: 401, headers: NO_STORE });
    }

    const session = await createAdminSession();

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
