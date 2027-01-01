/**
 * Interface text added after the translated dictionaries were made.
 *
 * A translated `ui` dictionary must have every key of `en/ui.ts`, and Claude
 * Code may not write translations (CLAUDE_LANGUAGE_POLICY.md). Text for new
 * interface parts therefore starts here and is listed in
 * docs/translation/TRANSLATION_HANDOVER.md (row T-0021). A translator moves it
 * into `en/ui.ts` and the three translated dictionaries together. Until then
 * it is used on every page, marked `lang="en"`, and only for screen readers.
 */
export const pendingUi = {
  share: {
    on: "Share on",
    more: "More ways to share",
  },
} as const;
