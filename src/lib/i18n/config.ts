import { DEFAULT_LOCALE, isValidLocale, type Locale } from "./locales";

/**
 * Language settings: their shape, their defaults and the rules that read
 * them. Pure, so the proxy, the pages, the admin screen and the tests share
 * one definition. Storage is in `config-store.ts`.
 *
 * The default, in one line: Germany gets German, everywhere else gets English.
 */
export type CountryRule = {
  /** ISO 3166-1 alpha-2, upper case. */
  code: string;
  locale: Locale;
  /** Whether a first visit from this country is sent to `locale`. */
  automatic: boolean;
};

export type I18nConfig = {
  /** Languages the owner has switched on. English is always one of them. */
  enabled: readonly Locale[];
  /** Where a visitor goes when no preference and no country rule applies. */
  fallback: Locale;
  /** Switches every country rule off at once. */
  countryDetection: boolean;
  countries: readonly CountryRule[];
};

/**
 * Used until the owner changes something, when no database is connected, and
 * by "Restore defaults". The same values are seeded by migration 002;
 * scripts/verify-i18n.ts fails if the two drift apart.
 *
 * Every language is switched on: all three are translated. A language still
 * publishes only while its translation is complete (see the language status in lib/i18n).
 * Migration 003 enables the same languages in the database.
 */
export const DEFAULT_CONFIG: I18nConfig = {
  enabled: ["en", "de", "ms", "bn"],
  fallback: "en",
  countryDetection: true,
  countries: [
    { code: "BD", locale: "en", automatic: false },
    { code: "DE", locale: "de", automatic: true },
    { code: "MY", locale: "en", automatic: false },
  ],
};

/** When the settings cannot be read: English, and no guessing. */
export const SAFE_CONFIG: I18nConfig = { enabled: ["en"], fallback: "en", countryDetection: false, countries: [] };

/** Remembers the visitor's own choice. Holds a language code and nothing else. */
export const LOCALE_COOKIE = "portfolio_locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** The fallback, or English should the fallback itself be switched off. */
export function activeFallback(config: I18nConfig): Locale {
  return config.enabled.includes(config.fallback) ? config.fallback : DEFAULT_LOCALE;
}

/**
 * The language of a first visit: the visitor's own choice, then the country
 * rule, then the fallback. A language that is switched off is never returned,
 * whatever the cookie or the rule says.
 */
export function chooseLocale(
  config: I18nConfig,
  visitor: { preference?: string | null; country?: string | null }
): Locale {
  const { preference } = visitor;
  if (preference && isValidLocale(preference) && config.enabled.includes(preference)) return preference;
  if (config.countryDetection && visitor.country) {
    const code = visitor.country.trim().toUpperCase();
    const rule = config.countries.find((c) => c.code === code);
    if (rule?.automatic && config.enabled.includes(rule.locale)) return rule.locale;
  }
  return activeFallback(config);
}

/* Codes Intl names although they are not countries. */
const NOT_COUNTRIES = new Set(["ZZ", "XX", "XA", "XB", "EU", "EZ", "UN", "QO", "AC", "CP", "CQ", "DG", "EA", "IC", "TA"]);

/** The English name of an ISO 3166-1 alpha-2 code, or null if there is no such country. */
export function countryName(code: string): string | null {
  if (!/^[A-Z]{2}$/.test(code) || NOT_COUNTRIES.has(code)) return null;
  try {
    // Withdrawn codes (DD, SU, UK…) still have a name; their canonical form differs.
    if (Intl.getCanonicalLocales(`und-${code}`)[0] !== `und-${code}`) return null;
    return new Intl.DisplayNames(["en"], { type: "region", fallback: "none" }).of(code) ?? null;
  } catch {
    return null;
  }
}

/** Every country, by name, for the admin form. */
export function allCountries(): { code: string; name: string }[] {
  const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
  return letters
    .flatMap((a) => letters.map((b) => a + b))
    .flatMap((code) => {
      const name = countryName(code);
      return name ? [{ code, name }] : [];
    })
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
}
