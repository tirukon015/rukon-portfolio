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

/** A path without its language prefix, as `stripLocalePrefix` returns it. */
export function isPageTranslated(locale: Locale, path: string): boolean {
  if (locale === "en") return true;
  if (stalePages(locale).includes(path)) return false;
  const c = localeContent(locale);
  if (!c.ui || !c.site) return false;
  const post = (slug: string) => Boolean(c.posts?.[slug]);
  const project = (slug: string) => Boolean(c.projects?.[slug]);

  if (path === "/") return Boolean(c.about && c.capabilities && c.stack && c.experience) && LAUNCH_PROJECTS.every(project);
  if (path === "/cv") return Boolean(c.cv);
  // Repository names and descriptions are shown as written on GitHub; the
  // page itself (headings, labels, filters) is the translated part.
  if (path === "/github") return Boolean(c.ui.githubPage && c.ui.github);
  if (path === "/work") return Boolean(c.projectCategories && c.experiments) && publicProjects.every((p) => project(p.slug));
  const work = /^\/work\/([^/]+)(\/case-study)?$/.exec(path);
  if (work) return project(work[1]);
  // A listing is translated when everything it lists is: a page of English
  // titles under a German address is not a German page.
  if (path === "/blog") return Boolean(c.blogCategories) && getBlogPage(1)!.posts.every((p) => post(p.slug));
  const page = /^\/blog\/page\/(\d+)$/.exec(path);
  if (page) return Boolean(c.blogCategories) && (getBlogPage(Number(page[1]))?.posts.every((p) => post(p.slug)) ?? false);
  const category = /^\/blog\/category\/([^/]+)$/.exec(path);
  if (category) {
    const meta = categoryMeta.find((m) => m.slug === category[1]);
    return Boolean(c.blogCategories && meta) && getPostsByCategory(meta!.name).every((p) => post(p.slug));
  }
  const article = /^\/blog\/([^/]+)$/.exec(path);
  if (article) return sortedPosts().some((p) => p.slug === article[1]) && post(article[1]);
  return false;
}
