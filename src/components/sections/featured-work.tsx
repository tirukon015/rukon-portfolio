import { ArrowRight, Lock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ProjectMark } from "@/components/ui/project-mark";
import { upcomingWork, type Project } from "@/content/projects";
import { site } from "@/content/site";
import type { UiDictionary } from "@/content/locales/en/ui";
import { pendingUi } from "@/content/locales/en/ui-pending";
import { getI18n } from "@/lib/i18n/server";
import { Link } from "@/components/ui/link";

/**
 * Selected work, in four weights.
 *
 * 1. The flagship platform, with its facts and connected systems.
 * 2. The connected operational systems: separate applications that work
 *    together, shown as a compact grid so each is understandable on its own.
 * 3. A few other featured projects, same compact card.
 * 4. Everything else as a name-and-line list.
 *
 * The homepage only carries each project's short form (`project.home`): one
 * line, a role, up to four points and a few technologies. The overview and
 * case study pages keep the full account.
 */
export async function FeaturedWork() {
  const { t: ui, content } = await getI18n();
  const t = ui.featuredWork;
  const p = pendingUi.work;
  const flagship = content.projectsByTier("flagship");
  const connected = content.projectsByTier("connected");
  const featured = content.projectsByTier("featured");
  const secondary = content.projectsByTier("secondary");

  return (
    <section id="work" aria-label={t.ariaLabel} className="border-b border-border py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <Link
            href={site.workHref}
            className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text"
          >
            {t.allProjects} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-20">
          {flagship.map((project) => (
            <Flagship key={project.slug} project={project} />
          ))}

          {connected.length > 0 ? (
            <CardGroup id="work-connected" title={p.connectedTitle} description={p.connectedDescription} projects={connected} />
          ) : null}

          {featured.length > 0 ? (
            <CardGroup id="work-featured" title={p.featuredTitle} projects={featured} />
          ) : null}

          {secondary.length > 0 || upcomingWork.length > 0 ? <MoreWork projects={secondary} /> : null}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

const eyebrowClass = "font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint";

/** The short line, falling back to the tagline for a project without one. */
const line = (project: Project) => project.home?.line ?? project.tagline;

function Points({ items, className }: { items: string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={className ?? "mt-5 space-y-2"}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-muted">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The flagship: the short form on the left, its mark, facts and connected
 * systems on the right. The full summary, workflow and status stay on the
 * project's own pages.
 */
async function Flagship({ project }: { project: Project }) {
  const t = (await getI18n()).t.featuredWork;
  const href = `/work/${project.slug}`;

  return (
    <Reveal>
      <article aria-labelledby={`work-${project.slug}`} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            <span className="text-accent">{pendingUi.work.flagshipLabel}</span>
            <span aria-hidden="true">/</span>
            <span>{project.period}</span>
            {project.confidential ? (
              <>
                <span aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock size={11} /> {t.ndaSafe}
                </span>
              </>
            ) : null}
          </p>

          <h3 id={`work-${project.slug}`} className="mt-5 text-display-sm font-semibold text-text">
            <Link href={href} className="transition-colors hover:text-accent-strong">
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 text-base text-text-muted">{project.fullName}</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text sm:text-lg sm:leading-relaxed">{line(project)}</p>

          <Points items={project.home?.points ?? project.highlights.slice(0, 4)} className="mt-6 max-w-2xl space-y-2.5" />

          <dl className="mt-7 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-4 border-t border-border pt-5 sm:grid-cols-2">
            <div>
              <dt className={eyebrowClass}>{t.role}</dt>
              <dd className="mt-1.5 text-sm text-text">{project.role}</dd>
            </div>
            <div>
              <dt className={eyebrowClass}>{t.builtWith}</dt>
              <dd className="mt-1.5 text-sm text-text">{project.tech.slice(0, 5).join(", ")}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={href}
              className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent-strong"
            >
              {t.viewOverview} <ArrowRight size={15} />
            </Link>
            <Link
              href={`${href}/case-study`}
              className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text"
            >
              {t.fullCaseStudy} <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <FlagshipVisual project={project} />
        </div>
      </article>
    </Reveal>
  );
}

/** The flagship's visual: its mark, its facts and the systems connected to it, by name. */
function FlagshipVisual({ project }: { project: Project }) {
  return (
    <div className="relative flex h-full flex-col gap-8 overflow-hidden rounded-lg border border-border bg-bg-elevated p-7 shadow-[var(--shadow-card)] sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-accent-soft blur-3xl"
      />
      <ProjectMark
        project={project}
        width={240}
        height={80}
        className="relative h-14 w-auto object-contain object-left sm:h-16"
        fallbackClassName="relative font-mono text-2xl font-semibold tracking-tight text-text"
      />

      {project.facts && project.facts.length > 0 ? (
        <ul className="relative grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
          {project.facts.slice(0, 4).map((fact) => (
            <li key={fact.label} className="bg-bg-elevated px-4 py-3">
              <span className="block text-2xl font-semibold tracking-tight text-text">{fact.value}</span>
              <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
                {fact.label}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {project.ecosystem ? (
        <div className="relative border-t border-border pt-5">
          <p className={eyebrowClass}>{pendingUi.work.connectedTo}</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {project.ecosystem.systems.map((system) => (
              <li key={system.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm">
                <span className="inline-flex items-center gap-2 font-medium text-text">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {system.slug || system.href ? (
                    <Link
                      href={system.slug ? `/work/${system.slug}` : system.href!}
                      className="transition-colors hover:text-accent-strong"
                    >
                      {system.name}
                    </Link>
                  ) : (
                    system.name
                  )}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{system.relation}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

/** A titled grid of compact project cards. */
async function CardGroup({
  id,
  title,
  description,
  projects,
}: {
  id: string;
  title: string;
  description?: string;
  projects: Project[];
}) {
  return (
    <section aria-labelledby={id}>
      <Reveal>
        <div className="border-t border-border pt-8">
          <h3 id={id} className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
            {title}
          </h3>
          {description ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">{description}</p> : null}
        </div>
      </Reveal>
      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className="flex">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * One project in short form: name, one line, role, up to four points, a few
 * technologies and one link. The whole card is not a link, so the name and
 * the action stay the only two interactive things in it.
 */
async function ProjectCard({ project }: { project: Project }) {
  const t = (await getI18n()).t.featuredWork;
  const href = `/work/${project.slug}`;
  const kind = kindLabel(project, t);

  return (
    <Reveal className="flex w-full">
      <article
        aria-labelledby={`card-${project.slug}`}
        className="flex w-full flex-col rounded-lg border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <p className={eyebrowClass}>{kind ?? project.period.split(" (")[0]}</p>
          <ProjectMark
            project={project}
            width={120}
            height={40}
            className="h-7 w-auto max-w-[7rem] shrink-0 object-contain object-right"
            fallbackClassName="hidden"
          />
        </div>
        <h4 id={`card-${project.slug}`} className="mt-3 text-xl font-semibold tracking-tight text-text">
          <Link href={href} className="transition-colors hover:text-accent-strong">
            {project.name}
          </Link>
        </h4>
        <p className="mt-2 text-[15px] leading-relaxed text-text-muted">{line(project)}</p>
        <p className="mt-4 text-sm text-text">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-faint">{t.role} </span>
          {project.role}
        </p>
        <Points items={project.home?.points ?? project.highlights.slice(0, 3)} />
        <p className="mt-5 text-xs text-text-faint">{project.tech.slice(0, 4).join(" · ")}</p>
        <div className="mt-auto pt-5">
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent-strong"
          >
            {pendingUi.work.explore} <ArrowRight size={14} />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

/** "University project" / "Personal project", or null for professional work. */
function kindLabel(project: Project, t: UiDictionary["featuredWork"]): string | null {
  if (project.kind === "university-project") return t.universityProject;
  if (project.kind === "personal-project") return t.personalProject;
  return null;
}

/* -------------------------------------------------------------------------- */

/**
 * Everything else, as a compact directory: a name and one line each. Each
 * project keeps its own overview and case study; experiments are on /work.
 */
async function MoreWork({ projects }: { projects: Project[] }) {
  const t = (await getI18n()).t.featuredWork;
  const p = pendingUi.work;
  return (
    <section aria-labelledby="work-more">
      <Reveal>
        <div className="border-t border-border pt-8">
          <h3 id="work-more" className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
            {p.moreTitle}
          </h3>
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug} className="border-b border-border py-4">
              <Link href={`/work/${project.slug}`} className="group block">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-text transition-colors group-hover:text-accent-strong">
                    {project.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">
                    {kindLabel(project, t) ?? project.period.split(" (")[0]}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-text-muted">{project.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link
            href={site.workHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent-strong"
          >
            {p.allProjects} <ArrowRight size={14} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
