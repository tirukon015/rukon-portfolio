import { NextResponse, type NextRequest } from "next/server";
import { chooseLocale, LOCALE_COOKIE } from "./config";
import { getI18nConfig } from "./config-store";
import { localePath } from "./locales";

/**
 * The visitor's country, when the host can be believed about it. Vercel sets
 * this header itself and overwrites whatever a client sends; anywhere else it
 * would be the client's own claim, so it is ignored and the visitor gets the
 * fallback language. It is used for this one decision and never stored.
 */
function countryOf(request: NextRequest): string | null {
  return process.env.VERCEL ? request.headers.get("x-vercel-ip-country") : null;
}

/**
 * The front door, `/`. Sends a visitor to the homepage in their language: the
 * one they chose, or their country's, or the fallback (`chooseLocale`).
 *
 * This is the only address that looks at who is asking. Every page has its
 * language in its own address and answers everyone alike, which is what keeps
 * pages cacheable and lets a crawler see all of them. The redirect is
 * temporary and never cached, because the next visitor's answer may differ.
 *
 * Answered by the proxy, which runs in the region nearest the visitor; a route
 * handler would run in the functions' single region (US East on Vercel), a
 * round trip across the world for a visitor in Malaysia. `app/route.ts` uses
 * the same function as a fallback.
 */
export async function frontDoor(request: NextRequest): Promise<NextResponse> {
  const locale = chooseLocale(await getI18nConfig(), {
    preference: request.cookies.get(LOCALE_COOKIE)?.value,
    country: countryOf(request),
  });
  // Absolute: the proxy refuses a relative Location. The query (campaign tags) is kept.
  const response = NextResponse.redirect(new URL(localePath(locale, "/") + request.nextUrl.search, request.url), 307);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Cookie");
  return response;
}
