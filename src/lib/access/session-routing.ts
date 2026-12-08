/**
 * Which route tree serves a page request. Pure, so it can be tested without a
 * server (scripts/verify-auth-config.ts) and imported by `src/proxy.ts`.
 *
 * The site has two trees that render the same pages (docs/ARCHITECTURE.md §3):
 *
 *   app/(site)    reads no cookie. Always the public projection. Prerendered
 *                 and cached, which is safe because nothing in it depends on
 *                 who is asking.
 *   app/private   verifies the session on every request and is never cached.
 *
 * A request that carries a session cookie is rewritten to the second tree.
 * This function only looks at whether a cookie is PRESENT. It grants nothing:
 * the token is verified in the private tree (signature, expiry, revocation),
 * and a forged or expired cookie gets the public projection there. If this
 * routing ever failed, a signed-in visitor would see the public page; an
 * anonymous one can never be handed the private one.
 */
export const PRIVATE_PREFIX = "/private";

export type SessionRoute =
  | { action: "pass" }
  | { action: "not-found" }
  | { action: "rewrite"; pathname: string };

/** Page routes that have a mirror under app/private. Anything else passes through. */
const MIRRORED: RegExp[] = [
  /^\/$/,
  /^\/work$/,
  /^\/work\/[^/]+$/,
  /^\/work\/[^/]+\/case-study$/,
  /^\/blog$/,
  /^\/blog\/[^/]+$/,
  /^\/blog\/page\/[^/]+$/,
  /^\/blog\/category\/[^/]+$/,
  /^\/cv$/,
  /^\/access$/,
];

export function sessionRouteFor(pathname: string, hasSessionCookie: boolean): SessionRoute {
  // The private tree is an implementation detail with no public address. A
  // direct request is refused whoever sends it, cookie or not.
  const lower = pathname.toLowerCase();
  if (lower === PRIVATE_PREFIX || lower.startsWith(PRIVATE_PREFIX + "/")) return { action: "not-found" };
  if (!hasSessionCookie) return { action: "pass" };
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (!MIRRORED.some((re) => re.test(clean))) return { action: "pass" };
  return { action: "rewrite", pathname: clean === "/" ? PRIVATE_PREFIX : PRIVATE_PREFIX + clean };
}
