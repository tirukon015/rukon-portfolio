import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon } from "@/components/icons";
import { HeatmapTooltip } from "@/components/heatmap-tooltip";
import { site } from "@/content/site";
import { getContributionCalendar, type ContributionDay } from "@/lib/github/contributions";
import { getGithubStats, type GithubStats } from "@/lib/github/stats";
import { cn } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The accessible name of one day: what a screen reader and the tooltip both say. */
function label(day: ContributionDay) {
  if (day.count === 0) return `No contributions on ${longDate(day.date)}`;
  return `${day.count.toLocaleString("en-US")} contribution${day.count === 1 ? "" : "s"} on ${longDate(
    day.date
  )}`;
}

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
 * labels over a 53-by-7 grid, and a footer with the total and the legend.
 * Cell size is derived from the panel width with container-query units, so
 * the whole year fits on a desktop and scrolls inside the panel on a phone.
 *
 * Accessibility: the grid is one image with a full-sentence description, the
 * total and legend are real text, and the wrapper gives keyboard users
 * arrow-key movement across days with the same per-day label pointer users
 * get on hover.
 */
export async function GithubActivity() {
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
                GitHub Activity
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

            {calendar ? <Calendar calendar={calendar} /> : <Unavailable />}
            {calendar && stats ? <Stats stats={stats} login={calendar.login} /> : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

const fmt = (n: number) => n.toLocaleString("en-US");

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
function Stats({ stats, login }: { stats: GithubStats; login: string }) {
  const updated = new Date(stats.updatedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="space-y-6 border-t border-border px-5 py-5 sm:px-6 sm:py-6">
      <p className="text-sm text-text-muted">
        Most of my work is in private company repositories. Counts include private contributions; the code stays
        private.
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Active days" value={fmt(stats.activeDays)} sub="last 12 months" />
        <StatCard
          label="Longest streak"
          value={`${fmt(stats.longestStreak)} ${stats.longestStreak === 1 ? "day" : "days"}`}
          sub="last 12 months"
        />
        <StatCard label="Languages" value={fmt(stats.languageCount)} sub="across all repos" />
        <StatCard
          label="Last year"
          value={fmt(stats.lastYear.commits)}
          sub={`commits in ${stats.lastYear.year}`}
          outline
        />
      </div>

      {stats.languages.length > 0 ? (
        <div>
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            Languages used <span className="normal-case tracking-normal">· share of projects</span>
          </p>
          <div
            role="img"
            aria-label={`Languages by share of projects: ${stats.languages
              .map((l) => `${l.name} ${l.percent}%`)
              .join(", ")}.`}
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
        Live from{" "}
        <a
          href={`https://github.com/${login}`}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-text"
        >
          github.com/{login}
        </a>{" "}
        · updated {updated}
      </p>
    </div>
  );
}

function Unavailable() {
  return (
    <div className="px-5 py-10 sm:px-6">
      <p className="text-sm text-text-muted">
        Contribution data is unavailable right now. It comes straight from GitHub and will be back
        once the connection is.
      </p>
    </div>
  );
}

function Calendar({
  calendar,
}: {
  calendar: NonNullable<Awaited<ReturnType<typeof getContributionCalendar>>>;
}) {
  const weeks = calendar.weeks;

  // A month label sits over the first week that contains the first day of a
  // new month, computed from the real dates so labels line up with columns.
  // A label is skipped only when it would sit within two columns of the
  // previous one, which happens at the very start of the range.
  const monthLabels: { week: number; name: string }[] = [];
  let lastMonth = -1;
  let lastLabelWeek = -10;
  weeks.forEach((week, i) => {
    const first = week[0];
    if (!first) return;
    const month = Number(first.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      if (i - lastLabelWeek >= 2) {
        monthLabels.push({ week: i, name: MONTHS[month] });
        lastLabelWeek = i;
      }
      lastMonth = month;
    }
  });

  const summary = `${calendar.total.toLocaleString("en-US")} contributions on GitHub between ${longDate(
    calendar.from
  )} and ${longDate(calendar.to)}.`;

  return (
    <>
      <div className="px-5 pt-5 sm:px-6 sm:pt-6">
        <HeatmapTooltip>
          {/*
            The grid sizes itself from the scroller's width: one weekday label
            column, then one column per week. `--cell` is clamped so a desktop
            fits the whole year and a phone gets readable cells that scroll.
          */}
          <div
            role="img"
            aria-label={summary}
            className="heat-grid grid"
            style={
              {
                "--weeks": weeks.length,
                gridTemplateColumns: `2rem repeat(${weeks.length}, var(--cell))`,
                gridTemplateRows: "1.1rem repeat(7, var(--cell))",
                columnGap: "var(--gap)",
                rowGap: "var(--gap)",
              } as React.CSSProperties
            }
          >
            {/* Month labels along the top. */}
            <span aria-hidden="true" />
            {weeks.map((_, i) => {
              const m = monthLabels.find((l) => l.week === i);
              return (
                <span key={`m-${i}`} aria-hidden="true" className="relative">
                  {m ? (
                    <span className="absolute left-0 top-0 whitespace-nowrap font-mono text-[10px] leading-[1.1rem] text-text-faint">
                      {m.name}
                    </span>
                  ) : null}
                </span>
              );
            })}

            {/* Seven rows: weekday label, then one cell per week. */}
            {Array.from({ length: 7 }, (_, weekday) => (
              <WeekRow key={weekday} weekday={weekday} weeks={weeks} />
            ))}
          </div>
        </HeatmapTooltip>
      </div>

      {/* Footer: total left, legend right. */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
        <p className="text-sm text-text">
          <span className="font-semibold">{calendar.total.toLocaleString("en-US")}</span>{" "}
          <span className="text-text-muted">contributions in the last year</span>
        </p>
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className={cn("heat inline-block h-[11px] w-[11px] rounded-[2px]", level > 0 && `heat-${level}`)} />
          ))}
          <span>More</span>
        </p>
      </div>
    </>
  );
}

const WEEKDAY_LABELS: Record<number, string> = { 1: "Mon", 3: "Wed", 5: "Fri" };

function WeekRow({ weekday, weeks }: { weekday: number; weeks: ContributionDay[][] }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="self-center font-mono text-[10px] leading-none text-text-faint"
      >
        {WEEKDAY_LABELS[weekday] ?? ""}
      </span>
      {weeks.map((week, i) => {
        // Weeks run Sunday to Saturday. The first and last weeks of the year can
        // be partial, so a missing day is an empty slot rather than a zero.
        const day = week.find((d) => d.weekday === weekday);
        if (!day) return <span key={`${i}-${weekday}`} aria-hidden="true" className="block" />;
        return (
          <span
            key={day.date}
            data-date={day.date}
            data-count={day.count}
            data-label={label(day)}
            className={cn(
              "heat block rounded-[2px] transition-transform duration-150 hover:scale-125",
              "data-[focused]:outline data-[focused]:outline-2 data-[focused]:outline-offset-1 data-[focused]:[outline-color:var(--heat-4)]",
              day.level > 0 && `heat-${day.level}`
            )}
          />
        );
      })}
    </>
  );
}
