/**
 * GitHub summary figures for the activity section, fetched on the server.
 *
 * Two kinds of figure, from two sources:
 *
 * - Active days and longest streak are counted from the contribution calendar
 *   the section already renders (`./contributions.ts`), so they always agree
 *   with the heatmap directly above them. No extra request.
 * - Last year's commits and the language mix come from one GraphQL query here,
 *   cached for 24 hours. "Last year" is the previous calendar year, worked out
 *   at render time, so it moves on by itself on 1 January.
 *
 * The language mix counts every repository once. A repository's vote is
 * split across its languages by their share of that repository's code, and
 * the votes are added up. Summing raw bytes instead let a single repository
 * with very large files (a static site's HTML, say) outweigh every other
 * project put together, which described file sizes rather than the work.
 *
 * Only aggregate numbers leave this module: a commit count, and language
 * names, GitHub's colours and shares of projects. Repository names, URLs and
 * visibility are never requested. Languages of private repositories are only
 * visible when the token has the `repo` scope (or fine-grained read access
 * to those repositories); without it the mix covers what the token can see.
 *
 * Any failure returns `null` and the section leaves the block out.
 */

import "server-only";
import { githubGraphql, type GraphQLResult } from "./graphql";
import type { ContributionCalendar } from "./contributions";

/** Seconds. Commit totals for a finished year and language mix change slowly. */
export const STATS_REVALIDATE = 60 * 60 * 24;

/** Repositories per page, and the most pages read (500 repositories). */
const PAGE_SIZE = 100;
const MAX_PAGES = 5;

/** Bars show the five largest languages; the rest are folded into "Other". */
const TOP_LANGUAGES = 5;

export type LanguageShare = {
  name: string;
  /** GitHub's colour for the language, or `null` (the UI picks a neutral). */
  color: string | null;
  /** Share of the repositories counted (each one weighted equally), 0–100, rounded. */
  percent: number;
};

export type GithubStats = {
  activeDays: number;
  longestStreak: number;
  languageCount: number;
  languages: LanguageShare[];
  lastYear: { year: number; commits: number };
  /** When GitHub answered the stats query, ISO. */
  updatedAt: string;
};

const QUERY = `
  query GithubStats($from: DateTime!, $to: DateTime!, $after: String, $withYear: Boolean!) {
    viewer {
      lastYear: contributionsCollection(from: $from, to: $to) @include(if: $withYear) {
        totalCommitContributions
      }
      repositories(
        first: ${PAGE_SIZE}
        after: $after
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
        isFork: false
      ) {
        pageInfo { hasNextPage endCursor }
        nodes {
          languages(first: 100, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name color } }
          }
        }
      }
    }
  }
`;

type StatsData = {
  viewer?: {
    lastYear?: { totalCommitContributions: number } | null;
    repositories?: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: ({
        languages?: { edges: { size: number; node: { name: string; color: string | null } }[] } | null;
      } | null)[];
    } | null;
  } | null;
};

type RepositoryPage = NonNullable<NonNullable<StatsData["viewer"]>["repositories"]>;

/** Days with at least one contribution, and the longest unbroken run of them. */
export function activitySummary(calendar: ContributionCalendar) {
  let activeDays = 0;
  let run = 0;
  let longestStreak = 0;
  for (const day of calendar.weeks.flat()) {
    if (day.count > 0) {
      activeDays++;
      run++;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 0;
    }
  }
  return { activeDays, longestStreak };
}

/**
 * Per-language weights (see `addRepository`), to the top five plus "Other".
 *
 * Percentages are rounded for display; a language that rounds to 0 is kept
 * (it still has a sliver in the bar). "Other" appears only if something is
 * left over.
 */
export function languageShares(
  totals: Map<string, { size: number; color: string | null }>
): LanguageShare[] {
  const sum = [...totals.values()].reduce((a, t) => a + t.size, 0);
  if (sum === 0) return [];
  const sorted = [...totals.entries()]
    .map(([name, t]) => ({ name, color: t.color, share: (t.size / sum) * 100 }))
    .sort((a, b) => b.share - a.share);
  const top = sorted.slice(0, TOP_LANGUAGES);
  const rest = sorted.slice(TOP_LANGUAGES).reduce((a, l) => a + l.share, 0);
  const shares = top.map((l) => ({ name: l.name, color: l.color, percent: Math.round(l.share) }));
  if (rest > 0) shares.push({ name: "Other", color: null, percent: Math.round(rest) });
  return shares;
}

/**
 * Add one repository to the running totals as a single vote, split across
 * its languages by their share of the repository's bytes. An empty
 * repository adds nothing.
 */
export function addRepository(
  totals: Map<string, { size: number; color: string | null }>,
  languages: { size: number; node: { name: string; color: string | null } }[]
) {
  const bytes = languages.reduce((a, e) => a + e.size, 0);
  if (bytes === 0) return;
  for (const edge of languages) {
    const current = totals.get(edge.node.name) ?? { size: 0, color: edge.node.color };
    current.size += edge.size / bytes;
    totals.set(edge.node.name, current);
  }
}

/** The previous calendar year, in UTC. 2025 during 2026, 2026 from 1 Jan 2027. */
export function previousYear(now = new Date()) {
  return now.getUTCFullYear() - 1;
}

/**
 * Summary figures for the token owner, or `null` if the stats query fails.
 * Takes the already-fetched calendar for the day-based figures.
 */
export async function getGithubStats(calendar: ContributionCalendar): Promise<GithubStats | null> {
  const year = previousYear();
  const variables = {
    from: `${year}-01-01T00:00:00Z`,
    to: `${year}-12-31T23:59:59Z`,
  };

  const totals = new Map<string, { size: number; color: string | null }>();
  let commits: number | null = null;
  let updatedAt: string | null = null;
  let after: string | null = null;

  for (let page = 0; page < MAX_PAGES; page++) {
    const result: GraphQLResult<StatsData> | null = await githubGraphql<StatsData>(
      QUERY,
      { ...variables, after, withYear: page === 0 },
      { revalidate: STATS_REVALIDATE, tags: ["github-stats"], label: "GitHub stats" }
    );
    const repositories: RepositoryPage | null | undefined = result?.data.viewer?.repositories;
    if (!result || !repositories) {
      // The first page carries the commit count; without it there is no block.
      // A later page failing leaves the languages counted so far, which would
      // under-report, so that is treated as a failure too.
      return null;
    }

    if (page === 0) {
      updatedAt = result.fetchedAt;
      commits = result.data.viewer?.lastYear?.totalCommitContributions ?? null;
      if (commits === null) return null;
    }

    for (const repo of repositories.nodes) addRepository(totals, repo?.languages?.edges ?? []);

    if (!repositories.pageInfo.hasNextPage) break;
    after = repositories.pageInfo.endCursor;
  }

  if (commits === null || updatedAt === null) return null;

  return {
    ...activitySummary(calendar),
    languageCount: totals.size,
    languages: languageShares(totals),
    lastYear: { year, commits },
    updatedAt,
  };
}
