/**
 * The two session cookie names, in a module with no imports.
 *
 * `src/proxy.ts` needs the names to decide which route tree serves a request,
 * and must not load the access service (signing keys, the request store) to
 * get them. `service.ts` re-exports both, so everything else keeps importing
 * them from there. The names are not secrets.
 */
export const SESSION_COOKIE_NAME = "portfolio_auth_session";
export const ADMIN_COOKIE_NAME = "portfolio_admin_session";
