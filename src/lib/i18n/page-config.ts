import "server-only";
import { revalidateTag, unstable_cache } from "next/cache";
import { SAFE_CONFIG, type I18nConfig } from "./config";
import { readI18nConfig } from "./config-store";
import { LOCALE_META, SUPPORTED_LOCALES, localePath, type Locale } from "./locales";
import { isPageTranslated, translationStatus } from "./translation-status";

const TAG = "i18n-config";

/**
 * The settings, for pages. Pages are prerendered, so they read through the
 * data cache: every page that does carries the tag, and saving a change
 * (`refreshPages`) regenerates them on their next request, without a deploy.
 */
const cachedConfig = unstable_cache(readI18nConfig, ["i18n-config"], { tags: [TAG], revalidate: 3600 });

/** Languages visitors can use now: switched on by the owner, and translated. */
export async function publishedLocales(): Promise<Locale[]> {
  let config: I18nConfig;
  try {
    config = await cachedConfig();
  } catch (error) {
    console.error("[i18n] settings could not be read:", error instanceof Error ? error.name : "error");
    config = SAFE_CONFIG;
  }
  return SUPPORTED_LOCALES.filter((l) => l === "en" || (config.enabled.includes(l) && translationStatus(l).ready));
}

export function refreshPages(): void {
  revalidateTag(TAG, { expire: 0 });
}

/** The published languages in which this page really is translated. English is always one. */
export async function localesOfPage(path: string): Promise<Locale[]> {
  return (await publishedLocales()).filter((l) => isPageTranslated(l, path));
}

/**
 * What search engines are told about a page's address.
 *
 * A translated page names itself as canonical and lists its other languages.
 * A page with no translation shows the English text under a localized menu:
 * it points at the English original, is not indexed, and is nobody's
 * alternate. `path` has no language prefix.
 */
export async function pageAddress(locale: Locale, path: string) {
  const locales = await localesOfPage(path);
  const translated = isPageTranslated(locale, path);
  const url = localePath(translated ? locale : "en", path);
  return {
    url,
    translated,
    alternates: {
      canonical: url,
      ...(translated && locales.length > 1
        ? {
            languages: {
              ...Object.fromEntries(locales.map((l) => [LOCALE_META[l].bcp47, localePath(l, path)])),
              "x-default": localePath("en", path),
            },
          }
        : {}),
    },
    ...(translated ? {} : { robots: { index: false, follow: true } }),
    ogAlternates: translated ? locales.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale) : [],
  };
}
