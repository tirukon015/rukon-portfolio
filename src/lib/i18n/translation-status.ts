import "server-only";
import { localeContent, registeredLocaleContent, stalePages } from "@/content/locales";
import { allPosts, getBlogPage, getPostsByCategory, sortedPosts } from "@/content/posts";
import { categoryMeta } from "@/content/categories";
import { publicProjects } from "@/content/projects";
import type { Locale } from "./locales";

/**
 * What is translated, and whether a language may be switched on.
 *
 * Read from the translation files themselves, so a language cannot be
 * declared ready: it becomes ready when the files exist. Two uses:
 *
 *   isPageTranslated  decides, per page, whether a URL is indexed under its
 *                     own language or is an English fallback (noindex,
 *                     canonical to English, absent from hreflang and sitemap)
 *   translationStatus decides whether the owner may enable the language
 */
const CORE_PARTS = [
  "ui", "site", "footer", "about", "capabilities", "stack", "experience", "cv", "projectCategories", "blogCategories",
  "experiments",
] as const;

/** Projects that must be translated before a language is released (handover, wave 1). */
export const LAUNCH_PROJECTS = [
  "rpoms", "rpoms-print-engine", "rpoms-ai", "researchforge", "e-waste-circularity-platform",
] as const;

export type TranslationStatus = {
  ready: boolean;
  /** Content IDs still missing before the language can be released. */
  missing: string[];
  projects: { done: number; total: number };
  posts: { done: number; total: number };
};

export function translationStatus(locale: Locale): TranslationStatus {
  const projects = { done: publicProjects.length, total: publicProjects.length };
  const posts = { done: allPosts.length, total: allPosts.length };
  if (locale === "en") return { ready: true, missing: [], projects, posts };

  const content = localeContent(locale);
  // Readiness is judged on the translation files themselves: a page whose
  // translation is out of date (stale.ts) falls back to English on its own,
  // without taking the whole language offline.
  const files = registeredLocaleContent(locale);
  const missing = [
    ...CORE_PARTS.filter((part) => !files[part]),
    ...LAUNCH_PROJECTS.filter((slug) => !files.projects?.[slug]).map((slug) => `project:${slug}`),
  ];
  return {
    ready: missing.length === 0,
    missing,
    projects: { ...projects, done: publicProjects.filter((p) => content.projects?.[p.slug]).length },
    posts: { ...posts, done: allPosts.filter((p) => content.posts?.[p.slug]).length },
  };
}

/**
 * A page that lists many things is in its language when most of them are.
 *
 * It used to need every one. On 2026-12-21 a single project awaiting a new
 * translation turned the German, Malay and Bangla homepages into English pages
 * with noindex, and Google dropped /de. One entry shown in English is a small
 * flaw; a whole section missing from search is not.
 */
function mostly<T>(items: readonly T[], done: (item: T) => boolean): boolean {
  return items.filter(done).length * 2 > items.length;
}

/** A path without its language prefix, as `stripLocalePrefix` returns it. */
export function isPageTranslated(locale: Locale, path: string): boolean {
  if (locale === "en") return true;
  if (stalePages(locale).includes(path)) return false;
  const c = localeContent(locale);
  // The translation files with out-of-date parts included, as for readiness.
  const files = registeredLocaleContent(locale);
  if (!c.ui || !c.site) return false;
  const post = (slug: string) => Boolean(c.posts?.[slug]);
  const project = (slug: string) => Boolean(c.projects?.[slug]);

  if (path === "/") return Boolean(c.about && c.capabilities && c.stack && c.experience) && LAUNCH_PROJECTS.every((slug) => files.projects?.[slug]);
  if (path === "/cv") return Boolean(c.cv);
  // Repository names and descriptions are shown as written on GitHub; the
  // page itself (headings, labels, filters) is the translated part.
  if (path === "/github") return Boolean(c.ui.githubPage && c.ui.github);
  if (path === "/work") return Boolean(c.projectCategories && c.experiments) && mostly(publicProjects, (p) => project(p.slug));
  const work = /^\/work\/([^/]+)(\/case-study)?$/.exec(path);
  if (work) return project(work[1]);
  // A page of English titles under a German address is not a German page, but
  // one new article among translated ones leaves the listing German.
  if (path === "/blog") return Boolean(c.blogCategories) && mostly(getBlogPage(1)!.posts, (p) => post(p.slug));
  const page = /^\/blog\/page\/(\d+)$/.exec(path);
  if (page) return Boolean(c.blogCategories) && mostly(getBlogPage(Number(page[1]))?.posts ?? [], (p) => post(p.slug));
  const category = /^\/blog\/category\/([^/]+)$/.exec(path);
  if (category) {
    const meta = categoryMeta.find((m) => m.slug === category[1]);
    return Boolean(c.blogCategories && meta) && mostly(getPostsByCategory(meta!.name), (p) => post(p.slug));
  }
  const article = /^\/blog\/([^/]+)$/.exec(path);
  if (article) return sortedPosts().some((p) => p.slug === article[1]) && post(article[1]);
  return false;
}
