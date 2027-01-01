/**
 * Languages: addresses, the choice of language, settings defaults, overlays,
 * fallbacks and what counts as translated. Needs no database and no server.
 *
 *   npm run test:i18n
 *
 * No translation is needed either: a stand-in (English with a mark) plays
 * the part of one, so nothing here contains invented German, Malay or Bangla.
 */
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual as same } from "node:util";
import { headingId, publishedPosts } from "../src/content/posts";
import { localeContent, setLocaleContentForTests, withoutStale } from "../src/content/locales";
import { STALE_PAGES } from "../src/content/locales/stale";
import { enUi } from "../src/content/locales/en/ui";
import { allProjects, publicProjects } from "../src/content/projects";
import { DEFAULT_CONFIG, SAFE_CONFIG, allCountries, activeFallback, chooseLocale, countryName, type I18nConfig } from "../src/lib/i18n/config";
import { getContent } from "../src/lib/i18n/content";
import { getUiDictionary } from "../src/lib/i18n/dictionaries";
import { SUPPORTED_LOCALES, isValidLocale, localePath, stripLocalePrefix } from "../src/lib/i18n/locales";
import { applyOverlay, untranslatedPaths, type OverlayProblem } from "../src/lib/i18n/overlay";
import { fill, formatDate, formatNumber, plural, shortMonth, shortWeekday } from "../src/lib/i18n/text";
import { LAUNCH_PROJECTS, isPageTranslated, translationStatus } from "../src/lib/i18n/translation-status";
import { MARK, pseudoLocale } from "./lib-pseudo-locale";

let passed = 0;
let failed = 0;
function assert(condition: boolean, name: string, detail?: string) {
  if (condition) {
    passed++;
    console.log(`  [PASS] ${name}`);
  } else {
    failed++;
    console.log(`  [FAIL] ${name} ${detail ? "- " + detail : ""}`);
  }
}
const equal = (got: unknown, want: unknown, name: string) => assert(same(got, want), name, `got ${JSON.stringify(got)?.slice(0, 400)}, wanted ${JSON.stringify(want)?.slice(0, 400)}`);

console.log("\n1. Addresses...");
equal([...SUPPORTED_LOCALES], ["en", "de", "ms", "bn"], "Four languages are supported, English first");
for (const [locale, from, to] of [
  ["en", "/", "/en"],
  ["de", "/work", "/de/work"],
  ["de", "/en/work", "/de/work"],
  ["bn", "/de", "/bn"],
  ["ms", "/blog?tag=a#b", "/ms/blog?tag=a#b"],
  ["en", "/#contact", "/en#contact"],
  ["de", "/access", "/de/access"],
  ["de", "/blog/some-article/opengraph-image", "/de/blog/some-article/opengraph-image"],
] as const) equal(localePath(locale, from), to, `${from} in ${locale} is ${to}`);
for (const p of ["/api/contact", "/admin/access-requests", "/access/verify", "/feed.xml", "/llms.txt", "/opengraph-image", "/images/a.png", "https://example.com/work", "//evil.example", "#about", "mailto:a@example.com"]) {
  equal(localePath("de", p), p, `${p} gets no language`);
}
equal(stripLocalePrefix("/de/work/rpoms"), { locale: "de", pathname: "/work/rpoms" }, "The language is split from the path");
equal(stripLocalePrefix("/bn"), { locale: "bn", pathname: "/" }, "A language's homepage is /");
equal(stripLocalePrefix("/design"), { locale: null, pathname: "/design" }, "A word that starts like a language is not one");
assert(!isValidLocale("EN") && !isValidLocale("fr") && !isValidLocale(""), "Only the exact codes are valid");

