import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/lib/access/cookie-names";
import { sessionRouteFor } from "@/lib/access/session-routing";
import { activeFallback } from "@/lib/i18n/config";
import { getI18nConfig } from "@/lib/i18n/config-store";
import { frontDoor } from "@/lib/i18n/front-door";
import { localePath, stripLocalePrefix } from "@/lib/i18n/locales";

/**
 * Three jobs, all routing only.
 *
 * 1. A language that is switched off has no pages: its addresses go to the
 *    same page in the fallback language, temporarily and uncached, because
 *    the owner can switch it on at any moment. English is always on, so
 *    English pages skip this and, with no session cookie, the proxy itself.
 *
 * 2. Sends a request that carries a session cookie to the route tree that
 * verifies it, and refuses direct requests for that tree.
 *
 * 3. Answers `/`, the front door, with a redirect to the visitor's language.
 *
 * Read `lib/access/session-routing.ts` first: this file decides nothing about
 * access. It checks that a cookie is present and rewrites; the session itself
 * is verified by the page that then renders. The admin cookie is routed the
 * same way so that the owner's visits use the tree that loads no analytics.
 *
 * The matcher keeps this off every anonymous page view: without one of the
 * two cookies the proxy is not invoked, and the prerendered page is served
 * straight from the cache.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // 3. The front door: answered here, near the visitor (lib/i18n/front-door.ts).
  if (pathname === "/") return frontDoor(request);
  const hasSessionCookie =
    request.cookies.has(SESSION_COOKIE_NAME) || request.cookies.has(ADMIN_COOKIE_NAME);
  const route = sessionRouteFor(pathname, hasSessionCookie);

  if (route.action === "not-found") {
    // No page has this address, so the 404 page answers (see next.config.ts).
    return NextResponse.rewrite(new URL("/en/not-found", request.url));
  }

  const { locale } = stripLocalePrefix(pathname);
  if (locale && locale !== "en") {
    const config = await getI18nConfig();
    if (!config.enabled.includes(locale)) {
      const url = new URL(localePath(activeFallback(config), pathname) + search, request.url);
      const response = NextResponse.redirect(url, 307);
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
  }

  if (route.action === "pass") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = route.pathname;
  const response = NextResponse.rewrite(url);
  // A page chosen by a cookie must never be stored by a shared cache.
  response.headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
  return response;
}

/*
 * Matcher values must be literals (they are read at build time), so the two
 * cookie names are repeated here; scripts/verify-auth-config.ts fails if they
 * drift from lib/access/cookie-names.ts.
 */
export const config = {
  matcher: [
    // The front door: picks the visitor's language.
    "/",
    "/private",
    "/private/:path*",
    // Session pages are refused under a language too. The languages that can
    // be switched off always pass through here.
    "/en/private",
    "/en/private/:path*",
    "/(de|ms|bn)",
    "/(de|ms|bn)/:path*",
    // Page paths only: not the API, build assets, the admin area, or any
    // path with a file extension (feeds, images, text views).
    {
      source: "/((?!api/|_next/|admin|private|.*\\..*).*)",
      has: [{ type: "cookie", key: "portfolio_auth_session" }],
    },
    {
      source: "/((?!api/|_next/|admin|private|.*\\..*).*)",
      has: [{ type: "cookie", key: "portfolio_admin_session" }],
    },
  ],
};
