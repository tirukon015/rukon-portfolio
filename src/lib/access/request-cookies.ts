/**
 * Reads one cookie from a request's Cookie header.
 *
 * Route handlers use this instead of `cookies()` from next/headers so that
 * they depend on nothing but the Request they were given, and can be called
 * directly by the test suites.
 */
export function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(`${name}=`)) {
      const raw = trimmed.slice(name.length + 1);
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    }
  }
  return undefined;
}
