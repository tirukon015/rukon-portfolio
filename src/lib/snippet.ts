/**
 * How wide a meta description is in a search result.
 *
 * Google and the SEO checkers cut a description by pixels (about 1,000 at
 * Arial 14 px), not by characters: 155 characters of capitals and wide letters
 * run past it while 165 narrow ones fit. Widths are Arial's own, in thousandths
 * of the font size. Checked against a browser's measurement of all 940 pages.
 * No imports, so scripts/check-site.mjs can use it too.
 */
export const SNIPPET_MAX_PX = 985;

const FONT_PX = 14;
const GROUPS: [number, string][] = [
  [191, "'"],
  [222, "ijl‘’"],
  [260, "|"],
  [278, " !,./:;I[\\]ft·"],
  [333, "()-r`“”"],
  [355, '"'],
  [389, "*"],
  [500, "Jcksvxyz"],
  [584, "+<=>~"],
  [611, "FTZß"],
  [667, "&ABEKPSVXYÄ"],
  [722, "CDHNRUwÜ"],
  [778, "GOQÖ"],
  [833, "Mm"],
  [889, "%"],
  [944, "W"],
  [1000, "…—"],
  [1015, "@"],
];
/**
 * Bengali, measured in Chrome on Windows and rounded up to 50. Signs above or
 * below a letter take no room. Joined letters are narrower than their parts, so
 * this errs on the wide side.
 */
const BENGALI: [number, string][] = [
  [0, "\u09c2\u09cd\u09c1\u09bc\u0981\u09c3"],
  [250, "\u09bf\u09c0"],
  [300, "\u09be"],
  [450, "\u09c7\u09c8"],
  [500, "\u0982\u0983"],
  [600, "\u09a7\u0987"],
  [650, "\u09b0\u09a3\u09af\u099f\u09ac\u099a\u09b7\u09b9\u09a6\u09ce\u09a0"],
  [700, "\u09a8\u09cb\u09a5\u099b\u0996\u09cc\u0998"],
  [750, "\u09ae\u09b8\u09b6\u0993\u098f\u0997\u09b2"],
  [800, "\u09a1\u09a4\u09ad\u0989\u0999"],
  [850, "\u09aa\u099d"],
  [900, "\u0995"],
  [950, "\u09ab"],
  [1000, "\u099c\u0985\u0990"],
  [1100, "\u099e"],
  [1250, "\u0986"],
];
const WIDTHS = new Map([...GROUPS, ...BENGALI].flatMap(([w, chars]) => [...chars].map((c) => [c, w] as const)));
/** Digits and most lower-case letters. */
const DEFAULT_WIDTH = 556;
/** Bengali letters not listed above. */
const BENGALI_LETTER = 750;

export function snippetWidth(text: string): number {
  let sum = 0;
  for (const c of text) {
    sum += WIDTHS.get(c) ?? (c >= "\u0980" && c <= "\u09ff" ? BENGALI_LETTER : DEFAULT_WIDTH);
  }
  return Math.round((sum * FONT_PX) / 1000);
}

/** The longest start of `text` that fits both limits, in characters. */
export function snippetLength(text: string, maxChars: number): number {
  let end = Math.min(text.length, maxChars);
  while (end > 0 && snippetWidth(text.slice(0, end)) > SNIPPET_MAX_PX) end -= 1;
  return end;
}
