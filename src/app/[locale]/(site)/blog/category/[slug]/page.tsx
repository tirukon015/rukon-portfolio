import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { PostList } from "@/components/blog/post-list";
import { RichText } from "@/components/ui/rich-text";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { publishedAt, usedCategories } from "@/content/posts";
import { categoryMeta } from "@/content/categories";
import { site } from "@/content/site";
import { LOCALE_META } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/text";
import { isPageTranslated } from "@/lib/i18n/translation-status";
import { breadcrumbSchema, graph, pageUrl, PERSON_ID } from "@/lib/seo";
import { Link } from "@/components/ui/link";


/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route re-renders hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

/**
 * Only categories that actually have posts get a page.
 *
 * That is what lets the taxonomy grow ahead of the content: a category can be
 * declared before anything is written for it without producing an empty,
 * thin page for a crawler to find.
 */
export function generateStaticParams() {
  const used = new Set(usedCategories());
  return categoryMeta.filter((c) => used.has(c.name)).map((c) => ({ slug: c.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t, content } = await getI18n();
  const category = content.blogCategoryBySlug(slug);
  if (!category) return {};
  return pageMetadata({
    locale,
    path: `/blog/category/${category.slug}`,
    title: fill(t.seo.writingTitle, { topic: category.title }),
    description: category.description,
  });
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const { locale, t: ui, content } = await getI18n();
  const t = ui.blog;
  const category = content.blogCategoryBySlug(slug);
  if (!category) notFound();

  const categoryPosts = content.postsByCategory(category.name);
  if (categoryPosts.length === 0) notFound();

  const anchor = category.anchorProject ? content.project(category.anchorProject) : undefined;

  const path = `/blog/category/${category.slug}`;
  const crumbs = [
    { name: t.homeCrumb, href: "/" },
    { name: t.blogCrumb, href: "/blog" },
    { name: category.title, href: `/blog/category/${category.slug}` },
  ];

  const schema = graph(
    {
      "@type": "CollectionPage",
      "@id": pageUrl(locale, `/blog/category/${category.slug}`),
      url: pageUrl(locale, `/blog/category/${category.slug}`),
      name: `${category.title} | ${site.name}`,
      description: category.description,
      inLanguage: LOCALE_META[isPageTranslated(locale, path) ? locale : "en"].bcp47,
      about: { "@id": PERSON_ID },
      hasPart: categoryPosts.map((p) => ({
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
    <div className="pt-6 pb-16 sm:pb-20 lg:pb-24">
      <JsonLd data={schema} />
      <TranslationNotice path={path} />
      <Container>
        <Breadcrumbs items={crumbs} />

        <Reveal className="mt-8 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.topicEyebrow}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
            {category.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">{category.description}</p>
          {anchor ? (
            <p className="mt-4 text-sm text-text-muted">
              <RichText
                text={t.mostFrom}
                slots={{
                  project: (
                    <Link
                      href={`/work/${anchor.slug}`}
                      className="text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                    >
                      {anchor.name}
                    </Link>
                  ),
                }}
              />
            </p>
          ) : null}
        </Reveal>

        <div className="mt-12">
          <PostList posts={categoryPosts} />
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-accent-strong"
          >
            {t.allWriting} <ArrowRight size={14} />
          </Link>
        </div>
      </Container>
    </div>
  );
}
