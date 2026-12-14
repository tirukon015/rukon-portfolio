import type { UiDictionary } from "@/content/locales/en/ui";
import type { Locale } from "./locales";

/**
 * What to tell a visitor when an API refuses. The routes answer in English,
 * which an English page shows as it is; any other page shows its own words
 * for the kind of refusal, or undefined to let the form use its general one.
 */
export function apiMessage(
  { locale, errors }: { locale: Locale; errors: UiDictionary["errors"] },
  status: number,
  english: unknown
): string | undefined {
  if (locale === "en") return typeof english === "string" && english ? english : undefined;
  if (status === 429) return errors.tooMany;
  if (status === 502 || status === 503) return errors.unavailable;
  return undefined;
}
