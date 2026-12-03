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
 * The newest post date, used as the last-modified stamp for the pages whose
 * content is derived from the post list. Beats a build timestamp, which would
 * change on every deploy and tell a crawler nothing.
 */
function latestPostDate(): string {
  return sortedPosts()[0]?.date ?? new Date().toISOString().slice(0, 10);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = latestPostDate();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: latest, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/work`, lastModified: latest, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: latest, changeFrequency: "weekly", priority: 0.7 },
    // The access page is indexable. The document behind it is not, and the
    // route that serves it sets its own noindex header.
    { url: `${BASE_URL}/cv`, lastModified: latest, changeFrequency: "yearly", priority: 0.4 },
    // Plain-text views of the site for language models (see lib/site-markdown.ts).
    { url: `${BASE_URL}/llms-full.txt`, lastModified: latest, changeFrequency: "weekly", priority: 0.3 },
    { url: `${BASE_URL}/index.md`, lastModified: latest, changeFrequency: "weekly", priority: 0.3 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE_URL}/work/${p.slug}`,
    lastModified: latest,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = projects
    .filter((p) => p.sections && p.sections.length > 0)
    .map((p) => ({
      url: `${BASE_URL}/work/${p.slug}/case-study`,
      lastModified: latest,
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
