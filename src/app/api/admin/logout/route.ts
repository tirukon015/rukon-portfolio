import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, endAdminSession } from "@/lib/access/service";
import { readCookie } from "@/lib/access/request-cookies";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOrigin(request, "strict")) return crossOriginRefused();

  // Ended on the server first, so a copy of the cookie stops working too.
  await endAdminSession(readCookie(request, ADMIN_COOKIE_NAME));

  const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store, private" } });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