console.log("\n2. Choosing a language...");
const allOn: I18nConfig = { ...DEFAULT_CONFIG, enabled: SUPPORTED_LOCALES };
equal(chooseLocale({ ...DEFAULT_CONFIG, enabled: ["en"] }, { country: "DE" }), "en", "With German disabled, Germany gets English");
equal(chooseLocale(DEFAULT_CONFIG, { country: "DE" }), "de", "As shipped, Germany gets German");
equal(chooseLocale(DEFAULT_CONFIG, { country: "MY" }), "en", "As shipped, Malaysia gets English");
equal(chooseLocale(DEFAULT_CONFIG, { country: "BD" }), "en", "As shipped, Bangladesh gets English");
equal(chooseLocale(allOn, { country: "DE" }), "de", "With German enabled, Germany gets German");
for (const country of ["BD", "MY", "US", "AT", "SG", "", null, undefined, "??", "de-DE"]) {
  equal(chooseLocale(allOn, { country }), "en", `Default rules, every language enabled: country ${JSON.stringify(country)} gets English`);
}
equal(chooseLocale(allOn, { country: " de " }), "de", "The country code is read in any case");
equal(chooseLocale(allOn, { preference: "en", country: "DE" }), "en", "The visitor's choice beats the country");
equal(chooseLocale(allOn, { preference: "bn", country: "DE" }), "bn", "A chosen language applies in any country");
equal(chooseLocale(allOn, { preference: "fr", country: "DE" }), "de", "An unknown preference is ignored");
equal(chooseLocale({ ...allOn, enabled: ["en", "ms"] }, { preference: "de", country: "DE" }), "en", "A disabled language is never chosen, by preference or country");
equal(chooseLocale({ ...allOn, countryDetection: false }, { country: "DE" }), "en", "With country rules off, the country is ignored");
equal(chooseLocale({ ...allOn, fallback: "ms" }, { country: "US" }), "ms", "The fallback can be another enabled language");
equal(activeFallback({ ...allOn, enabled: ["en"], fallback: "ms" }), "en", "A disabled fallback means English");
const malaysia = { ...allOn, countries: [{ code: "MY", locale: "ms", automatic: true }] } as const;
equal(chooseLocale(malaysia, { country: "MY" }), "ms", "Another country can be given a language");
equal(chooseLocale(SAFE_CONFIG, { preference: "de", country: "DE" }), "en", "When settings cannot be read, everyone gets English");

console.log("\n3. Defaults and countries...");
const sql = fs.readFileSync(path.join(process.cwd(), "db/migrations/002_i18n_settings.sql"), "utf8");
const seeded = [...sql.matchAll(/\('([A-Z]{2})', '([a-z]{2})', (true|false)\)/g)].map((m) => ({ code: m[1], locale: m[2], automatic: m[3] === "true" }));
equal(seeded, DEFAULT_CONFIG.countries, "The migration seeds the same country rules as the code's defaults");
const sql003 = fs.readFileSync(path.join(process.cwd(), "db/migrations/003_enable_translations.sql"), "utf8");
const enabledByMigrations = [
  ...[...sql.matchAll(/\('([a-z]{2})', (true|false)\)/g)].filter((m) => m[2] === "true").map((m) => m[1]),
  ...[...(sql003.match(/WHERE locale IN \(([^)]*)\)/)?.[1] ?? "").matchAll(/'([a-z]{2})'/g)].map((m) => m[1]),
];
equal(enabledByMigrations, DEFAULT_CONFIG.enabled, "The migrations enable the same languages as the code's defaults");
assert(/VALUES \(1, true, 'en'\)/.test(sql) && DEFAULT_CONFIG.fallback === "en" && DEFAULT_CONFIG.countryDetection, "Fallback and country detection agree too");
equal(DEFAULT_CONFIG.countries.filter((c) => c.automatic), [{ code: "DE", locale: "de", automatic: true }], "Germany is the only automatic rule by default");
assert(countryName("DE") === "Germany" && countryName("BD") === "Bangladesh" && countryName("MY") === "Malaysia", "Country codes have names");
for (const bad of ["UK", "ZZ", "EU", "de", "D", "DEU", "", "SU", "XX"]) assert(countryName(bad) === null, `"${bad}" is not a country code`);
const countries = allCountries();
assert(countries.length >= 240 && new Set(countries.map((c) => c.code)).size === countries.length, "The country list is complete and has no duplicates", String(countries.length));

console.log("\n4. Laying a translation over English...");
const base = { title: "Hello", slug: "hello", list: ["a", "b"], nested: { state: "available", text: "T" }, n: 3 };
const problems: OverlayProblem[] = [];
const out = applyOverlay(base, { title: "X", slug: "changed", list: ["x"], nested: { state: "done", text: "Y" }, extra: "?" }, (p) => problems.push(p));
equal(out, { title: "X", slug: "hello", list: ["a", "b"], nested: { state: "available", text: "Y" }, n: 3 }, "Text is replaced; identifiers, states and mismatched lists keep the English value");
equal(problems.map((p) => p.path).sort(), ["extra", "list", "nested.state", "slug"], "Everything that did not fit is reported");
equal(base.title, "Hello", "The English object is not changed");
equal(applyOverlay("a", "  "), "a", "Empty text never replaces English");
equal(untranslatedPaths(base, { title: "X" }), ["list[0]", "list[1]", "nested.text"], "Untranslated text is listed by path");

