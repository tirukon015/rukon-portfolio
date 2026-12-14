import { stripLocalePrefix } from "@/lib/i18n/locales";

/**
 * Which route tree serves a page request. Pure, so it can be tested without a
 * server (scripts/verify-auth-config.ts) and imported by `src/proxy.ts`.
 *
 * The site has two trees that render the same pages (docs/ARCHITECTURE.md §3):
 *
 *   app/[locale]/(site)    reads no cookie. Always the public projection.
 *                          Prerendered and cached, which is safe because
 *                          nothing in it depends on who is asking.
 *   app/[locale]/private   verifies the session on every request and is never
 *                          cached.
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

/** Page routes, without their language, that have a mirror in the private tree. Anything else passes through. */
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
  const { locale, pathname: bare } = stripLocalePrefix(pathname);
  // The private tree is an implementation detail with no public address. A
  // direct request is refused whoever sends it, cookie or not.
  const lower = bare.toLowerCase();
  if (lower === PRIVATE_PREFIX || lower.startsWith(PRIVATE_PREFIX + "/")) return { action: "not-found" };
  // Every page has a language. `/` is the language router, not a page.
  if (!hasSessionCookie || !locale) return { action: "pass" };
  if (!MIRRORED.some((re) => re.test(bare))) return { action: "pass" };
  return { action: "rewrite", pathname: `/${locale}${PRIVATE_PREFIX}${bare === "/" ? "" : bare}` };
}
