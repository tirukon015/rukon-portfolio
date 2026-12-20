import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { blogPageCount, blogPageHref, publishedPosts, sortedPosts, usedCategories } from "@/content/posts";
import { categoryMeta } from "@/content/categories";
import { LOCALE_META } from "@/lib/i18n/locales";
import { localesOfPage } from "@/lib/i18n/page-config";
import { pageUrl } from "@/lib/seo";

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

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; lastModified?: string };

/**
 * One entry per page and published language, each listing the others. A page
 * appears under a language only if it is translated into it: the list comes
 * from the same function as the page's own canonical and hreflang tags
 * (`localesOfPage`), so the two cannot disagree.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const latest = latestPostDate();
  const used = new Set(usedCategories());

  const pages: Entry[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    { path: "/work", changeFrequency: "monthly", priority: 0.9 },
    { path: "/blog", lastModified: latest, changeFrequency: "weekly", priority: 0.7 },
    // The access page is indexable. The document behind it is not, and the
    // route that serves it sets its own noindex header.
    { path: "/cv", changeFrequency: "yearly", priority: 0.4 },
    { path: "/github", changeFrequency: "weekly", priority: 0.5 },
    // /llms.txt, /llms-full.txt and /index.md are deliberately not listed.
    // They are alternative views of pages that are, /index.md says so itself
    // with a canonical Link header pointing at /en, and a sitemap is a list of
    // the URLs to index. They stay reachable and linked from the footer.
    ...Array.from({ length: Math.max(0, blogPageCount() - 1) }, (_, i): Entry => ({
      path: blogPageHref(i + 2),
      lastModified: latest,
      changeFrequency: "weekly",
      priority: 0.4,
    })),
    ...projects.map((p): Entry => ({
      path: `/work/${p.slug}`,
      lastModified: p.updated,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...projects
      .filter((p) => p.sections.length > 0)
      .map((p): Entry => ({
        path: `/work/${p.slug}/case-study`,
        lastModified: p.updated,
        changeFrequency: "monthly",
        priority: 0.75,
      })),
    ...categoryMeta
      .filter((c) => used.has(c.name))
      .map((c): Entry => ({
        path: `/blog/category/${c.slug}`,
        lastModified: sortedPosts().find((p) => p.category === c.name)?.date ?? latest,
        changeFrequency: "weekly",
        priority: 0.6,
      })),
    ...publishedPosts().map((p): Entry => ({
      path: `/blog/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly",
      priority: 0.5,
    })),
  ];

  const entries = await Promise.all(
    pages.map(async ({ path, lastModified, ...rest }) => {
      const locales = await localesOfPage(path);
      const languages = {
        ...Object.fromEntries(locales.map((l) => [LOCALE_META[l].bcp47, pageUrl(l, path)])),
        "x-default": pageUrl("en", path),
      };
      return locales.map((locale) => ({
        url: pageUrl(locale, path),
        ...(lastModified ? { lastModified } : {}),
        ...rest,
        ...(locales.length > 1 ? { alternates: { languages } } : {}),
      }));
    })
  );
  return entries.flat();
}
