import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { blogPageCount, blogPageHref, publishedPosts, sortedPosts, usedCategories } from "@/content/posts";
import { categoryMeta } from "@/content/categories";
import { BASE_URL } from "@/lib/seo";


/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route re-renders hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

/**
 * lastmod policy: a date only where one is known.
 *
 *   articles       their own `updated` or publication date
 *   blog listings  the newest article they list (that is what changes them)
 *   categories     the newest article in the category
 *   projects       `Project.updated`, read from git history; omitted if unset
 *   /, /work, /cv  omitted: nothing records when their copy last changed
 *
 * Every page used to carry the newest article's date, so a crawler was told
 * that a case study changed whenever an unrelated article was published.
 * Google ignores lastmod once it finds it unreliable; an absent value is
 * better than a wrong one.
 */
function latestPostDate(): string {
  return sortedPosts()[0]?.date ?? new Date().toISOString().slice(0, 10);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = latestPostDate();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: latest, changeFrequency: "weekly", priority: 0.7 },
    // The access page is indexable. The document behind it is not, and the
    // route that serves it sets its own noindex header.
    { url: `${BASE_URL}/cv`, changeFrequency: "yearly", priority: 0.4 },
    // /llms.txt, /llms-full.txt and /index.md are deliberately not listed.
    // They are alternative views of pages that are, /index.md says so itself
    // with a canonical Link header pointing at /, and a sitemap is a list of
    // the URLs to index. They stay reachable and linked from the footer.
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE_URL}/work/${p.slug}`,
    ...(p.updated ? { lastModified: p.updated } : {}),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = projects
    .filter((p) => p.sections && p.sections.length > 0)
    .map((p) => ({
      url: `${BASE_URL}/work/${p.slug}/case-study`,
      ...(p.updated ? { lastModified: p.updated } : {}),
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  const blogPageRoutes: MetadataRoute.Sitemap = Array.from({ length: Math.max(0, blogPageCount() - 1) }, (_, i) => ({
    url: `${BASE_URL}${blogPageHref(i + 2)}`,
    lastModified: latest,
    changeFrequency: "weekly" as const,
    priority: 0.4,
  }));

  const used = new Set(usedCategories());
  const categoryRoutes: MetadataRoute.Sitemap = categoryMeta
    .filter((c) => used.has(c.name))
    .map((c) => {
      const newest = sortedPosts().find((p) => p.category === c.name)?.date ?? latest;
      return {
        url: `${BASE_URL}/blog/category/${c.slug}`,
        lastModified: newest,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      };
    });

  const postRoutes: MetadataRoute.Sitemap = publishedPosts().map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: p.updated ?? p.date,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogPageRoutes, ...projectRoutes, ...caseStudyRoutes, ...categoryRoutes, ...postRoutes];
}
