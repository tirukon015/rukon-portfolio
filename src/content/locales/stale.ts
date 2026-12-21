/**
 * Translations that the English has moved past.
 *
 * When English content changes, Claude Code may not rewrite the translation
 * (CLAUDE_LANGUAGE_POLICY.md). A translation of the old English must not be
 * shown as if it were current either: it would say what the English no longer
 * says. Each path listed here is left out when a language is read, so the page
 * shows the English text and, for a whole project or article, is served as an
 * English fallback (noindex, canonical to English) until it is translated again.
 *
 * The translated files themselves are not touched. A translator who updates a
 * listed item removes its line here in the same change, which is recorded in
 * the row named beside it in docs/translation/TRANSLATION_HANDOVER.md.
 *
 * Paths follow `LocaleContent`: `projects.<public slug>`, `posts.<slug>`, or a
 * path into a part such as `experience.0.bullets.3`. They apply to every
 * translated language.
 */
export const STALE_TRANSLATIONS: readonly { path: string; row: string }[] = [
  { path: "projects.itms", row: "T-0004" },
  { path: "experience.0.bullets.3", row: "T-0005" },
  { path: "projects.laptop-qc-tool", row: "T-0006" },
  { path: "projects.e-waste-circularity-platform", row: "T-0009" },
  { path: "posts.hardware-identity-vs-generated-stock-prefixes-refurbishment.sections.2.body.0", row: "T-0011" },
  { path: "site.statement", row: "T-0012" },
  { path: "about.paragraphs.2", row: "T-0016" },
  { path: "experience.0.bullets.0", row: "T-0016" },
  { path: "cv.experience.1.body", row: "T-0016" },
  { path: "projects.rpoms.summary", row: "T-0016" },
  { path: "projects.rpoms.hrOverview.highlights.8", row: "T-0016" },
  { path: "projects.rpoms.highlights.7", row: "T-0016" },
  { path: "projects.rpoms.sections.0.body.2", row: "T-0016" },
  { path: "projects.rpoms.sections.16.body.0", row: "T-0016" },
  { path: "projects.rpoms.sections.16.body.1", row: "T-0016" },
  { path: "projects.rpoms.facts.0.value", row: "T-0016" },
];

/**
 * Pages whose layout or text changed beyond the parts above, served as an
 * English fallback in every translated language until translated again.
 */
export const STALE_PAGES: readonly { path: string; row: string }[] = [
];
