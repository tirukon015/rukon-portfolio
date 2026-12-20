/**
 * Public repositories for the GitHub directory and the homepage summary.
 *
 * Read on the server and cached for six hours. Only repositories GitHub
 * reports as public are ever requested (`privacy: PUBLIC`, or the public REST
 * listing), so a private repository's name, description or language cannot
 * reach a page. The one figure about private work is the total repository
 * count, a number, which the authenticated query can see.
 *
 * Order of sources: the GraphQL API with the server's token; if that fails or
 * no token is configured, the unauthenticated REST listing (public data only,
 * also cached). Any failure returns `null` and the pages say GitHub could not
 * be reached rather than showing anything invented.
 *
 * Company repositories are mapped to neutral entries by `content/repositories`
 * before anything leaves this module.
 */

import "server-only";
import { site } from "@/content/site";
import { COMPANY_PATTERN, repositoryOverrides } from "@/content/repositories";
import { getPublicSlug } from "@/lib/confidentiality/registry";
import { githubGraphql, type GraphQLResult } from "./graphql";

/** Seconds. Repositories change a few times a day at most. */
export const REPOSITORIES_REVALIDATE = 60 * 60 * 6;

export type PublicRepository = {
  /** Stable key for lists; the GitHub name, or a neutral id when withheld. */
  key: string;
  /** What the page shows as the repository's name. */
  title: string;
  description: string | null;
  language: { name: string; color: string | null } | null;
  topics: string[];
  stars: number;
  forks: number;
  archived: boolean;
  fork: boolean;
  /** ISO date of the last push. */
  pushedAt: string;
  /** GitHub address, or null when the repository's name is withheld. */
  url: string | null;
  /** Public case-study path (without language), when the work has one. */
  caseStudy: string | null;
  withheld: boolean;
};

export type RepositoryOverview = {
  repositories: PublicRepository[];
  /** All repositories the account owns, public and private, when known. */
  total: number | null;
  publicCount: number;
  stars: number;
  forks: number;
  fetchedAt: string;
};

type RawRepository = {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  archived: boolean;
  fork: boolean;
  pushedAt: string;
  language: { name: string; color: string | null } | null;
  topics: string[];
};

const QUERY = `
query ($login: String!, $after: String) {
  user(login: $login) {
    all: repositories(ownerAffiliations: OWNER) { totalCount }
    repositories(first: 100, after: $after, ownerAffiliations: OWNER, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes {
        name description url stargazerCount forkCount isArchived isFork isPrivate pushedAt
        primaryLanguage { name color }
        repositoryTopics(first: 8) { nodes { topic { name } } }
      }
    }
  }
}`;

type GraphNode = {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  isArchived: boolean;
  isFork: boolean;
  isPrivate: boolean;
  pushedAt: string;
  primaryLanguage: { name: string; color: string | null } | null;
  repositoryTopics: { nodes: { topic: { name: string } }[] };
};

type GraphData = {
  user: {
    all: { totalCount: number };
    repositories: { totalCount: number; pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: GraphNode[] };
  } | null;
};

async function fromGraphql(): Promise<{ raw: RawRepository[]; total: number; fetchedAt: string } | null> {
  const raw: RawRepository[] = [];
  let after: string | null = null;
  let total = 0;
  let fetchedAt = new Date().toISOString();
  for (let page = 0; page < 5; page++) {
    const result: GraphQLResult<GraphData> | null = await githubGraphql<GraphData>(
      QUERY,
      { login: site.githubLogin, after },
      { revalidate: REPOSITORIES_REVALIDATE, tags: ["github-repositories"], label: "public repositories" }
    );
    const user: GraphData["user"] | undefined = result?.data.user;
    if (!result || !user) return null;
    fetchedAt = result.fetchedAt;
    total = user.all.totalCount;
    for (const n of user.repositories.nodes) {
      if (n.isPrivate) continue;
      raw.push({
        name: n.name,
        description: n.description,
        url: n.url,
        stars: n.stargazerCount,
        forks: n.forkCount,
        archived: n.isArchived,
        fork: n.isFork,
        pushedAt: n.pushedAt,
        language: n.primaryLanguage,
        topics: n.repositoryTopics.nodes.map((t) => t.topic.name),
      });
    }
    if (!user.repositories.pageInfo.hasNextPage) break;
    after = user.repositories.pageInfo.endCursor;
  }
  return { raw, total, fetchedAt };
}