console.log("\n5. Text helpers...");
equal(fill("{a} of {b} {c}", { a: 1, b: "two" }), "1 of two {c}", "Placeholders are filled; an unknown one is left visible");
equal([plural("en", 1, enUi.featuredWork.articles), plural("en", 2, enUi.featuredWork.articles)].map((s) => /article\b/.test(s)), [true, false], "English plural forms");
equal(formatDate("2026-12-14", "en"), "14 Dec 2026", "English dates are unchanged");
equal(formatDate("2026-12-14T23:30:00Z", "en", "long"), "14 December 2026", "A late UTC time does not move the date");
equal([formatNumber(1234, "en"), shortMonth(0, "en"), shortWeekday(1, "en")], ["1,234", "Jan", "Mon"], "Numbers, months and weekdays");
assert(SUPPORTED_LOCALES.every((l) => formatDate("2026-12-14", l).length > 5), "Every language can format a date");

console.log("\n6. English is unchanged...");
equal(getUiDictionary("en"), enUi, "English uses the English dictionary");
const oldId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const changed = publishedPosts().flatMap((p) => p.sections.map((s) => s.heading ?? "")).filter((h) => h && headingId(h) !== oldId(h));
equal(changed, [], "Every article heading keeps the anchor it had before");
assert(headingId("পরীক্ষা শিরোনাম") !== "", "A heading in a non-Latin script gets an anchor");
assert(getContent("en").projects().length === publicProjects.length && getContent("en").posts().length === publishedPosts().length, "English lists every project and article");

console.log("\n7. Languages without a translation...");
for (const locale of ["de", "ms", "bn"] as const) {
  setLocaleContentForTests({ [locale]: {} });
  const status = translationStatus(locale);
  assert(!status.ready && status.missing.includes("ui") && status.missing.includes("project:rpoms"), `An untranslated ${locale} is not ready, and says what is missing`);
  assert(!["/", "/work", "/blog", "/cv", "/work/rpoms"].some((p) => isPageTranslated(locale, p)), `No ${locale} page counts as translated`);
  equal(getContent(locale).site.seoTitle, getContent("en").site.seoTitle, `${locale} falls back to English content`);
}

console.log("\n8. A complete translation (stand-in)...");
const pseudo = pseudoLocale();
setLocaleContentForTests({ de: pseudo });
assert(localeContent("de") === pseudo, "The stand-in is in place");
equal(translationStatus("de").missing, [], "A complete language is ready");
const paths = ["/", "/cv", "/work", "/work/rpoms", "/work/rpoms/case-study", "/blog", "/blog/page/2", "/blog/category/ai-and-automation", `/blog/${publishedPosts()[0].slug}`];
equal(paths.filter((p) => !isPageTranslated("de", p)), [], "Each of its pages counts as translated");
equal(["/access", "/nope", "/blog/nope", "/work/nope"].filter((p) => isPageTranslated("de", p)), [], "A page that does not exist never does");
const de = getContent("de");
const en = getContent("en");
assert(de.site.seoTitle.startsWith(MARK) && de.site.name === en.site.name && de.site.email === en.site.email, "Text is translated; the name and address are not");
assert(de.projects().every((p, i) => p.slug === en.projects()[i].slug && p.tagline.startsWith(MARK)), "Projects keep their slugs and order");
assert(de.posts().every((p, i) => p.slug === en.posts()[i].slug && p.date === en.posts()[i].date && p.title.startsWith(MARK)), "Articles keep their slugs, dates and order");
assert(de.postCategoryLabel("AI & Automation").startsWith(MARK) && de.postsByCategory("AI & Automation").length === en.postsByCategory("AI & Automation").length, "Categories are labelled in the language and still match by key");
const shape = (v: unknown): unknown => (v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v);
equal(shape(pseudo.ui), shape(enUi), "The interface dictionary has every English key");
const overlayProblems: OverlayProblem[] = [];
publicProjects.forEach((p) => applyOverlay(p, pseudo.projects[p.slug], (x) => overlayProblems.push(x)));
equal(overlayProblems, [], "A translation with the English shape has no problems");

