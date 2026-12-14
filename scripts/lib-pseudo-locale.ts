import { about } from "../src/content/about";
import { categoryMeta } from "../src/content/categories";
import { cv } from "../src/content/cv";
import { getExperience } from "../src/content/experience";
import type { LocaleContent } from "../src/content/locales";
import { enUi } from "../src/content/locales/en/ui";
import { publishedPosts } from "../src/content/posts";
import { projectCategories } from "../src/content/project-categories";
import { experiments, publicProjects } from "../src/content/projects";
import { footer, site } from "../src/content/site";
import { capabilities, stack } from "../src/content/skills";
import { isProtected } from "../src/lib/i18n/overlay";

/** Marks text as having come from the stand-in translation. */
export const MARK = "‹x› ";

/**
 * Every translatable text in `base`, marked. Same shape a translation file has.
 * In the interface dictionary every key holds text, whatever it is called.
 */
function mark(base: unknown, protect = true): unknown {
  if (typeof base === "string") return base.trim() ? MARK + base : undefined;
  if (Array.isArray(base)) return base.map((item) => mark(item, protect));
  if (base && typeof base === "object") {
    return Object.fromEntries(Object.entries(base).filter(([k, v]) => !protect || !isProtected(k, v)).map(([k, v]) => [k, mark(v, protect)]));
  }
  return undefined;
}

/**
 * A stand-in for a finished translation: the English text with a mark in
 * front. It tests the machinery without inventing a word of any language.
 * Tests only; nothing in src/ may import this.
 */
export function pseudoLocale(): Required<LocaleContent> {
  return {
    ui: mark(enUi, false) as Required<LocaleContent>["ui"],
    site: mark(site) as LocaleContent["site"] & object,
    footer: mark(footer) as LocaleContent["footer"] & object,
    about: mark(about) as LocaleContent["about"] & object,
    capabilities: mark(capabilities) as LocaleContent["capabilities"] & object,
    stack: mark(stack) as LocaleContent["stack"] & object,
    experience: mark(getExperience(false)) as LocaleContent["experience"] & object,
    cv: mark(cv) as LocaleContent["cv"] & object,
    projectCategories: mark(projectCategories) as LocaleContent["projectCategories"] & object,
    blogCategories: mark(categoryMeta) as LocaleContent["blogCategories"] & object,
    experiments: mark(experiments) as LocaleContent["experiments"] & object,
    projects: Object.fromEntries(publicProjects.map((p) => [p.slug, mark(p)])) as Required<LocaleContent>["projects"],
    posts: Object.fromEntries(publishedPosts().map((p) => [p.slug, mark(p)])) as Required<LocaleContent>["posts"],
  };
}
