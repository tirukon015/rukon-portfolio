import { notFound } from "next/navigation";
import { publicProjects } from "@/content/projects";
import { getContent } from "@/lib/i18n/content";
import { resolveLocale } from "@/lib/i18n/locales";
import { shareCard, SHARE_CARD_SIZE } from "@/lib/share-card";

export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";

/** Projects with artwork of their own (`shareImage`) use that instead. */
export function generateStaticParams() {
  return publicProjects.filter((p) => !p.shareImage).map((p) => ({ slug: p.slug }));
}

/**
 * Share card of a project without artwork, at
 * /<language>/work/<slug>/opengraph-image, used by its overview and its case
 * study. Public projection only, like all metadata. Outside the `(site)` group
 * for the reason given in the article card next door.
 */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: param, slug } = await params;
  const locale = resolveLocale(param);
  const content = getContent(locale);
  const project = content.project(slug);
  if (!project) notFound();

  // Bengali prose cannot be drawn correctly (see shareCard): the name and the
  // technologies, which are in Latin script, still identify the project.
  const drawable = locale !== "bn";
  return shareCard({
    eyebrow: drawable ? content.projectCategoryLabel(project.category) : undefined,
    title: project.name,
    text: drawable ? project.tagline : project.tech.slice(0, 5).join(" · "),
  });
}
