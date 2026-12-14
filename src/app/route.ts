import { NextResponse, type NextRequest } from "next/server";
import { chooseLocale, LOCALE_COOKIE } from "@/lib/i18n/config";
import { getI18nConfig } from "@/lib/i18n/config-store";
import { localePath } from "@/lib/i18n/locales";

export const dynamic = "force-dynamic";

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
 * The front door. Sends a visitor to the homepage in their language: the one
 * they chose, or their country's, or the fallback (`chooseLocale`).
 *
 * This is the only address that looks at who is asking. Every page has its
 * language in its own address and answers everyone alike, which is what keeps
 * pages cacheable and lets a crawler see all of them. The redirect is
 * temporary and never cached, because the next visitor's answer may differ.
 */
export async function GET(request: NextRequest) {
  const locale = chooseLocale(await getI18nConfig(), {
    preference: request.cookies.get(LOCALE_COOKIE)?.value,
    country: countryOf(request),
  });
  // Relative, so it is right behind any proxy; the query (campaign tags) is kept.
  return new NextResponse(null, {
    status: 307,
    headers: {
      Location: localePath(locale, "/") + request.nextUrl.search,
      "Cache-Control": "private, no-store",
      Vary: "Cookie",
    },
  });
}
