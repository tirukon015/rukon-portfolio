/**
 * Translated text laid over English data.
 *
 * A translation file mirrors the shape of the English object and gives only
 * the text that changes. Everything else (slugs, links, dates, image files,
 * code samples, states) is read from the English original, so a translation
 * can never break a link or turn "not connected" into "implemented".
 */
export type TextOverlay<T> = T extends string
  ? string
  : T extends number | boolean | null | undefined
    ? never
    : T extends readonly (infer U)[]
      ? readonly TextOverlay<U>[]
      : T extends object
        ? { readonly [K in keyof T]?: TextOverlay<NonNullable<T[K]>> }
        : never;

/** Keys a translation may never replace. Their values are identifiers, not prose. */
export const PROTECTED_KEYS: ReadonlySet<string> = new Set([
  "slug", "id", "key", "name", "href", "src", "srcDark", "width", "height", "wide", "date", "updated", "published",
  "type", "state", "kind", "tier", "variant", "code", "lang", "ordered", "category", "categorySlug", "categories",
  "relatedProjects", "relatedPosts", "evidence", "projects", "anchorProject", "projectSlugs", "canonical",
  "contentType", "searchIntent", "confidential", "hidden", "external", "email", "emailHref", "links", "domain",
  "canonicalHost", "githubLogin", "initials",
]);

/** `links` is protected because it is a map of URLs on `site`; as a list, its labels are text. */
export const isProtected = (key: string, value: unknown) => PROTECTED_KEYS.has(key) && !(key === "links" && Array.isArray(value));

export type OverlayProblem = { path: string; problem: string };

/**
 * Lays `overlay` over `base` and returns a new value. Anything that does not
 * fit (an unknown key, a protected key, a list of another length, empty text)
 * is reported to `onProblem` and the English value is kept.
 */
export function applyOverlay<T>(base: T, overlay: unknown, onProblem?: (p: OverlayProblem) => void, path = ""): T {
  const report = (problem: string) => onProblem?.({ path: path || "(root)", problem });
  if (overlay === undefined || overlay === null) return base;

  if (typeof base === "string") {
    if (typeof overlay !== "string") return report("expected text"), base;
    // An empty English text (a blank table header cell) stays empty.
    if (!overlay.trim()) return base.trim() ? (report("empty text"), base) : base;
    return overlay as T;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(overlay)) return report("expected a list"), base;
    if (overlay.length !== base.length) return report(`list has ${overlay.length} items, English has ${base.length}`), base;
    return base.map((item, i) => applyOverlay(item, overlay[i], onProblem, `${path}[${i}]`)) as T;
  }
  if (base && typeof base === "object") {
    if (typeof overlay !== "object" || Array.isArray(overlay)) return report("expected an object"), base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(overlay)) {
      if (value === undefined) continue;
      const at = path ? `${path}.${key}` : key;
      if (!(key in out) || out[key] === undefined) onProblem?.({ path: at, problem: "does not exist in English" });
      else if (isProtected(key, out[key])) onProblem?.({ path: at, problem: "must not be translated" });
      else out[key] = applyOverlay(out[key], value, onProblem, at);
    }
    return out as T;
  }
  report("is not text");
  return base;
}

/** Every text path in `base` that `overlay` leaves in English. */
export function untranslatedPaths(base: unknown, overlay: unknown, path = ""): string[] {
  if (typeof base === "string") return base.trim() && typeof overlay !== "string" ? [path] : [];
  if (Array.isArray(base)) {
    return base.flatMap((item, i) => untranslatedPaths(item, Array.isArray(overlay) ? overlay[i] : undefined, `${path}[${i}]`));
  }
  if (base && typeof base === "object") {
    return Object.entries(base).flatMap(([key, value]) =>
      isProtected(key, value)
        ? []
        : untranslatedPaths(value, (overlay as Record<string, unknown> | undefined)?.[key], path ? `${path}.${key}` : key)
    );
  }
  return [];
}
