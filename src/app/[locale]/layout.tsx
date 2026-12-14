import type { Metadata } from "next";
import { Document } from "@/components/layout/document";
import { resolveLocale } from "@/lib/i18n/locales";
import { publishedLocales } from "@/lib/i18n/page-config";
import { getI18n } from "@/lib/i18n/server";
import { defaultMetadata } from "@/lib/seo";

/**
 * The languages built ahead of time: the published ones. Any other valid
 * language is rendered when first asked for, which is what lets the owner
 * switch one on without a deploy.
 */
export async function generateStaticParams() {
  return (await publishedLocales()).map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, content } = await getI18n();
  return defaultMetadata(content.site, locale);
}

/**
 * The root layout of every public page.
 *
 * `[locale]` also matches a first segment that is no language. Nearly all of
 * those are answered before they get here (the rewrite in next.config.ts);
 * the rest, such as `/EN/work`, are refused by the layouts below, inside this
 * English document. notFound() in a root layout would leave Next's bare 404.
 */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  return <Document locale={resolveLocale((await params).locale)}>{children}</Document>;
}
