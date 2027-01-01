import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { readingMinutes } from "@/lib/reading-time";
import { site } from "@/content/site";
import { getI18n } from "@/lib/i18n/server";
import { fill, formatDate } from "@/lib/i18n/text";
import { Link } from "@/components/ui/link";

/**
 * The three newest posts, as rows.
 *
 * Self-disabling: renders nothing while there are no posts, so the section
 * simply doesn't exist on the page until real writing exists.
 */
export async function LatestWriting() {
  const { locale, t: ui, content } = await getI18n();
  const t = ui.writing;
  const posts = content.posts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section aria-label={t.ariaLabel} className="border-b border-border py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
          <Link
            href={site.blogHref}
            className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text"
          >
            {t.allWriting} <ArrowRight size={14} />
          </Link>
        </div>

        <ol className="mt-12 divide-y divide-border border-t border-border">
          {posts.map((post, i) => (
            <Reveal key={post.slug} as="li" delayMs={i * 70}>
              {/* Only the title is the link; its `after` layer makes the row clickable. */}
              <div
                className="group relative grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint md:col-span-3 md:pt-1">
                  <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                  <span aria-hidden="true"> · </span>
                  {content.postCategoryLabel(post.category)}
                </p>
                <div className="md:col-span-8">
                  <h3 className="text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent-strong">
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">{post.description}</p>
                  <p className="mt-3 text-xs text-text-faint">{fill(t.minRead, { count: readingMinutes(post.sections) })}</p>
                </div>
                <span className="hidden items-start justify-end pt-1 md:col-span-1 md:flex">
                  <ArrowRight
                    size={16}
                    className="text-text-faint transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent-strong"
                  />
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
