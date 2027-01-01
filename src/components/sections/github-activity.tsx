import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon } from "@/components/icons";
import { HeatmapTooltip } from "@/components/heatmap-tooltip";
import { site } from "@/content/site";
import { getContributionCalendar } from "@/lib/github/contributions";
import { getGithubStats, type GithubStats } from "@/lib/github/stats";
import type { UiDictionary } from "@/content/locales/en/ui";
import { RichText } from "@/components/ui/rich-text";
import type { Locale } from "@/lib/i18n/locales";
import { getI18n } from "@/lib/i18n/server";
import { fill, formatDate, formatNumber, plural, shortMonth, shortWeekday } from "@/lib/i18n/text";
import { cn } from "@/lib/utils";

type GithubText = UiDictionary["github"];

/**
 * The GitHub contribution calendar, and nothing else from GitHub.
 *
 * Server component. The data is fetched in `src/lib/github/contributions.ts`
 * from the authenticated GraphQL API and cached for an hour, so this renders
 * real activity without a request per visitor and without a token anywhere
 * near the browser. What reaches the page is the login, the total, and the
 * dates, counts and levels of each day: no repository names, no commits, no
 * events. If GitHub cannot be reached the panel says so rather than showing
 * anything invented.
 *
 * Layout follows GitHub's own calendar: a header with the account, month
 * labels over a 53-by-7 grid (heatmap-grid.tsx), and a footer with the total
 * and the legend.
 * Cell size is derived from the panel width with container-query units, so
 * the whole year fits on a desktop and scrolls inside the panel on a phone.
 *
 * Accessibility: the grid is one image with a full-sentence description, the
 * total and legend are real text, and the wrapper gives keyboard users
 * arrow-key movement across days with the same per-day label pointer users
 * get on hover.
 */
