import { NextResponse } from "next/server";
import { verifyMagicToken, SESSION_COOKIE_NAME } from "@/lib/access/service";
import { interstitialPage } from "@/lib/access/interstitial";
import { clientAddress, hitRateLimit, tooManyRequests } from "@/lib/rate-limit";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

/**
 * The magic link.
 *
 * The link works once, so opening it must not be what uses it: a mail scanner
 * or a link preview would spend it before the person it was sent to arrived.
 * GET shows a page with a button and reads nothing. POST, from that button,
 * exchanges the link for a session.
 */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!token) {
    return NextResponse.redirect(new URL("/en/access?error=missing_token", request.url));
  }
  return interstitialPage({
    title: "Confirm access",
    heading: "Open the confidential portfolio",
    bodyHtml:
      "<p>This link signs this browser in to the full case studies. It works once, so use it on the device you want to read on.</p>",
    form: { action: "/access/verify", fields: { token }, submitLabel: "Continue" },
  });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request, "lenient")) return crossOriginRefused();

  const limit = await hitRateLimit("magicLinkVerify", clientAddress(request));
  if (!limit.allowed) return tooManyRequests(limit.retryAfterSeconds);

  let token: string | null = null;
  try {
    const value = (await request.formData()).get("token");
    token = typeof value === "string" ? value : null;
  } catch {
    token = null;
  }

  // 303 turns the POST into a GET of the destination.
  const result = token ? await verifyMagicToken(token) : { valid: false as const };
  if (!result.valid || !result.sessionToken) {
    return NextResponse.redirect(new URL("/en/access?error=invalid_or_expired", request.url), 303);
  }

  const response = NextResponse.redirect(new URL("/en/work/rpoms?unlocked=true", request.url), 303);
  response.headers.set("Cache-Control", "no-store, private");
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: result.sessionToken,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    // The cookie lasts exactly as long as the grant.
    maxAge: result.maxAge,
  });
  return response;
}
