/**
 * Checks the translation files in src/content/locales/{de,ms,bn}.
 *
 *   npm run check:translations            every problem, and what is missing
 *   npm run check:translations -- de      one language, with every missing path
 *
 * Fails on what would break or mislead: a changed identifier, a list of
 * another length, empty text, a placeholder or inline link that was lost, a
 * confidential name. Text that is still missing is reported and is not a
 * failure: an unfinished language simply cannot be enabled.
 */
import { about } from "../src/content/about";
import { categoryMeta } from "../src/content/categories";
import { cv } from "../src/content/cv";
import { getExperience } from "../src/content/experience";
import { localeContent } from "../src/content/locales";
import { STALE_TRANSLATIONS } from "../src/content/locales/stale";
import { enUi } from "../src/content/locales/en/ui";
import { publishedPosts } from "../src/content/posts";
import { projectCategories } from "../src/content/project-categories";
import { experiments, publicProjects } from "../src/content/projects";
import { footer, site } from "../src/content/site";
import { capabilities, stack } from "../src/content/skills";
import { SUPPORTED_LOCALES, isValidLocale } from "../src/lib/i18n/locales";
import { applyOverlay, untranslatedPaths } from "../src/lib/i18n/overlay";
import { translationStatus } from "../src/lib/i18n/translation-status";
import { confidentialIn, confidentialTerms } from "./lib-confidential.mjs";

const only = process.argv[2];
if (only && (!isValidLocale(only) || only === "en")) {
  console.log(`check-translations: "${only}" is not a translated language`);
  process.exit(1);
}

const ENGLISH = {
  site, footer, about, capabilities, stack, cv, projectCategories, experiments,
  blogCategories: categoryMeta,
  experience: getExperience(false),
};

/** What must survive translation inside a text: placeholders, link targets, code. */
const tokens = (text: string) =>
  [...text.matchAll(/\{\w+\}|\]\([^)]+\)|`[^`]+`/g)].map((m) => m[0]).sort().join(" ");

function compareTokens(base: unknown, value: unknown, path: string, report: (path: string, problem: string) => void): void {
  if (typeof base === "string" && typeof value === "string") {
    if (tokens(base) !== tokens(value)) report(path, `placeholders, links or code differ: English has "${tokens(base)}", this has "${tokens(value)}"`);
  } else if (base && value && typeof base === "object" && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) compareTokens((base as Record<string, unknown>)[k], v, path ? `${path}.${k}` : k, report);
  }
}

/** The interface dictionary is complete or absent: the same keys as English, each with text. */
function compareUi(base: unknown, value: unknown, path: string, report: (path: string, problem: string) => void): void {
  if (typeof base === "string") {
    if (typeof value !== "string" || !value.trim()) report(path, "has no text");
    return;
  }
  if (!base || typeof base !== "object") return;
  const given = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  for (const [k, v] of Object.entries(base)) compareUi(v, given[k], path ? `${path}.${k}` : k, report);
  for (const k of Object.keys(given)) if (!(k in base)) report(path ? `${path}.${k}` : k, "does not exist in English");
}

const terms = confidentialTerms(process.cwd());
let failures = 0;

for (const locale of SUPPORTED_LOCALES) {
  if (locale === "en" || (only && locale !== only)) continue;
  const content = localeContent(locale);
  const problems: string[] = [];
  const missing: string[] = [];
  const report = (path: string, problem: string) => problems.push(`${path}: ${problem}`);

  const check = (id: string, base: unknown, overlay: unknown) => {
    if (overlay === undefined) return;
    applyOverlay(base, overlay, ({ path, problem }) => report(`${id} ${path}`, problem));
    compareTokens(base, overlay, "", (path, problem) => report(`${id} ${path}`, problem));
    missing.push(...untranslatedPaths(base, overlay).map((path) => `${id} ${path}`));
    for (const term of confidentialIn(JSON.stringify(overlay), terms)) report(id, `contains the confidential term ${term}`);
  };

  if (content.ui) {
    const reportUi = (path: string, problem: string) => report(`ui ${path}`, problem);
    compareUi(enUi, content.ui, "", reportUi);
    compareTokens(enUi, content.ui, "", reportUi);
    for (const term of confidentialIn(JSON.stringify(content.ui), terms)) report("ui", `contains the confidential term ${term}`);
  }
  for (const [part, base] of Object.entries(ENGLISH)) check(part, base, content[part as keyof typeof ENGLISH]);
  for (const [kind, items, translated] of [
    ["project", publicProjects, content.projects],
    ["post", publishedPosts(), content.posts],
  ] as const) {
    for (const [slug, overlay] of Object.entries(translated ?? {})) {
      const base = (items as readonly { slug: string }[]).find((i) => i.slug === slug);
      if (base) check(`${kind}:${slug}`, base, overlay);
      else report(`${kind}:${slug}`, "no public item has this slug");
    }
  }

  const status = translationStatus(locale);
  console.log(`${locale}: ${status.ready ? "ready to be enabled" : `not ready, ${status.missing.length} required parts missing`}; projects ${status.projects.done}/${status.projects.total}, articles ${status.posts.done}/${status.posts.total}`);
  if (status.missing.length) console.log(`  missing parts: ${status.missing.join(", ")}`);
  if (missing.length) {
    console.log(`  ${missing.length} texts are still in English inside translated parts`);
    for (const m of only ? missing : missing.slice(0, 10)) console.log(`    ${m}`);
  }
  for (const p of problems) console.log(`  FAIL: ${p}`);
  failures += problems.length;
}

if (STALE_TRANSLATIONS.length) {
  console.log(`stale, shown in English until translated again: ${STALE_TRANSLATIONS.map((s) => `${s.path} (${s.row})`).join(", ")}`);
}
console.log(failures ? `check-translations: ${failures} failure(s)` : "check-translations: OK");
process.exit(failures ? 1 : 0);