console.log("\n9. Confidential records...");
const secret = allProjects.find((p) => p.confidential && !p.hidden)!;
const authorized = de.project(secret.slug, true)!;
equal(authorized, secret, "An authorized visitor sees the original record, in English");
assert(de.projects(true).filter((p) => p.confidential).every((p) => !p.tagline.startsWith(MARK)), "No translation is laid over an original confidential record");

console.log("\n10. A partial translation...");
setLocaleContentForTests({ de: { ...pseudo, posts: {}, projects: Object.fromEntries(LAUNCH_PROJECTS.map((s) => [s, pseudo.projects[s]])) } });
assert(translationStatus("de").ready, "The launch set is enough to release a language");
assert(isPageTranslated("de", "/") && isPageTranslated("de", "/work/rpoms"), "Its translated pages count");
equal(["/work", "/blog", `/blog/${publishedPosts()[0].slug}`].filter((p) => isPageTranslated("de", p)), [], "Lists with English entries, and untranslated articles, do not");
assert(!getContent("de").posts()[0].title.startsWith(MARK), "An untranslated article shows its English text");
// December 2026: one out-of-date project took whole languages out of Google.
const firstPost = publishedPosts()[0].slug;
setLocaleContentForTests({ de: withoutStale(pseudo, [`projects.${LAUNCH_PROJECTS[4]}`, `posts.${firstPost}`, "about.paragraphs.0"]) }, { de: pseudo });
equal(["/", "/work", "/blog"].filter((p) => !isPageTranslated("de", p)), [], "One out-of-date project and article leave the homepage and the lists in the language");
equal([`/work/${LAUNCH_PROJECTS[4]}`, `/blog/${firstPost}`].filter((p) => isPageTranslated("de", p)), [], "Those two pages themselves do fall back to English");
equal(STALE_PAGES.map((s) => s.path).filter((p) => ["/", "/work", "/blog", "/cv"].includes(p)), [], "No main page is parked in stale.ts: list the changed parts instead");
setLocaleContentForTests({ de: { ...pseudo, cv: undefined } });
equal(translationStatus("de").missing, ["cv"], "One missing part is enough to hold a language back");
setLocaleContentForTests(undefined);
for (const locale of ["de", "ms", "bn"] as const) {
  // The real files: a page listed in stale.ts falls back to English on its own.
  assert(translationStatus(locale).ready, `A stale page does not take ${locale} offline`);
}

console.log("\n11. Boundaries...");
const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
for (const rel of ["src/app/route.ts", "src/proxy.ts", "src/lib/i18n/front-door.ts", "src/lib/i18n/config.ts", "src/lib/i18n/config-store.ts"]) {
  assert(!/translation-status|page-config|content\/(locales|posts|projects)/.test(read(rel)), `${rel} does not pull the site's content into every request`);
}
assert(/process\.env\.VERCEL \?/.test(read("src/lib/i18n/front-door.ts")), "The country header is believed only on Vercel");
assert(/pathname === "\/"\) return frontDoor/.test(read("src/proxy.ts")) && /^\s*"\/",$/m.test(read("src/proxy.ts")), "The proxy answers the front door, near the visitor");
const walk = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const sources = walk(path.join(process.cwd(), "src")).filter((f) => /\.tsx?$/.test(f));
equal(sources.filter((f) => /lib-pseudo-locale|setLocaleContentForTests\(/.test(fs.readFileSync(f, "utf8")) && !f.endsWith(path.join("locales", "index.ts"))), [], "No site code uses the test stand-in");
equal(
  sources.filter((f) => /from "next\/link"/.test(fs.readFileSync(f, "utf8"))).map((f) => path.relative(process.cwd(), f)).filter((f) => !f.includes(`components${path.sep}admin`)),
  [path.join("src", "components", "ui", "link.tsx")],
  "Every public link goes through the component that adds the language"
);

console.log("\n==================================================");
console.log(`SUMMARY: ${passed} PASSED, ${failed} FAILED`);
console.log("==================================================");
if (failed > 0) process.exit(1);
