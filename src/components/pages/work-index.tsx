import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ExperimentsList } from "@/components/work/experiments-list";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { WorkFilter, type WorkFilterItem } from "@/components/work/work-filter";
import { HRProjectCard } from "@/components/work/hr-project-card";
import { UpcomingProjectCard } from "@/components/work/upcoming-project-card";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { RichText } from "@/components/ui/rich-text";
import { upcomingProjects } from "@/content/projects";
import { getPostCountsByProject } from "@/content/posts";
import { site } from "@/content/site";
import { LOCALE_META } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";
import { isPageTranslated } from "@/lib/i18n/translation-status";
import { breadcrumbSchema, graph, pageUrl, PERSON_ID } from "@/lib/seo";


export async function workIndexMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, path: "/work", title: t.seo.workTitle, description: t.seo.workDescription });
}

/**
 * The /work page, as a view shared by two routes.
 *
 * `app/(site)` renders it with `isAuthorized={false}`: no session is read,
 * so the page is prerendered and cached. `app/private` renders the same view
 * after verifying the visitor's session (see docs/ARCHITECTURE.md §3). Only
 * the caller decides which projection is shown; this file never reads a cookie.
 */
export async function WorkIndexView({ isAuthorized }: { isAuthorized: boolean }) {
  const { locale, t: ui, content } = await getI18n();
  const t = ui.work;
  const currentProjects = content.projects(isAuthorized);
  const crumbs = [
    { name: t.homeCrumb, href: "/" },
    { name: t.workCrumb, href: "/work" },
  ];

  const schema = graph(
    {
      "@type": "CollectionPage",
      "@id": pageUrl(locale, "/work"),
      url: pageUrl(locale, "/work"),
      name: `${ui.seo.workTitle} | ${site.name}`,
      description: ui.seo.workDescription,
      inLanguage: LOCALE_META[isPageTranslated(locale, "/work") ? locale : "en"].bcp47,
      about: { "@id": PERSON_ID },
      hasPart: currentProjects.map((p) => ({
        "@type": "CreativeWork",
        name: p.fullName,
        url: pageUrl(locale, `/work/${p.slug}`),
        abstract: p.summary,
        author: { "@id": PERSON_ID },
      })),
    },
    breadcrumbSchema(crumbs, locale)
  );

  // One pass over the articles for every project's count, and the cards are
  // rendered here on the server: the client filter receives only categories
  // and finished markup, never project data.
  const counts = getPostCountsByProject(currentProjects.map((p) => p.slug), isAuthorized);
  const items: WorkFilterItem[] = [
    ...currentProjects.map((p, i) => ({
      slug: p.slug,
      categorySlug: p.categorySlug,
      categories: p.categories,
      card: <HRProjectCard project={p} articleCount={counts[p.slug] ?? 0} eagerImage={i === 0} />,
    })),
    ...upcomingProjects.map((p) => ({
      slug: p.slug,
      categorySlug: p.categorySlug,
      categories: p.categories,
      card: <UpcomingProjectCard project={p} />,
    })),
  ];

  return (
    <div className="pt-6 pb-16 sm:pb-20 lg:pb-24">
      <JsonLd data={schema} />
      <TranslationNotice path="/work" />
      <Container>
        <Breadcrumbs items={crumbs} />

        <Reveal className="mt-8 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.eyebrow}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            <RichText text={t.intro} />
          </p>
        </Reveal>

        {/* Category Navigation & Level 1 HR Overviews */}
        <WorkFilter
          items={items}
          categories={content.projectCategories}
          labels={{ all: t.allWork, filterAria: t.filterAria, shown: t.shown }}
        />

        <ExperimentsList />
      </Container>
    </div>
  );
}