export async function GithubActivity() {
  const { locale, t: ui } = await getI18n();
  const t = ui.github;
  const calendar = await getContributionCalendar();
  // The summary block needs the calendar for its day counts, and is left out
  // entirely when its own query fails.
  const stats = calendar ? await getGithubStats(calendar) : null;

  return (
    <section id="activity" aria-labelledby="activity-heading" className="border-b border-border py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="rounded-lg border border-border bg-bg-elevated">
            {/* Header: label left, account right. */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border px-5 py-4 sm:px-6">
              <h2
                id="activity-heading"
                className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted"
              >
                <GithubIcon size={15} className="text-text-faint" />
                {t.heading}
              </h2>
              {calendar ? (
                <a
                  href={`https://github.com/${calendar.login}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-text-muted transition-colors hover:text-text"
                >
                  @{calendar.login}
                </a>
              ) : (
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-text-muted transition-colors hover:text-text"
                >
                  github.com/{site.githubLogin}
                </a>
              )}
            </div>

            {calendar ? <Calendar calendar={calendar} locale={locale} t={t} /> : <Unavailable t={t} />}
            {calendar && stats ? <Stats stats={stats} login={calendar.login} locale={locale} t={t} /> : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function StatCard({
  label,
  value,
  sub,
  outline = false,
}: {
  label: string;
  value: string;
  sub: string;
  outline?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border px-4 py-3",
        // The previous-year figure is outlined rather than filled, so it reads
        // as a different period from the last-12-months cards beside it.
        outline ? "border-border-strong bg-transparent" : "border-border bg-bg-elevated-2"
      )}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">{label}</p>
      <p className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-text">{value}</p>
      <p className="mt-0.5 text-xs text-text-muted">{sub}</p>
    </div>
  );
}

/**
 * Summary figures under the calendar: four cards, the language mix and the
 * source line. Every number comes from GitHub (`lib/github/stats.ts`); there
 * is no fallback value, so when the query fails this block is not rendered.
 */
function Stats({ stats, login, locale, t }: { stats: GithubStats; login: string; locale: Locale; t: GithubText }) {
  const fmt = (n: number) => formatNumber(n, locale);

  return (
    <div className="space-y-6 border-t border-border px-5 py-5 sm:px-6 sm:py-6">
      <p className="text-sm text-text-muted">
        {t.privateNote}
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label={t.activeDays} value={fmt(stats.activeDays)} sub={t.last12Months} />
        <StatCard
          label={t.longestStreak}
          value={plural(locale, stats.longestStreak, t.days)}
          sub={t.last12Months}
        />
        <StatCard label={t.languages} value={fmt(stats.languageCount)} sub={t.acrossAllRepos} />
        <StatCard
          label={t.lastYear}
          value={fmt(stats.lastYear.commits)}
          sub={fill(t.commitsIn, { year: stats.lastYear.year })}
          outline
        />
      </div>

      {stats.languages.length > 0 ? (
        <div>
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.languagesUsed} <span className="normal-case tracking-normal">· {t.shareOfProjects}</span>
          </p>
          <div
            role="img"
            aria-label={fill(t.languagesAria, { list: stats.languages.map((l) => `${l.name} ${l.percent}%`).join(", ") })}
            className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-bg-elevated-2"
          >
            {stats.languages.map((l) => (
              <span
                key={l.name}
                className="block h-full"
                // Width from the unrounded share would be marginally truer, but
                // the legend shows rounded figures and the two should agree.
                style={{ flexGrow: Math.max(l.percent, 0.5), flexBasis: 0, background: l.color ?? "var(--color-text-faint)" }}
              />
            ))}
          </div>
          <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-text-muted" aria-hidden="true">
            {stats.languages.map((l) => (
              <li key={l.name} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ background: l.color ?? "var(--color-text-faint)" }}
                />
                {l.name} <span className="tabular-nums text-text-faint">{l.percent}%</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="font-mono text-[11px] text-text-faint">
        <RichText
          text={t.liveFrom}
          slots={{
            source: (
              <a
                href={`https://github.com/${login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-text"
              >
                github.com/{login}
              </a>
            ),
            date: formatDate(stats.updatedAt, locale),
          }}
        />
      </p>
    </div>
  );
}

function Unavailable({ t }: { t: GithubText }) {
  return (
    <div className="px-5 py-10 sm:px-6">
      <p className="text-sm text-text-muted">
        {t.unavailable}
      </p>
    </div>
  );
}

function Calendar({
  calendar,
  locale,
  t,
}: {
  calendar: NonNullable<Awaited<ReturnType<typeof getContributionCalendar>>>;
  locale: Locale;
  t: GithubText;
}) {
  const weeks = calendar.weeks;

  // A month label sits over the first week that contains the first day of a
  // new month, computed from the real dates so labels line up with columns.
  // A label is skipped only when it would sit within two columns of the
  // previous one, which happens at the very start of the range.
  const months: Record<number, string> = {};
  let lastMonth = -1;
  let lastLabelWeek = -10;
  weeks.forEach((week, i) => {
    const first = week[0];
    if (!first) return;
    const month = Number(first.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      if (i - lastLabelWeek >= 2) {
        months[i] = shortMonth(month, locale);
        lastLabelWeek = i;
      }
      lastMonth = month;
    }
  });

  const all = weeks.flat();
  const days = { start: all[0]?.date ?? calendar.from, levels: all.map((d) => d.level).join(""), counts: all.map((d) => d.count) };
  // Monday, Wednesday and Friday are named, as on GitHub.
  const weekdays = Array.from({ length: 7 }, (_, d) => ([1, 3, 5].includes(d) ? shortWeekday(d, locale) : ""));

  const summary = fill(t.summaryAria, {
    count: formatNumber(calendar.total, locale),
    from: formatDate(calendar.from, locale, "long"),
    to: formatDate(calendar.to, locale, "long"),
  });

  return (
    <>
      <div className="px-5 pt-5 sm:px-6 sm:pt-6">
        <HeatmapTooltip
          days={days}
          summary={summary}
          weekdays={weekdays}
          months={months}
          labels={{
            calendarAria: t.calendarAria,
            none: t.noContributions,
            contributions: t.contributions,
            noneOn: t.noContributionsOn,
            contributionsOn: t.contributionsOn,
          }}
        />
      </div>

      {/* Footer: total left, legend right. */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
        <p className="text-sm text-text-muted [&_strong]:font-semibold [&_strong]:text-text">
          <RichText text={fill(t.lastYearTotal, { count: formatNumber(calendar.total, locale) })} />
        </p>
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint" aria-hidden="true">
          <span>{t.less}</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className={cn("heat inline-block h-[11px] w-[11px] rounded-[2px]", level > 0 && `heat-${level}`)} />
          ))}
          <span>{t.more}</span>
        </p>
      </div>
    </>
  );
}
