import { NextResponse } from "next/server";
import { isAccessConfigured, submitAccessRequest } from "@/lib/access/service";
import { MissingSecretError } from "@/lib/access/secrets";
import { StorageUnavailableError } from "@/lib/db/client";
import { clientAddress, hitRateLimit, tooManyRequests } from "@/lib/rate-limit";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private" };
const UNAVAILABLE = "Access requests aren't available right now. Please email me instead.";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export async function POST(request: Request) {
  // Refuse before reading anything: a request recorded by a deployment that
  // cannot store it or sign an approval could never be granted.
  if (!isAccessConfigured()) return json({ error: UNAVAILABLE }, 503);
  if (!isSameOrigin(request, "lenient")) return crossOriginRefused();

  let body: Record<string, unknown> | null;
  try {
    body = (await request.json()) as Record<string, unknown> | null;
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const name = text(body?.name);
  const email = text(body?.email);
  const company = text(body?.company);
  const role = text(body?.role);
  const reason = text(body?.reason);

  if (!name) return json({ error: "Name is required." }, 400);
  if (!email || !isValidEmail(email)) return json({ error: "A valid email address is required." }, 400);
  if (reason.length < 5) {
    return json(
      { error: "Please briefly describe why you are requesting access (e.g. role, recruitment, evaluation)." },
      400
    );
  }
  if (name.length > 150 || email.length > 250 || reason.length > 2000 || company.length > 200 || role.length > 200) {
    return json({ error: "One of the submitted fields exceeds length limits." }, 400);
  }
  if (/[\r\n]/.test(name) || /[\r\n]/.test(email)) {
    return json({ error: "Invalid characters in a field." }, 400);
  }

  // After validation, so a typo does not use up an attempt.
  const limit = await hitRateLimit("accessRequest", clientAddress(request));
  if (!limit.allowed) return tooManyRequests(limit.retryAfterSeconds);

  try {
    await submitAccessRequest({ name, email, company, role, reason });
    // The same answer whether this is a new request, a repeat of an open one,
    // or an address that already has access: the form is not a way to find
    // out who has been approved.
    return json({
      ok: true,
      message: "Access request received. You will receive an email once your access is approved.",
    });
  } catch (err) {
    if (err instanceof MissingSecretError || err instanceof StorageUnavailableError) {
      return json({ error: UNAVAILABLE }, 503);
    }
    console.error("Failed to process access request:", err instanceof Error ? err.name : "error");
    return json({ error: "An unexpected error occurred. Please try again." }, 500);
  }
}
