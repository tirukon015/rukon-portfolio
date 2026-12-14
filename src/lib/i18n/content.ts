import "server-only";
import { about } from "@/content/about";
import { categoryMeta, type CategoryMeta } from "@/content/categories";
import { cv } from "@/content/cv";
import { getExperience } from "@/content/experience";
import { localeContent } from "@/content/locales";
import * as posts from "@/content/posts";
import type { BlogPost, PostCategory } from "@/content/posts";
import { projectCategories } from "@/content/project-categories";
import {
  allProjects,
  experiments,
  getOtherProjects,
  getProject,
  getProjectsByTier,
  publicProjects,
  type Project,
  type ProjectCategory,
  type ProjectTier,
} from "@/content/projects";
import { footer, site } from "@/content/site";
import { capabilities, stack } from "@/content/skills";
import type { Locale } from "./locales";
import { applyOverlay } from "./overlay";

/**
 * The site's content in one language: English data with that language's
 * translation laid over it, and English wherever there is none.
 *
 * Confidentiality. The projector cleans English text by pattern, so it always
 * runs first, on the English data; a translation is laid over the public
 * result and is itself written from public text. A signed-in visitor's
 * unredacted record is never translated: it is shown as it is, in English.
 */
export type Content = ReturnType<typeof build>;

function build(locale: Locale) {
  const t = localeContent(locale);
  const cache = new Map<string, unknown>();

  /** Overlays are applied once per object and language. */
  function overlaid<T extends object>(key: string, base: T, overlay: unknown): T {
    if (!overlay) return base;
    const hit = cache.get(key) as { base: T; value: T } | undefined;
    if (hit && hit.base === base) return hit.value;
    const value = applyOverlay(base, overlay);
    cache.set(key, { base, value });
    return value;
  }

  const project = (p: Project, isAuthorized: boolean): Project =>
    isAuthorized && p.confidential ? p : overlaid(`project:${p.slug}`, p, t.projects?.[p.slug]);
  const post = (p: BlogPost, isAuthorized: boolean): BlogPost =>
    isAuthorized ? p : overlaid(`post:${p.slug}`, p, t.posts?.[p.slug]);

  const categories: CategoryMeta[] = applyOverlay(categoryMeta, t.blogCategories);
  const workCategories = applyOverlay(projectCategories, t.projectCategories);

  return {
    locale,
    site: applyOverlay(site, t.site),
    footer: applyOverlay(footer, t.footer),
    about: applyOverlay(about, t.about),
    capabilities: applyOverlay(capabilities, t.capabilities),
    stack: applyOverlay(stack, t.stack),
    experience: applyOverlay(getExperience(false), t.experience),
    cv: applyOverlay(cv, t.cv),
    experiments: applyOverlay(experiments, t.experiments),
    projectCategories: workCategories,
    blogCategories: categories,

    /** The displayed label of a category; the stored value stays the English key. */
    projectCategoryLabel: (name: ProjectCategory): string =>
      (locale === "en" ? undefined : workCategories.find((c) => c.name === name)?.label) ?? name,
    postCategoryLabel: (name: PostCategory): string => categories.find((c) => c.name === name)?.title ?? name,
    blogCategory: (name: PostCategory) => categories.find((c) => c.name === name),
    blogCategoryBySlug: (slug: string) => categories.find((c) => c.slug === slug),

    projects: (isAuthorized = false): Project[] =>
      (isAuthorized ? allProjects.filter((p) => !p.hidden) : publicProjects).map((p) => project(p, isAuthorized)),
    project: (slug: string, isAuthorized = false): Project | undefined => {
      const found = getProject(slug, isAuthorized);
      return found && project(found, isAuthorized);
    },
    projectsByTier: (tier: ProjectTier, isAuthorized = false): Project[] =>
      getProjectsByTier(tier, isAuthorized).map((p) => project(p, isAuthorized)),
    otherProjects: (slug: string, isAuthorized = false): Project[] =>
      getOtherProjects(slug, isAuthorized).map((p) => project(p, isAuthorized)),

    post: (slug: string, isAuthorized = false): BlogPost | undefined => {
      const found = posts.getPost(slug, isAuthorized);
      return found && post(found, isAuthorized);
    },
    posts: (isAuthorized = false): BlogPost[] => posts.sortedPosts(isAuthorized).map((p) => post(p, isAuthorized)),
    postsByCategory: (category: PostCategory): BlogPost[] =>
      posts.getPostsByCategory(category).map((p) => post(p, false)),
    postsForProject: (slug: string, isAuthorized = false): BlogPost[] =>
      posts.getPostsForProject(slug, isAuthorized).map((p) => post(p, isAuthorized)),
    relatedPosts: (p: BlogPost, min = 3, isAuthorized = false): BlogPost[] =>
      posts.getRelatedPosts(p, min, isAuthorized).map((r) => post(r, isAuthorized)),
    blogPage: (n: number) => {
      const page = posts.getBlogPage(n);
      return page && { ...page, posts: page.posts.map((p) => post(p, false)) };
    },
  };
}

const built = new Map<Locale, { source: unknown; content: Content }>();

export function getContent(locale: Locale): Content {
  const source = localeContent(locale);
  const hit = built.get(locale);
  // `localeContent` returns the same object every time outside the tests
  // (and a fresh empty one for English, whose content never changes).
  if (hit && (locale === "en" || hit.source === source)) return hit.content;
  const content = build(locale);
  built.set(locale, { source, content });
  return content;
}
