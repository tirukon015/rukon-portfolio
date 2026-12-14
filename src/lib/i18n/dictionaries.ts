import "server-only";
import { localeContent } from "@/content/locales";
import { enUi, type UiDictionary } from "@/content/locales/en/ui";
import type { Locale } from "./locales";

/** The interface text for a language; English where it has none. */
export function getUiDictionary(locale: Locale): UiDictionary {
  return localeContent(locale).ui ?? enUi;
}
