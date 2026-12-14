import type { Metadata } from "next";
import { BlogIndex } from "@/components/sections/blog-index";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { publishedAt } from "@/content/posts";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { LOCALE_META } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { fill } from "@/lib/i18n/text";
import { getI18n } from "@/lib/i18n/server";
import { isPageTranslated } from "@/lib/i18n/translation-status";
import { breadcrumbSchema, graph, pageUrl, PERSON_ID, WEBSITE_ID } from "@/lib/seo";

/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route re-renders hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: "/blog", title: t.seo.blogTitle, description: t.seo.blogDescription, rss: true });
}

export default async function BlogPage() {
  const { locale, t, content } = await getI18n();
  const description = t.seo.blogDescription;
  const posts = content.blogPage(1)!.posts;
  const crumbs = [
    { name: t.blog.homeCrumb, href: "/" },
    { name: t.blog.blogCrumb, href: "/blog" },
  ];

  const schema = graph(
    {
      "@type": "Blog",
      "@id": pageUrl(locale, "/blog"),
      url: pageUrl(locale, "/blog"),
      name: fill(t.seo.writingTitle, { topic: site.name }),
      description,
      inLanguage: LOCALE_META[isPageTranslated(locale, "/blog") ? locale : "en"].bcp47,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: pageUrl(locale, `/blog/${p.slug}`),
        datePublished: publishedAt(p.date),
        dateModified: publishedAt(p.updated ?? p.date),
        author: { "@id": PERSON_ID },
      })),
    },
    breadcrumbSchema(crumbs, locale)
  );

  return (
    <>
      <JsonLd data={schema} />
      <TranslationNotice path="/blog" />
      <BlogIndex crumbs={crumbs} description={description} />
    </>
  );
}
