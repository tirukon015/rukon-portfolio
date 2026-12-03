import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "postgres-js-pipelining-supabase-transaction-pooler-hang",
  title: "Pages That Hung for 300 Seconds: postgres.js Pipelining Through Supabase's Transaction Pooler",
  description:
    "A production postmortem from the Router Retest & Distribution system: why some Next.js pages on Vercel never finished loading while identical requests answered in under a second, how postgres.js query pipelining through Supabase's transaction-mode pooler caused it, and the three bounds that now stop any database wait from running to the platform timeout.",
  date: "2026-12-03",
  category: "Building Real Systems",
  tags: ["PostgreSQL", "postgres.js", "Supabase", "Supavisor", "Vercel", "Next.js", "Incident Postmortem"],
  contentType: "Case Study",
  searchIntent: "problem-aware",
  seoTitle: "postgres.js Pipelining Hangs Behind Supabase's Transaction Pooler",
  relatedProjects: ["router-retest-distribution"],
  relatedPosts: [
    "supabase-connection-pool-exhaustion-supavisor-production",
    "promise-race-timeout-leaks-postgres-connections",
    "supabase-session-pooler-emaxconnsession-postmortem",
  ],
  sections: [
    {
      heading: "What happened?",
      body: [
        "The [Router Retest & Distribution system](/work/router-retest-distribution) is a Next.js application on Vercel that talks to its own PostgreSQL database on Supabase through postgres.js. Minutes after the first production login, the dashboard showed its loading skeletons and never resolved.",
        "The request log for the next two minutes held seven requests that ended with \"Task timed out after 300 seconds\": three dashboard loads, two distribution pages, the account page and two requests to the login page itself. In the same minute, other requests to the same pages returned 200 in well under a second, and the health endpoint, which runs a real query, kept answering in 4 ms.",
        {
          type: "callout",
          label: "The short answer",
          text: "postgres.js pipelines queries on a busy connection by default, and Supabase's transaction-mode pooler does not support pipelining. A pipelined connection could be left waiting for a message that never arrived; postgres.js has no query timeout, so every request that drew that connection waited until Vercel killed the function at 300 seconds.",
        },
      ],
    },
    {
      heading: "What was ruled out first?",
      body: [
        "Each obvious explanation was checked against evidence before it was dropped:",
        {
          type: "table",
          head: ["Hypothesis", "Evidence against it"],
          rows: [
            ["Slow or unindexed queries", "The database held one user and no operational rows; the same pages answered in under a second in the same minute."],
            ["Missing database permissions", "No permission error anywhere; the application role ran every page."],
            ["A transaction borrowing a second pool connection", "Every transaction callback used its own transaction handle; 24 concurrent authenticated page loads against a 5-connection pool on plain local PostgreSQL all returned 200."],
            ["Region or environment mismatch", "Every function ran in the database's region with the same connection string."],
            ["A client-side loop or error", "No console errors; the server-rendered stream simply never finished."],
          ],
          caption: "Hypotheses eliminated before the root cause was found.",
        },
      ],
    },
    {
      heading: "Why does pipelining break behind a transaction pooler?",
      body: [
        "The dashboard issues six queries in parallel, its overview nine more and the layout two. With a pool of five connections, the surplus queued inside postgres.js, and postgres.js sends queued queries pipelined on connections that are still busy, up to 100 per connection by default. One instance rendered 24 pages in a single second during the post-login prefetch, all through one five-connection pool.",
        "Supabase's transaction-mode pooler (Supavisor, port 6543) hands a server connection to a client only for the length of a transaction, and Supabase's own postgres.js documentation warns that pipelining combined with transaction mode can hang queries or return mismatched rows. It also notes there is no working switch to turn pipelining off: `max_pipeline: 0` breaks transactions.",
        "The database log confirmed the stuck state. Exactly 300 seconds after a hung page request began, PostgreSQL logged an unexpected end of file on a client connection with an open transaction: the moment Vercel ended the function and its socket closed.",
        {
          type: "flow",
          steps: [
            "Prefetch burst: many parallel queries on one instance",
            "postgres.js pipelines queued queries on busy connections",
            "Transaction pooler mis-sequences the pipelined messages",
            "A backend waits for a message that never comes",
            "No query timeout: every request on that connection waits 300 s",
          ],
          caption: "How one stuck connection became seven timed-out requests.",
        },
      ],
    },
    {
      heading: "How was the cause confirmed rather than assumed?",
      body: [
        "A controlled test on production after warming one instance: 30 concurrent health requests, each a single `select 1`. Twenty-eight answered in under half a second, one took 3.9 seconds and one 14.1 seconds, on the instance serving three requests at once. A trivial query only stalled when queries queued on the shared pool, which is the pipelining path. Sequential requests, requests after ten idle minutes (six probes, 0.16 to 0.44 seconds) and the same load against plain local PostgreSQL never stalled.",
      ],
    },
    {
      heading: "What was the fix?",
      body: [
        "The configuration change came first: the application now connects through Supabase's session-mode pooler, where each client owns a server connection for the life of the connection, so pipelining and prepared statements work. Session mode caps concurrent clients at the pool size of the database's compute tier, 15 here, so the per-instance pool went down to three. That leaves room for five instances, above the roughly three observed under 30 concurrent requests.",
        "The code change makes sure no future failure of this shape can wait for the platform limit:",
        {
          type: "list",
          items: [
            "A watchdog races every awaited query against a timeout (15 seconds by default, 30 for a transaction). On timeout the request fails with a clear `DB_TIMEOUT` error and a \"please try again\" page instead of an endless skeleton.",
            "The same timeout recycles the pool: the shared pool is dropped, closed in the background, and the next request opens fresh connections, so a dead connection is never handed out again. No cancel request is sent, because postgres.js documents cancellation as unreliable and the pool is being replaced anyway.",
            "Connection lifecycle on Vercel: a 10-second idle timeout and a 10-minute maximum lifetime, and after a query settles the instance is kept alive with Next.js `after()` until idle connections have closed. A pooled socket left open while a Fluid Compute instance is paused is dead on resume; this is what Vercel's `attachDatabasePool` does for `pg`, which does not support postgres.js.",
            "A platform backstop: `maxDuration = 60` on every page and route handler, so nothing can run for 300 seconds even if the watchdog misses a case.",
          ],
        },
        "No schema, privilege, Row Level Security or data change was involved.",
      ],
    },
    {
      heading: "How is the watchdog implemented in postgres.js?",
      body: [
        "postgres.js queries are lazy: nothing runs until the query is awaited, and query fragments are never awaited on their own. The watchdog wraps the `sql` function in a `Proxy`, replaces `then` on each returned query, and starts the timer only when the query is actually awaited, so fragments and helpers such as `sql.json` pass through untouched and real database errors surface unchanged.",
        {
          type: "code",
          lang: "ts",
          code: "function race<T>(p: Promise<T>, ms: number, onTimeout: () => void): Promise<T> {\n  let timer: ReturnType<typeof setTimeout> | undefined;\n  const limit = new Promise<never>((_, reject) => {\n    timer = setTimeout(() => {\n      onTimeout(); // drop and replace the pool\n      reject(new AppError(\"DB_TIMEOUT\", \"The database did not answer in time. Please try again.\"));\n    }, ms);\n  });\n  return Promise.race([p, limit]).finally(() => clearTimeout(timer));\n}",
          caption: "The core of the watchdog: a timer that always clears, and a pool recycle on expiry.",
        },
        "Clearing the timer in `finally` matters: a timeout that is never cleared keeps the event loop busy after the query has already answered. A separate article covers [what a `Promise.race` timeout does not do](/blog/promise-race-timeout-leaks-postgres-connections): it stops the wait, not the query, which is why the pool is recycled rather than reused.",
      ],
    },
    {
      heading: "How was the fix verified?",
      body: [
        "A new integration test runs against a real embedded PostgreSQL: fast queries, fragments and helpers behave as before, `pg_sleep(2)` under a short timeout fails with `DB_TIMEOUT` in under 1.5 seconds, transactions are bounded, and genuine errors pass through unchanged. The full suite, 163 tests, passed with lint, typecheck and a production build.",
        "On production after deployment, ten concurrent health requests all succeeded with database latency between 88 and 134 ms, protected pages redirected to the login page immediately, and no request on any route reached the 300-second timeout.",
      ],
    },
    {
      heading: "What should you check if you use postgres.js with Supabase?",
      body: [
        {
          type: "list",
          items: [
            "Which pooler mode the connection string uses. Transaction mode (port 6543) and postgres.js pipelining do not mix; session mode (port 5432) or a direct connection does.",
            "Whether any database wait is bounded. postgres.js has `connect_timeout` but no query timeout, so a hung query waits as long as the host allows.",
            "Whether a timed-out connection can be handed out again. Stopping the wait is not enough if the same socket stays in the pool.",
            "What the platform's own maximum is, and whether a lower `maxDuration` would turn an invisible five-minute hang into a visible one-minute error.",
          ],
        },
        "The related RPOMS incident, where the same pooler ran out of connections under a shift change, is written up in [Connection-Pool Exhaustion Under Serverless Scale](/blog/supabase-connection-pool-exhaustion-supavisor-production).",
      ],
    },
  ],
  related: [
    { label: "Router Retest & Distribution project", href: "/work/router-retest-distribution" },
    { label: "RPOMS case study", href: "/work/rpoms" },
  ],
};
