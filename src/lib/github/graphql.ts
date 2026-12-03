import "server-only";

/**
 * The one place the site talks to GitHub's GraphQL API.
 *
 * `GITHUB_TOKEN` is read here and nowhere else, and it never leaves this
 * module. Callers pass a query, its variables and a cache lifetime, and get
 * back the `data` object plus the time GitHub answered, or `null`.
 *
 * Everything fails soft: a missing token, a bad token, a rate limit, a slow
 * answer or a reply without data all return `null`. Log lines
 * carry a status code or GitHub's error message, never the token and never a
 * response body.
 */

/**
 * Milliseconds. Applied with a race rather than an AbortSignal, because
 * passing a signal to `fetch` opts the request out of Next's data cache.
 * On timeout the caller gets `null` for this render; the fetch itself is left
 * to finish and populate the cache for the next one.
 */
const REQUEST_TIMEOUT_MS = 8000;

export type GraphQLResult<T> = {
  data: T;
  /** When GitHub produced this answer (from its `Date` header), ISO. Survives Next's data cache. */
  fetchedAt: string;
};

type Options = {
  /** Seconds Next may serve the cached answer before refetching. */
  revalidate: number;
  tags?: string[];
  /** Names the caller in log lines, e.g. "contribution calendar". */
  label: string;
};

function withTimeout<T>(work: Promise<T>, label: string): Promise<T | null> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      console.error(`GitHub GraphQL (${label}) did not answer within ${REQUEST_TIMEOUT_MS} ms.`);
      resolve(null);
    }, REQUEST_TIMEOUT_MS);
    work.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        console.error(
          `GitHub GraphQL (${label}) request failed:`,
          error instanceof Error ? error.message : "unknown error"
        );
        resolve(null);
      }
    );
  });
}

async function request<T>(
  token: string,
  query: string,
  variables: Record<string, unknown>,
  { revalidate, tags, label }: Options
): Promise<GraphQLResult<T> | null> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "rukon.dev",
    },
    body: JSON.stringify({ query, variables }),
    // No abort signal: passing one opts the request out of Next's data cache,
    // which would turn one request per lifetime into one per render.
    next: { revalidate, tags },
  });

  if (!res.ok) {
    // 401 is a bad token, 403 is usually a rate limit. Neither message is
    // shown to a visitor, and the body is not logged.
    console.error(`GitHub GraphQL (${label}) responded ${res.status}.`);
    return null;
  }

  const json = (await res.json()) as { data?: T | null; errors?: { message: string }[] };
  // GraphQL can answer with partial data plus errors (an organisation behind
  // SAML SSO hides its repositories, for example). Partial data is still
  // real data, so it is returned and each caller checks the shape it needs.
  if (json.errors?.length) {
    console.error(`GitHub GraphQL (${label}) reported:`, json.errors[0].message);
  }
  if (!json.data) return null;

  const date = res.headers.get("date");
  const fetchedAt = date && !Number.isNaN(Date.parse(date)) ? new Date(date).toISOString() : new Date().toISOString();
  return { data: json.data, fetchedAt };
}

/** Run one GraphQL query as the token owner, or `null` on any failure. */
export async function githubGraphql<T>(
  query: string,
  variables: Record<string, unknown>,
  options: Options
): Promise<GraphQLResult<T> | null> {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    console.error(`GITHUB_TOKEN is not configured; the ${options.label} is unavailable.`);
    return null;
  }
  return withTimeout(request<T>(token, query, variables, options), options.label);
}
