/**
 * Supported locales and URL path helpers.
 *
 * Pure module (no `server-only`, no DB/Node imports) so both Server Components,
 * Client Components, `src/proxy.ts` and `scripts/*` can import it safely.
 */

export const SUPPORTED_LOCALES = ["en", "de", "ms", "bn"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export type LocaleMeta = {
  code: Locale;
  nativeName: string;
  englishName: string;
  /** The HTML `lang` attribute, and the Intl and JSON-LD language code. */
  bcp47: string;
  ogLocale: string;
};

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    nativeName: "English",
    englishName: "English",
    bcp47: "en",
    ogLocale: "en_US",
  },
  de: {
    code: "de",
    nativeName: "Deutsch",
    englishName: "German",
    bcp47: "de",
    ogLocale: "de_DE",
  },
  ms: {
    code: "ms",
    nativeName: "Bahasa Melayu",
    englishName: "Malay",
    bcp47: "ms",
    ogLocale: "ms_MY",
  },
  bn: {
    code: "bn",
    nativeName: "বাংলা",
    englishName: "Bangla",
    bcp47: "bn",
    ogLocale: "bn_BD",
  },
};

export function isValidLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function resolveLocale(value: string | undefined | null): Locale {
  return value && isValidLocale(value) ? value : DEFAULT_LOCALE;
}

/** Addresses that exist once, without a language: never prefixed. */
const UNPREFIXED = [
  /^\/(api|_next|images)\//,
  /^\/admin(\/|$)/,
  /^\/access\/verify$/,
  /^\/(opengraph-image|feed\.xml|llms\.txt|llms-full\.txt|index\.md|sitemap\.xml|BingSiteAuth\.xml|robots\.txt|favicon\.ico|icon\.svg|apple-icon\.png)$/,
];

/**
 * Splits a pathname into `{ locale, pathname }` if it begins with a valid
 * locale segment (`en`, `de`, `ms`, `bn`), otherwise `{ locale: null, pathname }`.
 */
export function stripLocalePrefix(pathname: string): { locale: Locale | null; pathname: string } {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalized.split("/");
  const candidate = segments[1];
  if (candidate && isValidLocale(candidate)) {
    const rest = `/${segments.slice(2).join("/")}`;
    return {
      locale: candidate,
      pathname: rest === "/" ? "/" : rest.replace(/\/+$/, "") || "/",
    };
  }
  return { locale: null, pathname: normalized };
}

/**
 * The address of `path` in `locale`: `/work?x#y` becomes `/de/work?x#y`, and
 * a path that already has a language gets this one instead. External links,
 * in-page anchors and addresses that have no language are returned unchanged.
 */
export function localePath(locale: Locale, path = "/"): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [, pathname, rest] = /^([^?#]*)(.*)$/.exec(path)!;
  if (UNPREFIXED.some((re) => re.test(pathname))) return path;
  const bare = stripLocalePrefix(pathname).pathname;
  return `/${locale}${bare === "/" ? "" : bare}${rest}`;
}
