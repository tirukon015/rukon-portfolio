import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, BookOpen, User, Building2, Calendar, Layers } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { AuthorCard } from "@/components/ui/author-card";
import { Tag } from "@/components/ui/tag";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProjectMark } from "@/components/ui/project-mark";
import { JsonLd } from "@/components/seo/json-ld";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { projects, type CapabilityState } from "@/content/projects";
import { postExcerpt, publishedAt } from "@/content/posts";
import { LOCALE_META } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/text";
import { isPageTranslated } from "@/lib/i18n/translation-status";
import {
  absoluteUrl,
  brandedTitle,
  breadcrumbSchema,
  DESCRIPTION_MAX,
  fitDescription,
  graph,
  pageUrl,
  PERSON_ID,
  projectShareImage,
  TITLE_MAX,
  WEBSITE_ID,
} from "@/lib/seo";
import { Link } from "@/components/ui/link";


export function projectCaseStudyStaticParams() {
  return projects
    .filter((p) => p.sections && p.sections.length > 0)
    .map((p) => ({ slug: p.slug }));
}

/** Always the public projection: metadata is public by definition. */
export async function projectCaseStudyMetadata(slug: string): Promise<Metadata> {
  const { locale, t: ui, content } = await getI18n();
  const t = ui.seo;
  const project = content.project(slug);
  if (!project) return {};

  // Distinct from the overview's title, which describes the project: this one
  // names the document. Absolute, so the short brand is used where it fits.
  // A long project name drops the subtitle, so the title is not cut short.
  const long = fill(t.caseStudyTitleLong, { project: project.name });
  const shareTitle = long.length <= TITLE_MAX ? long : fill(t.caseStudyTitle, { project: project.name });
  const title = brandedTitle(shareTitle);
  // The closing phrase is dropped where it would push the description past
  // what a search result shows, so the project's own tagline is what remains.
  // Where even that is too long, "technical" goes, and then the tagline is
  // cut at its last complete clause (fitDescription), never mid-phrase.
  const lead = fill(t.caseStudyLead, { project: project.name, tagline: project.tagline });
  const full = `${lead} ${t.caseStudyTail}`;
  const description =
    full.length <= DESCRIPTION_MAX
      ? full
      : lead.length <= DESCRIPTION_MAX
        ? lead
        : fitDescription(fill(t.caseStudyLeadShort, { project: project.name, tagline: project.tagline }));
  return pageMetadata({
    locale,
    path: `/work/${project.slug}/case-study`,
    title: { absolute: title },
    shareTitle,
    description,
    type: "article",
    image: projectShareImage(locale, project),
  });
}

const stateClass: Record<CapabilityState, string> = {
  implemented: "text-accent-strong border-accent",
  available: "text-text-muted border-border-strong",
  "not-connected": "text-text-faint border-border",
};

/**
 * The full case study page, as a view shared by two routes.
 *
 * `app/(site)` renders it with `isAuthorized={false}`: no session is read,
 * so the page is prerendered and cached. `app/private` renders the same view
 * after verifying the visitor's session (see docs/ARCHITECTURE.md §3). Only
 * the caller decides which projection is shown; this file never reads a cookie.
 */
