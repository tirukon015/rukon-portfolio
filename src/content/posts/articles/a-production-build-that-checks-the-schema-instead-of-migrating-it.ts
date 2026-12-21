import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "a-production-build-that-checks-the-schema-instead-of-migrating-it",
  title: "A Production Build That Checks the Schema Instead of Migrating It",
  description:
    "Until December the RPOMS production build migrated the database before compiling. Now it opens one read-only transaction, checks the schema markers, and refuses to build if the database is not ready.",
  date: "2026-12-21",
  category: "Building Real Systems",
  tags: ["PostgreSQL", "Migrations", "Vercel", "Next.js", "Release Engineering", "Operations"],
  contentType: "Case Study",
  searchIntent: "problem-aware",
  seoTitle: "A Production Build That Checks the Schema, Not Migrates It",
  relatedProjects: ["rpoms"],
  relatedPosts: [
    "refusing-runtime-ddl-on-production-schema-stamps-and-a-gate",
    "why-system-maintenance-matters-after-deployment",
    "sharing-one-supabase-project-between-two-apps",
  ],
  sections: [
    {
      heading: "Should a production build run database migrations?",
      body: [
        "No. A build is something you run many times, on many machines, often without thinking about it: a preview, a retry after a flaky step, a redeploy to pick up an environment variable. A migration is something you run once, deliberately, after reading what it will change and with a backup in hand. Putting the second inside the first means every build is a chance to alter the production database, and the person who pressed deploy may not even know a migration was pending.",
        "[RPOMS](/work/rpoms), the operations system behind a live router-refurbishment line, had already stopped the application from changing its own schema at runtime; [the earlier article](/blog/refusing-runtime-ddl-on-production-schema-stamps-and-a-gate) describes the stamps that make it refuse. That refusal is safe but not free. Twice in November 2026 a production deployment went live before its migration had been applied: the application declined, page by page, to touch a schema it did not recognise, and one feature was unavailable for twenty minutes the first time and for two days the second.",
        "The fix on 21 November moved the check forward, from the first request to the build. The build command became three steps: run the release migrations, check the schema, then compile. The check was right; the first step was not. It meant a deploy could still carry schema changes into production as a side effect.",
      ],
    },
    {
      heading: "What the build does now",
      body: [
        "Since the release of 15 December 2026, the production build runs the schema gate and then the normal Next.js build, nothing else. The migration step is gone. The gate opens one connection, starts a read-only transaction, reads the table that records the schema marker of each part of the system, and compares it with the markers the code requires. If they match, the build continues. If any is missing or different, the build fails with a list of what the code requires and what the database has, and nothing is deployed.",
        "Read-only is enforced by the database, not by good intentions: inside a read-only transaction PostgreSQL rejects any write, so even a bug in the gate cannot change a row. Migrations become what they should have been all along, a separate step a person runs and approves, before the build that needs them.",
        {
          type: "callout",
          label: "Verified before release",
          text: "The build path was run against a logging PostgreSQL with the production environment flag set. The log showed one connection, from the gate, one SELECT inside a read-only transaction, and no statement from the Next.js build. Row counts and the schema were identical before and after.",
        },
      ],
    },
    {
      heading: "What does a read-only schema gate check?",
      body: [
        "Only whether the database has caught up with the code. It does not inspect data, does not compare every column and does not try to repair anything. Each part of RPOMS that owns tables records a short version marker when its schema is created or migrated, and the code carries the marker it expects. The gate compares the two lists. A marker that is missing or different in the database means the database and the code disagree, usually because a migration has not been run, and that is the one thing a build can usefully refuse on. A database that cannot be reached is refused too: a production build that cannot be checked is not built.",
        "Keeping the check that narrow is deliberate. A gate that tried to diff the whole schema would be slow, fragile and tempted to fix what it found. One query against one small table is fast enough to run on every production build and simple enough to trust.",
      ],
    },
    {
      heading: "The order of a release",
      body: [
        "The gate makes the order of a release explicit, and the build enforces it.",
        {
          type: "list",
          ordered: true,
          items: [
            "Migrations are written as files, reviewed and tried on staging.",
            "A person runs them on production, with a backup, and records it.",
            "The production build runs, the gate finds the database current, and the new version deploys.",
          ],
        },
        "If step two is forgotten, step three stops on its own, before any traffic reaches code that expects tables that are not there. Before this change, forgetting step two would have been silently corrected by the build, which is exactly the kind of correction that should need a person.",
      ],
    },
    {
      heading: "The rest of the release",
      body: [
        "The same release made the Inventory Balance breakdowns on the dashboard work on touch screens: hover still opens them on a desktop, a press pins one open, and a second press, a press outside or Escape closes it. All four cards now open on a phone, and below 1024 pixels the breakdown opens under its own card instead of being clipped by it on iPhone Safari. It also updated three dependencies flagged by the dependency audit.",
        "The full suite passed before the merge: 3,692 tests passing, 131 skipped, across 287 test files. The release changed no database schema, API or backend behaviour, which is the point: the safest release is the one whose effect on production is exactly what it says.",
      ],
    },
  ],
};
