import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Link } from "@/components/ui/link";
import { JsonLd } from "@/components/seo/json-ld";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { RepositoryDirectory } from "@/components/github/repository-directory";
import { pendingUi } from "@/content/locales/en/ui-pending";
import { site } from "@/content/site";
import { getRepositoryOverview, REPOSITORIES_REVALIDATE } from "@/lib/github/repositories";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";
import { fill, formatDate } from "@/lib/i18n/text";
import { graph, pageUrl, PERSON_ID, WEBSITE_ID } from "@/lib/seo";

/** Regenerated with the repository data (six hours); the homepage is not involved. */
export const revalidate = 21600;
void REPOSITORIES_REVALIDATE;

const t = pendingUi.githubPage;

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return pageMetadata({ locale, path: "/github", title: t.seoTitle, description: t.description });
}

/**
 * Every public repository on the GitHub account.
 *
 * Server-rendered from the cached overview (lib/github/repositories.ts), so the
 * list is complete without JavaScript; the directory component adds search,
 * a language filter and sorting. Private repositories are counted, never named.
 */
export default async function GithubPage() {
  const { locale, content } = await getI18n();
  const overview = await getRepositoryOverview();
  const url = pageUrl(locale, "/github");
  const prefix = `/${locale}`;
  const privateCount = overview && overview.total !== null ? Math.max(overview.total - overview.publicCount, 0) : null;
  const caseStudies = content
    .projectsByTier("flagship")
    .concat(content.projectsByTier("connected"))
    .filter((p) => p.kind === "professional");

  const schema = graph({
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: t.title,
    description: t.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    ...(overview
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: overview.repositories.filter((r) => r.url).length,
            itemListElement: overview.repositories
              .filter((r) => r.url)
              .map((r, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "SoftwareSourceCode",
                  name: r.title,
                  codeRepository: r.url,
                  ...(r.description ? { description: r.description } : {}),
                  ...(r.language ? { programmingLanguage: r.language.name } : {}),
                  author: { "@id": PERSON_ID },
                },
              })),
          },
        }
      : {}),
  });

  const dates = Object.fromEntries(
    (overview?.repositories ?? []).map((r) => [r.key, fill(pendingUi.github.updated, { date: formatDate(r.pushedAt, locale) })])
  );

  return (
    <>
      <JsonLd data={schema} />
      <div className="border-b border-border pt-6">
        <Container>
          <Breadcrumbs
            items={[
              { name: t.homeCrumb, href: "/" },
              { name: t.crumb, href: "/github" },
            ]}
          />
        </Container>
      </div>
      <TranslationNotice path="/github" />

      <section className="py-14 sm:py-20">
        <Container>
          <h1 className="text-display-sm font-semibold text-text">{t.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">{t.intro}</p>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-text transition-colors hover:text-accent-strong"
          >
            {t.profile} <ArrowUpRight size={14} />
          </a>

          {overview ? (
            <>
              <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ...(overview.total !== null && overview.total > overview.publicCount
                    ? [{ label: pendingUi.github.repositories, value: overview.total }]
                    : []),
                  { label: pendingUi.github.publicRepositories, value: overview.publicCount },
                  { label: pendingUi.github.stars, value: overview.stars },
                  { label: pendingUi.github.forks, value: overview.forks },
                ].map((f) => (
                  <div key={f.label} className="rounded-lg border border-border bg-bg-elevated px-4 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">{f.label}</dt>
                    <dd className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-text">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-12">
                <RepositoryDirectory repositories={overview.repositories} dates={dates} prefix={prefix} />
              </div>

              {privateCount ? (
                <div className="mt-16 border-t border-border pt-8">
                  <h2 className="text-xl font-semibold tracking-tight text-text">{t.privateTitle}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-muted">
                    {fill(t.privateBody, { count: privateCount })}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                    {caseStudies.map((p) => (
                      <li key={p.slug} className="border-b border-border py-3">
                        <Link
                          href={`/work/${p.slug}`}
                          className="group flex items-center justify-between gap-4 text-sm"
                        >
                          <span className="font-medium text-text transition-colors group-hover:text-accent-strong">{p.name}</span>
                          <ArrowRight size={14} className="text-text-faint" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </>
          ) : (
            <p className="mt-10 text-sm text-text-muted">{t.unavailable}</p>
          )}
        </Container>
      </section>
    </>
  );
}
