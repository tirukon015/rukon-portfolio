import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogIndex } from "@/components/sections/blog-index";
import { JsonLd } from "@/components/seo/json-ld";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { blogPageCount, blogPageHref, getBlogPage } from "@/content/posts";
import { localePath } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/text";
import { breadcrumbSchema, graph } from "@/lib/seo";

/** Pages 2…n of the blog index; page 1 is `/blog`. Re-rendered hourly with the post schedule. */
export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, blogPageCount() - 1) }, (_, i) => ({ page: String(i + 2) }));
}

function parse(raw: string) {
  return /^\d+$/.test(raw) ? Number(raw) : NaN;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = parse((await params).page);
  const data = getBlogPage(n);
  if (!data || n === 1) return {};
  const { locale, t } = await getI18n();
  const values = { page: n, total: data.totalPages };
  return pageMetadata({
    locale,
    path: blogPageHref(n),
    title: fill(t.seo.blogPageTitle, values),
    // The page number leads, so each listing page has its own description;
    // the shared sentence is shortened to leave room for it.
    description: fill(t.seo.blogPageDescription, values),
    rss: true,
  });
}

export default async function BlogPageN({ params }: Props) {
  const n = parse((await params).page);
  const { locale, t } = await getI18n();
  if (n === 1) permanentRedirect(localePath(locale, "/blog"));
  const data = getBlogPage(n);
  if (!data) notFound();
  const crumbs = [
    { name: t.blog.homeCrumb, href: "/" },
    { name: t.blog.blogCrumb, href: "/blog" },
    { name: fill(t.blog.pageCrumb, { page: n }), href: blogPageHref(n) },
  ];
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs, locale))} />
      <TranslationNotice path={blogPageHref(n)} />
      <BlogIndex crumbs={crumbs} description={t.seo.blogDescription} page={n} />
    </>
  );
}