export async function ProjectCaseStudyView({ slug, isAuthorized }: { slug: string; isAuthorized: boolean }) {
  const { locale, t: ui, content } = await getI18n();
  const t = ui.projectCaseStudy;
  const project = content.project(slug, isAuthorized);
  if (!project) notFound();

  // If a project has no case study sections yet, 404
  if (!project.sections || project.sections.length === 0) {
    notFound();
  }

  const others = content.otherProjects(project.slug, isAuthorized);
  const next = others.find((p) => p.sections && p.sections.length > 0) || others[0];
  const relatedPosts = content.postsForProject(project.slug, isAuthorized);

  const path = `/work/${project.slug}/case-study`;
  const translated = isPageTranslated(locale, path);
  const crumbs = [
    { name: t.homeCrumb, href: "/" },
    { name: t.workCrumb, href: "/work" },
    { name: project.name, href: `/work/${project.slug}` },
    { name: t.fullCaseStudyCrumb, href: `/work/${project.slug}/case-study` },
  ];

  const schema = graph(
    {
      "@type": "TechArticle",
      "@id": pageUrl(locale, `/work/${project.slug}/case-study#article`),
      url: pageUrl(locale, `/work/${project.slug}/case-study`),
      name: fill(ui.seo.caseStudySchemaName, { project: project.fullName }),
      headline: project.tagline,
      abstract: project.summary,
      inLanguage: LOCALE_META[translated ? locale : "en"].bcp47,
      author: { "@id": PERSON_ID },
      creator: { "@id": PERSON_ID },
      keywords: project.tech.join(", "),
      // `dependencies` (prerequisites for following a how-to) and
      // `proficiencyLevel` (the reader's level, "Beginner" or "Expert") were
      // removed: neither describes a case study, and the second read as a
      // claim about the author.
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": pageUrl(locale, `/work/${project.slug}`) },
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl(locale, `/work/${project.slug}/case-study`) },
      image: [absoluteUrl(projectShareImage(locale, project).url)],
      // Dates read from the project's git history (see `Project.published`);
      // a project without them simply carries none.
      ...(project.published ? { datePublished: publishedAt(project.published) } : {}),
      ...(project.updated ?? project.published
        ? { dateModified: publishedAt((project.updated ?? project.published)!) }
        : {}),
    },
    breadcrumbSchema(crumbs, locale)
  );

  return (
    <article className="scroll-smooth bg-bg">
      <JsonLd data={schema} />
      <TranslationNotice path={path} />

      {/* =========================================================================
          LEVEL 3: FULL CASE STUDY & DEEP TECHNICAL ARCHITECTURE
          Distinct long-form engineering breakdown.
          ========================================================================= */}

      {/* Top Navigation & Return Bar */}
      <div className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md black:bg-bg black:backdrop-blur-none py-3.5">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/work/${project.slug}`}
              className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:text-accent-strong"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              <span>{t.backToOverview}</span>
            </Link>

            <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-faint">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {t.fullTechnicalCaseStudy}
            </span>
          </div>
        </Container>
      </div>

      {/* Technical Case Study Header */}
      <section className="border-b border-border bg-gradient-to-b from-bg-elevated/40 via-bg to-bg black:bg-none pt-6 pb-12 sm:pb-16 lg:pb-20">
        <Container>
          <Breadcrumbs items={crumbs} />

          <Reveal className="mt-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-accent/15 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-accent">
                <BookOpen size={13} className="shrink-0" />
                {t.fullCaseStudyBadge}
              </span>

              <span className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 font-mono text-xs text-text-faint">
                <Layers size={12} className="shrink-0" />
                {content.projectCategoryLabel(project.category)}
              </span>

              {project.confidential && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-border-strong px-2.5 py-1 font-mono text-xs text-text-faint">
                  <Lock size={12} className="shrink-0" /> {t.ndaSafeArchitecture}
                </span>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
                  {project.name}
                  {/* Same look as the overview's heading, a different heading
                      to a screen reader and a crawler: this page is the case
                      study, not the project summary. */}
                  <span className="sr-only">{t.srCaseStudySuffix}</span>
                </h1>
                <p className="mt-3 text-lg text-text-muted sm:text-xl">{project.fullName}</p>
              </div>

              <ProjectMark
                project={project}
                width={160}
                height={48}
                className="h-10 w-auto object-contain object-left lg:object-right opacity-90"
                fallbackClassName="font-mono text-xl font-bold tracking-tight text-text"
              />
            </div>

            {/* Technical Metadata Bar: Explicit Role */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-border bg-bg-elevated p-6 shadow-sm">
              <div className="border-b border-border/60 pb-3 sm:border-b-0 sm:border-r sm:pr-4 sm:pb-0">
                <div className="flex items-center gap-1.5 text-accent">
                  <User size={14} className="shrink-0" />
                  <span className="font-mono text-[11px] uppercase tracking-wider font-bold">{t.role}</span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-text">
                  {project.role || t.soleDeveloper}
                </div>
                {project.roleScope && (
                  <p className="mt-1 text-xs text-text-muted">{project.roleScope}</p>
                )}
              </div>

              <div className="border-b border-border/60 pb-3 sm:border-b-0 lg:border-r lg:pr-4 lg:pb-0">
                <div className="flex items-center gap-1.5 text-text-faint">
                  <Building2 size={14} className="shrink-0" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">{t.affiliationClient}</span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-text">{project.affiliation}</div>
              </div>

              <div className="border-b border-border/60 pb-3 sm:border-b-0 sm:border-r sm:pr-4 sm:pb-0">
                <div className="flex items-center gap-1.5 text-text-faint">
                  <Calendar size={14} className="shrink-0" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">{t.timeline}</span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-text">{project.period}</div>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-text-faint block">
                  {t.docLevel}
                </span>
                <div className="mt-1.5 text-sm font-semibold text-accent">
                  {fill(t.engineeringSections, { count: project.sections.length })}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Operational Workflow (if present) */}
      {project.workflow.length > 0 ? (
        <section aria-label={t.workflowAria} className="border-b border-border py-12 sm:py-16 bg-bg-elevated/20">
          <Container>
            <Reveal>
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  {t.workflowTitle}
                </h2>
                <span className="font-mono text-xs text-text-faint">{t.endToEndPipeline}</span>
              </div>
              <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
                {project.workflow.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex items-center gap-2.5 rounded-full border border-border-strong bg-bg-elevated px-4 py-2 text-sm font-medium text-text shadow-sm">
                      <span className="font-mono text-xs font-bold text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </span>
                    {i < project.workflow.length - 1 ? (
                      <ArrowRight size={14} className="shrink-0 text-text-faint" aria-hidden="true" />
                    ) : null}
                  </li>
                ))}
              </ol>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Related systems (if present) */}
      {project.ecosystem && project.ecosystem.systems.length > 0 ? (
        <section aria-label={project.ecosystem.label} className="border-b border-border py-12 sm:py-16">
          <Container>
            <Reveal>
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  {project.ecosystem.label}
                </h2>
                <span className="font-mono text-xs text-text-faint">{t.separateSystems}</span>
              </div>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.ecosystem.systems.map((system) => {
                  const href = system.slug ? `/work/${system.slug}` : system.href;
                  return (
                    <li
                      key={system.name}
                      className="flex flex-col rounded-2xl border border-border bg-bg-elevated p-6"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-wider text-text-faint">
                        {system.relation}
                      </span>
                      <span className="mt-2 text-lg font-semibold text-text">{system.name}</span>
                      {system.summary ? (
                        <p className="mt-2 text-sm leading-relaxed text-text-muted">{system.summary}</p>
                      ) : null}
                      {href ? (
                        <Link
                          href={href}
                          className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
                        >
                          {system.slug ? t.readCaseStudy : t.readMore}
                          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Main Engineering Sections (Preserved Claude Content) */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-16 sm:gap-20">
            {project.sections.map((section, i) => (
              <Reveal key={section.heading} delayMs={Math.min(i * 30, 120)}>
                <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider text-accent mb-3">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
                  {section.heading}
                </h2>

                <div className="mt-5 flex flex-col gap-4">
                  {section.body.map((p, pIdx) => (
                    <p key={pIdx} className="text-base sm:text-lg leading-relaxed text-text-muted">
                      {p}
                    </p>
                  ))}
                </div>

                {section.figures && section.figures.length > 0 ? (
                  <div className="mt-8 flex flex-col gap-8">
                    {section.figures.map((figure) => (
                      <figure
                        key={figure.src}
                        className={
                          figure.wide
                            ? "md:relative md:left-1/2 md:w-[min(72rem,calc(100vw-4rem))] md:-translate-x-1/2"
                            : undefined
                        }
                      >
                        <a
                          href={figure.src}
                          target="_blank"
                          rel="noopener"
                          aria-label={fill(t.openFullSizeAria, { alt: figure.alt })}
                          className="block overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-[var(--shadow-card)] transition-colors hover:border-border-strong"
                        >
                          <Image
                            src={figure.src}
                            alt={figure.alt}
                            width={figure.width}
                            height={figure.height}
                            sizes={
                              figure.wide
                                ? "(min-width: 1216px) 1152px, 100vw"
                                : "(min-width: 768px) 768px, 100vw"
                            }
                            className="h-auto w-full"
                          />
                        </a>
                        <figcaption className="mt-3 font-mono text-xs leading-relaxed text-text-faint">
                          {figure.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}

                {section.note ? (
                  <p className="mt-5 border-l-2 border-accent/60 bg-accent/[0.03] py-2 pl-4 text-sm leading-relaxed text-text-faint">
                    {section.note}
                  </p>
                ) : null}
              </Reveal>
            ))}
          </div>

          {/* Status Matrix */}
          {project.status && project.status.length > 0 ? (
            <Reveal className="mt-20 border-t border-border pt-16">
              <h2 className="text-2xl font-bold tracking-tight text-text">
                {t.statusTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {t.statusSubtitle}
              </p>
              <ul className="mt-6 flex flex-col divide-y divide-border border-t border-b border-border">
                {project.status.map((item) => (
                  <li key={item.label} className="flex flex-col gap-2 py-4 sm:flex-row sm:gap-6">
                    <span
                      className={`inline-flex h-fit shrink-0 items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wide sm:w-36 sm:justify-center ${stateClass[item.state]}`}
                    >
                      {t.statusLabels[item.state]}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-text">{item.label}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-text-muted">
                        {item.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {/* Grouped Tech Stack */}
          {project.techGroups && project.techGroups.length > 0 ? (
            <Reveal className="mt-16 border-t border-border pt-16">
              <h2 className="text-2xl font-bold tracking-tight text-text">{t.technicalStack}</h2>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {project.techGroups.map((group) => (
                  <div key={group.label}>
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
                      {group.label}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}

          {/* Limitations */}
          {project.limitations && project.limitations.length > 0 ? (
            <Reveal className="mt-16 border-t border-border pt-16">
              <h2 className="text-2xl font-bold tracking-tight text-text">{t.limitations}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {project.limitations.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-text-faint"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {/* Roadmap */}
          {project.roadmap && project.roadmap.length > 0 ? (
            <Reveal className="mt-16 border-t border-border pt-16">
              <h2 className="text-2xl font-bold tracking-tight text-text">{t.whatsNext}</h2>
              <ol className="mt-5 flex flex-col gap-3">
                {project.roadmap.map((item, i) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-text-muted">
                    <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          ) : null}

          {/* Source and links */}
          {project.links && project.links.length > 0 ? (
            <Reveal className="mt-16 border-t border-border pt-16">
              <h2 className="text-2xl font-bold tracking-tight text-text">{t.sourceLinks}</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <ButtonLink
                    key={link.href}
                    href={link.href}
                    variant="secondary"
                    external={link.external}
                  >
                    {link.label}
                  </ButtonLink>
                ))}
              </div>
            </Reveal>
          ) : null}

          {/* Confidentiality Notice */}
          {project.confidential ? (
            <Reveal className="mt-14 rounded-2xl border border-border-strong bg-bg-elevated p-6">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-text-muted">
                <Lock size={16} className="mt-0.5 shrink-0 text-text-faint" />
                {project.confidentialNotice ?? t.defaultConfidentialNotice}
              </p>
            </Reveal>
          ) : null}

          {/* Explicit Back to Overview CTA Banner */}
          <Reveal className="mt-20 rounded-3xl border-2 border-border bg-bg-elevated p-8 sm:p-10 text-center shadow-sm black:shadow-none">
            <h3 className="text-xl font-bold text-text">{t.finishedTitle}</h3>
            <p className="mt-2 max-w-md mx-auto text-sm text-text-muted">
              {t.finishedDesc}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href={`/work/${project.slug}`} variant="primary">
                <ArrowLeft size={15} /> {t.backToOverview}
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary">
                {t.allProjects}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Related Writing */}
      {relatedPosts.length > 0 ? (
        <section aria-label={ui.projectOverview.writingFromWork} className="border-t border-border py-16">
          <Container className="max-w-3xl">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-text-faint">
              {ui.projectOverview.writingFromWork}
            </h2>
            <div className="mt-6 flex flex-col gap-6">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex items-center justify-between gap-4 border-b border-border pb-6 last:border-b-0 last:pb-0"
                >
                  <div>
                    <h3 className="text-base font-medium text-text">{post.title}</h3>
                    <p className="mt-1 text-sm text-text-muted">{postExcerpt(post)}</p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-text-faint transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <Container className="max-w-3xl pb-16">
        <AuthorCard path={path} />
      </Container>

      {/* Footer Navigation: Back to Overview & Next Project */}
      <footer className="border-t border-border py-16">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <Link
            href={`/work/${project.slug}`}
            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            <span>{fill(t.backToProjectOverview, { project: project.name })}</span>
          </Link>

          {next && next.slug !== project.slug ? (
            <Link
              href={`/work/${next.slug}/case-study`}
              className="group flex items-center gap-3 text-text-muted transition-colors hover:text-text"
            >
              <span className="text-xs uppercase tracking-wide text-text-faint">{t.nextCaseStudy}</span>
              <span className="flex items-center gap-1.5 text-base font-medium text-text">
                {next.name}
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Link>
          ) : null}
        </Container>
      </footer>
    </article>
  );
}
