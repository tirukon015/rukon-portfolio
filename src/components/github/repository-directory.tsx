"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, GitFork, Star } from "lucide-react";
import type { UiDictionary } from "@/content/locales/en/ui";
import type { PublicRepository } from "@/lib/github/repositories";

type Sort = "updated" | "stars" | "name";

/**
 * Search, language filter and sort over the public repositories.
 *
 * The full list is server-rendered by the page, so it is readable and
 * indexable without JavaScript; this component only narrows and reorders it.
 * Data arrives already cleaned on the server: withheld repositories carry no
 * GitHub name or address.
 */
export function RepositoryDirectory({
  repositories,
  dates,
  prefix,
  ui,
}: {
  repositories: PublicRepository[];
  /** Formatted "Updated …" text per repository key, made on the server in the page's language. */
  dates: Record<string, string>;
  /** Language prefix for case-study links, e.g. "/en". */
  prefix: string;
  ui: UiDictionary;
}) {
  const t = ui.githubPage;
  const g = ui.github;
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [sort, setSort] = useState<Sort>("updated");
  const searchId = useId();
  const languageId = useId();
  const sortId = useId();

  const languages = useMemo(
    () => [...new Set(repositories.map((r) => r.language?.name).filter((l): l is string => Boolean(l)))].sort(),
    [repositories]
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = repositories.filter(
      (r) =>
        (!language || r.language?.name === language) &&
        (!q || [r.title, r.description ?? "", ...r.topics].some((s) => s.toLowerCase().includes(q)))
    );
    return [...list].sort((a, b) =>
      sort === "stars"
        ? b.stars - a.stars || a.title.localeCompare(b.title)
        : sort === "name"
          ? a.title.localeCompare(b.title)
          : b.pushedAt.localeCompare(a.pushedAt)
    );
  }, [repositories, query, language, sort]);

  const control =
    "mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text outline-none transition-colors focus-visible:border-accent";

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <label htmlFor={searchId} className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.search}
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className={control}
          />
        </div>
        <div>
          <label htmlFor={languageId} className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.language}
          </label>
          <select id={languageId} value={language} onChange={(e) => setLanguage(e.target.value)} className={control}>
            <option value="">{t.allLanguages}</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={sortId} className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.sort}
          </label>
          <select id={sortId} value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={control}>
            <option value="updated">{t.sortUpdated}</option>
            <option value="stars">{t.sortStars}</option>
            <option value="name">{t.sortName}</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-text-muted" aria-live="polite">
        {t.showing.replace("{shown}", String(shown.length)).replace("{total}", String(repositories.length))}
      </p>

      {shown.length === 0 ? (
        <p className="mt-6 text-sm text-text-muted">{t.none}</p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {shown.map((r) => (
            <li key={r.key} className="flex flex-col rounded-lg border border-border bg-bg-elevated p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-mono text-base font-semibold text-text">{r.title}</h2>
                {r.archived ? (
                  <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-text-faint">
                    {g.archived}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{r.description ?? g.noDescription}</p>
              {r.topics.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {r.topics.map((topic) => (
                    <li key={topic} className="rounded bg-bg-elevated-2 px-2 py-0.5 text-xs text-text-muted">
                      {topic}
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-faint">
                {r.language ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-text-faint"
                      style={r.language.color ? { backgroundColor: r.language.color } : undefined}
                    />
                    {r.language.name}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1">
                  <Star size={12} aria-hidden="true" />
                  <span className="sr-only">{g.stars}: </span>
                  {r.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={12} aria-hidden="true" />
                  <span className="sr-only">{g.forks}: </span>
                  {r.forks}
                </span>
                <span>{dates[r.key]}</span>
              </p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm">
                {r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-text transition-colors hover:text-accent-strong"
                  >
                    {g.onGithub}<span className="sr-only">: {r.title}</span> <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className="text-xs text-text-faint">{g.linkWithheld}</span>
                )}
                {r.caseStudy ? (
                  <a
                    href={`${prefix}${r.caseStudy}`}
                    className="inline-flex items-center gap-1.5 text-text-muted transition-colors hover:text-text"
                  >
                    {g.caseStudy}<span className="sr-only">: {r.title}</span> <ArrowRight size={13} />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
