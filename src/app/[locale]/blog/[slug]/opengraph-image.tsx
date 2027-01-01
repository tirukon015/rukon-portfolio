import { publishedPosts } from "@/content/posts";
import { site } from "@/content/site";
import { getContent } from "@/lib/i18n/content";
import { resolveLocale } from "@/lib/i18n/locales";
import { shareCard, SHARE_CARD_SIZE } from "@/lib/share-card";

/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route re-renders hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

/**
 * Per-article share card, at /<language>/blog/<slug>/opengraph-image.
 *
 * This file must stay outside the `(site)` route group. Next.js appends a hash
 * to the URL of an image route whose path contains a group
 * (`opengraph-image-fx5gi7`), and the article's metadata and JSON-LD name the
 * URL without one. Inside the group every article's share image was a 404.
 *
 * The drawing itself is `lib/share-card.tsx`, shared with the project cards.
 */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const content = getContent(resolveLocale(locale));
  const post = content.post(slug);
  const title = post?.title ?? site.name;
  const category = post ? content.postCategoryLabel(post.category) : "Writing";
  return shareCard({ eyebrow: category, title, corner: post?.date });
}
