import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { Link } from "@/components/ui/link";
import { homepageRepositories } from "@/content/repositories";
import type { Locale } from "@/lib/i18n/locales";
import { getUiDictionary } from "@/lib/i18n/dictionaries";
import { formatNumber } from "@/lib/i18n/text";
import type { PublicRepository, RepositoryOverview } from "@/lib/github/repositories";

/** Up to three public repositories for the homepage: the chosen ones first, then by stars and recency. */
export function pickRepositories(overview: RepositoryOverview, count = 3): PublicRepository[] {
  const shown = overview.repositories.filter((r) => !r.withheld && !r.fork);
  const chosen = homepageRepositories
    .map((name) => shown.find((r) => r.key.toLowerCase() === name.toLowerCase()))
    .filter((r): r is PublicRepository => Boolean(r));
  const rest = shown
    .filter((r) => !chosen.includes(r))
    .sort((a, b) => b.stars - a.stars || b.pushedAt.localeCompare(a.pushedAt));
  return [...chosen, ...rest].slice(0, count);
}

/**
 * The homepage's repository strip, under the contribution calendar: totals
 * and three public repositories, with a link to the full directory. Rendered
 * from the cached overview, so it adds no request per visitor.
 */
export function RepositorySummary({ overview, locale }: { overview: RepositoryOverview; locale: Locale }) {
  const t = getUiDictionary(locale).github;
  const fmt = (n: number) => formatNumber(n, locale);
  const figures = [
    // The total includes private repositories; without it the figure is left out.
    ...(overview.total !== null && overview.total > overview.publicCount ? [{ label: t.repositories, value: overview.total }] : []),
    { label: t.publicRepositories, value: overview.publicCount },
    { label: t.stars, value: overview.stars },
    { label: t.forks, value: overview.forks },
  ];
  const picks = pickRepositories(overview);

  return (
    <div className="border-t border-border px-5 py-5 sm:px-6">
      <dl className={figures.length === 4 ? "grid grid-cols-2 gap-3 sm:grid-cols-4" : "grid grid-cols-3 gap-3"}>
        {figures.map((f) => (
          <div key={f.label} className="rounded-lg border border-border bg-bg-elevated-2 px-4 py-3">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">{f.label}</dt>
            <dd className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-text">{fmt(f.value)}</dd>
          </div>
        ))}
      </dl>

      {picks.length > 0 ? (
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">{t.selected}</p>
          <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            {picks.map((r) => (
              <li key={r.key} className="flex flex-col rounded-lg border border-border px-4 py-3">
                <a
                  href={r.url ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-text transition-colors hover:text-accent-strong"
                >
                  {r.title} <ArrowUpRight size={13} className="text-text-faint" />
                </a>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-muted">{r.description ?? t.noDescription}</p>
                <p className="mt-auto flex items-center gap-3 pt-2 text-xs text-text-faint">
                  {r.language ? <span>{r.language.name}</span> : null}
                  <span className="inline-flex items-center gap-1">
                    <Star size={11} aria-hidden="true" />
                    <span className="sr-only">{t.stars}: </span>
                    {fmt(r.stars)}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-5">
        <Link
          href="/github"
          className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent-strong"
        >
          {t.exploreAll} <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
