import { site } from "@/content/site";

/**
 * Cross-site request forgery check for routes that change something.
 *
 * Browsers attach an Origin header to every cross-origin request and to every
 * same-origin POST. The session cookies are SameSite=Lax, which already keeps
 * them off cross-site POSTs; this is the second, independent check, and it
 * also covers the forms that need no cookie.
 *
 *   strict:  the header must be present and must be this site.
 *            For actions authorised by a cookie.
 *   lenient: a header that is present must be this site; a request with none
 *            (curl, a server, an old client) is let through.
 *            For public forms, which carry no ambient authority to abuse.
 */
function allowedOrigins(request: Request): Set<string> {
  const origins = new Set<string>([
    `https://${site.canonicalHost}`,
    `https://${site.canonicalHost.replace(/^www\./, "")}`,
  ]);
  // Whatever host this deployment is being served on: a preview URL, localhost.
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (host) {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || new URL(request.url).protocol.replace(":", "");
    origins.add(`${proto}://${host}`);
  }
  origins.add(new URL(request.url).origin);
  return origins;
}

export function isSameOrigin(request: Request, mode: "strict" | "lenient"): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return mode === "lenient";
  return allowedOrigins(request).has(origin);
}

export function crossOriginRefused() {
  return Response.json(
    { error: "This request did not come from this site." },
    { status: 403, headers: { "Cache-Control": "no-store, private" } }
  );
}
