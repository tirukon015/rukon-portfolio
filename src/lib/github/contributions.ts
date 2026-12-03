/**
 * The GitHub contribution calendar, fetched on the server.
 *
 * One source: GitHub's GraphQL API, authenticated with `GITHUB_TOKEN`. The
 * query reads the token owner's own calendar (`viewer`), which is what makes
 * private contribution activity part of the total when the profile setting
 * to show it is on. Only the calendar is requested: login, dates, counts,
 * levels and weekdays. No repository, commit or event data is ever asked
 * for, so none can leak.
 *
 * The token, the request, the timeout and the soft-failure logging live in
 * `./graphql.ts`, shared with the stats query; the token never reaches this
 * module.
 *
 * The request is cached by Next for an hour, so the homepage makes at most
 * one GitHub request per hour per deployment rather than one per visitor.
 * Everything fails soft: any failure returns `null`, and the section shows an
 * unavailable state rather than invented data.
 */

import "server-only";
import { githubGraphql } from "./graphql";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type ContributionDay = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  count: number;
  level: ContributionLevel;
  /** 0 = Sunday, as GitHub reports it. */
  weekday: number;
};

export type ContributionCalendar = {
  /** The authenticated account, as GitHub reports it. */
  login: string;
  total: number;
  /** Oldest week first. Each week is up to seven days, Sunday first. */
  weeks: ContributionDay[][];
  from: string;
  to: string;
};

/** Seconds. One request an hour is plenty for a calendar that changes daily. */
export const CONTRIBUTIONS_REVALIDATE = 60 * 60;

const QUERY = `
  query ContributionCalendar {
    viewer {
      login
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              weekday
            }
          }
        }
      }
    }
  }
`;

type CalendarData = {
  viewer?: {
      login?: string;
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel:
                | "NONE"
                | "FIRST_QUARTILE"
                | "SECOND_QUARTILE"
                | "THIRD_QUARTILE"
                | "FOURTH_QUARTILE";
              weekday: number;
            }[];
          }[];
        };
      } | null;
  } | null;
};

const LEVEL_BY_NAME: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchCalendar(): Promise<ContributionCalendar | null> {
  const result = await githubGraphql<CalendarData>(QUERY, {}, {
    revalidate: CONTRIBUTIONS_REVALIDATE,
    tags: ["github-contributions"],
    label: "contribution calendar",
  });
  const viewer = result?.data.viewer;
  const calendar = viewer?.contributionsCollection?.contributionCalendar;
  if (!viewer?.login || !calendar) {
    if (result) console.error("GitHub GraphQL returned no calendar.");
    return null;
  }

  const weeks = calendar.weeks.map((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVEL_BY_NAME[day.contributionLevel] ?? 0,
      weekday: day.weekday,
    }))
  );

  const days = weeks.flat();
  if (days.length === 0) return null;

  return {
    login: viewer.login,
    total: calendar.totalContributions,
    weeks,
    from: days[0].date,
    to: days[days.length - 1].date,
  };
}

/**
 * The sanitised calendar for the authenticated account, or `null`.
 *
 * What comes back is exactly the shape above: login, total, and weeks of
 * dates, counts, levels and weekdays. Nothing about repositories, commits,
 * events or the request itself is included, and the token never leaves this
 * module.
 */
export async function getContributionCalendar(): Promise<ContributionCalendar | null> {
  return fetchCalendar();
}
