import "server-only";
import type { Metadata } from "next";
import { fitDescription, openGraphFor, twitterFor, type OgInput } from "@/lib/seo";
import type { Locale } from "./locales";
import { pageAddress } from "./page-config";

type Input = {
  locale: Locale;
  /** The page's path without a language: `/work/rpoms`. */
  path: string;
  /** A plain title takes the site name from the layout's template; `absolute` does not. */
  title: string | { absolute: string };
  description: string;
  /** Share title, where it differs from the page title. */
  shareTitle?: string;
  rss?: boolean;
  noindex?: boolean;
} & Pick<OgInput, "type" | "publishedTime" | "modifiedTime" | "section" | "tags" | "image">;

/**
 * Title, description, canonical, language alternates and share tags of one
 * page. Every page builds its metadata here, so none can be missing a piece
 * or disagree with the sitemap about which languages it exists in.
 */
export async function pageMetadata({ locale, path, title, description: text, shareTitle, rss, noindex, ...og }: Input): Promise<Metadata> {
  const description = fitDescription(text);
  const address = await pageAddress(locale, path);
  const share = shareTitle ?? (typeof title === "string" ? title : title.absolute);
  const robots = noindex ? { index: false, follow: true } : address.robots;
  return {
    title,
    description,
    alternates: { ...address.alternates, ...(rss ? { types: { "application/rss+xml": "/feed.xml" } } : {}) },
    openGraph: openGraphFor({
      ...og,
      locale: address.translated ? locale : "en",
      alternateLocales: address.ogAlternates,
      title: share,
      description,
      url: address.url,
    }),
    twitter: twitterFor(share, description, og.image?.url),
    ...(robots ? { robots } : {}),
  };
}
