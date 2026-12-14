import "server-only";
import { locale as localeParam } from "next/root-params";
import { getContent } from "./content";
import { getUiDictionary } from "./dictionaries";
import { resolveLocale } from "./locales";

/**
 * The language of the page being rendered, with its interface text and its
 * content. For server components: the language is the `[locale]` segment, so
 * nothing has to be passed down. Trees without that segment (the admin area,
 * the global 404) get English.
 */
export async function getI18n() {
  const locale = resolveLocale(await localeParam());
  return { locale, t: getUiDictionary(locale), content: getContent(locale) };
}
