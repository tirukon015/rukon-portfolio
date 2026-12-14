import { LOCALE_META, type Locale } from "./locales";

/**
 * Small text helpers shared by server and client components. Pure.
 *
 * Interface strings are whole sentences with `{name}` placeholders, never
 * fragments joined in code: word order differs between languages, and a
 * fragment cannot be translated on its own.
 */

/** `fill("Page {n} of {total}", { n: 2, total: 5 })` */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export type PluralForms = { readonly one: string; readonly other: string };

/** Picks the plural form for `count` and fills `{count}` with the formatted number. */
export function plural(locale: Locale, count: number, forms: PluralForms, values: Record<string, string | number> = {}): string {
  const rule = new Intl.PluralRules(LOCALE_META[locale].bcp47).select(count);
  return fill(rule === "one" ? forms.one : forms.other, { count: formatNumber(count, locale), ...values });
}

/**
 * The tag Intl formats with. English keeps the British day-month-year order
 * the site has always shown; the page language itself stays plain `en`.
 */
const intlTag = (locale: Locale) => (locale === "en" ? "en-GB" : LOCALE_META[locale].bcp47);

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlTag(locale)).format(value);
}

/**
 * A calendar date (`YYYY-MM-DD`, or an ISO timestamp) in the page's language.
 * Always read as UTC, so neither the server's nor the visitor's time zone can
 * move it to another day.
 */
export function formatDate(iso: string, locale: Locale, month: "short" | "long" = "short"): string {
  return new Date(iso).toLocaleDateString(intlTag(locale), { day: "numeric", month, year: "numeric", timeZone: "UTC" });
}

/** `0` is January. */
export function shortMonth(index: number, locale: Locale): string {
  return new Date(Date.UTC(2026, index, 1)).toLocaleDateString(locale === "en" ? "en-US" : intlTag(locale), {
    month: "short",
    timeZone: "UTC",
  });
}

/** `0` is Sunday (4 January 2026 was one). */
export function shortWeekday(index: number, locale: Locale): string {
  return new Date(Date.UTC(2026, 0, 4 + index)).toLocaleDateString(intlTag(locale), { weekday: "short", timeZone: "UTC" });
}
