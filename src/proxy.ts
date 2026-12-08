import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, SESSION_COOKIE_NAME } from "@/lib/access/cookie-names";
import { sessionRouteFor } from "@/lib/access/session-routing";

/**
 * Sends a request that carries a session cookie to the route tree that
 * verifies it, and refuses direct requests for that tree.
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
export function proxy(request: NextRequest) {
  const hasSessionCookie =
    request.cookies.has(SESSION_COOKIE_NAME) || request.cookies.has(ADMIN_COOKIE_NAME);
  const route = sessionRouteFor(request.nextUrl.pathname, hasSessionCookie);

  if (route.action === "pass") return NextResponse.next();

  const url = request.nextUrl.clone();
  // No route exists at this path, so the site's own 404 page answers.
  url.pathname = route.action === "rewrite" ? route.pathname : "/_private-route-not-found";
  const response = NextResponse.rewrite(url);
  if (route.action === "rewrite") {
    // A page chosen by a cookie must never be stored by a shared cache.
    response.headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
  }
  return response;
}

/*
 * Matcher values must be literals (they are read at build time), so the two
 * cookie names are repeated here; scripts/verify-auth-config.ts fails if they
 * drift from lib/access/cookie-names.ts.
 */
export const config = {
  matcher: [
    "/private",
    "/private/:path*",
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
