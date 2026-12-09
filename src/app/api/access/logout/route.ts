import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, endAccessSession } from "@/lib/access/service";
import { readCookie } from "@/lib/access/request-cookies";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

/**
 * POST only. A sign-out reachable by GET can be triggered by any page that
 * embeds an image pointing at it.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request, "strict")) return crossOriginRefused();

  // Ended on the server first, so a copy of the cookie stops working too.
  await endAccessSession(readCookie(request, SESSION_COOKIE_NAME));

  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store, private" } });
  response.cookies.delete(SESSION_COOKIE_NAME);
  return response;
}