type RestRepository = {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  archived: boolean;
  fork: boolean;
  private: boolean;
  pushed_at: string;
  language: string | null;
  topics?: string[];
};

async function fromRest(): Promise<{ raw: RawRepository[]; fetchedAt: string } | null> {
  try {
    const raw: RawRepository[] = [];
    let fetchedAt = new Date().toISOString();
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(
        `https://api.github.com/users/${site.githubLogin}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
        {
          headers: { Accept: "application/vnd.github+json", "User-Agent": "rukon.dev" },
          next: { revalidate: REPOSITORIES_REVALIDATE, tags: ["github-repositories"] },
        }
      );
      if (!res.ok) {
        console.error(`GitHub REST (public repositories) responded ${res.status}.`);
        return null;
      }
      const date = res.headers.get("date");
      if (date && !Number.isNaN(Date.parse(date))) fetchedAt = new Date(date).toISOString();
      const list = (await res.json()) as RestRepository[];
      for (const r of list) {
        if (r.private) continue;
        raw.push({
          name: r.name,
          description: r.description,
          url: r.html_url,
          stars: r.stargazers_count,
          forks: r.forks_count,
          archived: r.archived,
          fork: r.fork,
          pushedAt: r.pushed_at,
          language: r.language ? { name: r.language, color: null } : null,
          topics: r.topics ?? [],
        });
      }
      if (list.length < 100) break;
    }
    return { raw, fetchedAt };
  } catch (error) {
    console.error("GitHub REST (public repositories) failed:", error instanceof Error ? error.message : "unknown error");
    return null;
  }
}

/** A raw repository as the page may show it: company names never pass. */
export function present(r: RawRepository, index: number): PublicRepository {
  const override = repositoryOverrides[r.name.toLowerCase()];
  const company = COMPANY_PATTERN.test(r.name) || COMPANY_PATTERN.test(r.description ?? "");
  const withheld = override ? override.withhold : company;
  const caseStudy = override?.projectSlug ? `/work/${getPublicSlug(override.projectSlug)}` : null;
  return {
    key: withheld ? `withheld-${index}` : r.name,
    title: override?.title ?? (withheld ? "Company repository" : r.name),
    description: override?.description ?? (withheld ? null : r.description),
    language: r.language,
    topics: withheld ? [] : r.topics.filter((t) => !COMPANY_PATTERN.test(t)),
    stars: r.stars,
    forks: r.forks,
    archived: r.archived,
    fork: r.fork,
    pushedAt: r.pushedAt,
    url: withheld ? null : r.url,
    caseStudy,
    withheld,
  };
}

/** Public repositories with totals, or `null` when GitHub could not be read. */
export async function getRepositoryOverview(): Promise<RepositoryOverview | null> {
  const graph = await fromGraphql();
  const source = graph ?? (await fromRest());
  if (!source) return null;

  // One entry per repository, whatever the source returned.
  const seen = new Set<string>();
  const unique = source.raw.filter((r) => (seen.has(r.name) ? false : (seen.add(r.name), true)));
  const repositories = unique.map(present);
  return {
    repositories,
    total: graph ? graph.total : null,
    publicCount: repositories.length,
    stars: repositories.reduce((n, r) => n + r.stars, 0),
    forks: repositories.reduce((n, r) => n + r.forks, 0),
    fetchedAt: source.fetchedAt,
  };
}
