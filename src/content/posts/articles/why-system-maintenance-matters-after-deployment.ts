import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "why-system-maintenance-matters-after-deployment",
    title: "Why System Maintenance Matters After Deployment",
    description:
      "Shipping an operational system is the start of the work, not the end. What ongoing maintenance actually involves.",
    date: "2026-07-14",
    updated: "2026-12-08",
    category: "Full-Stack Development",
    tags: ["Software Engineering", "Maintenance"],
    contentType: "Experience-led",
    searchIntent: "informational",
    relatedProjects: ["rpoms"],
    relatedPosts: ["what-an-it-systems-role-actually-involves"],
    sections: [
      {
        heading: "What is system maintenance after deployment?",
        body: [
          "System maintenance is everything that keeps a live, in-use system correct and useful after its first deployment: fixing what breaks, adjusting to new requirements, protecting the data, and documenting what changed.",
        ],
      },
      {
        heading: "Why does system maintenance matter after deployment?",
        body: [
          "An operational system doesn't get to be finished. The business it supports keeps changing (new product variants, new rules, new edge cases), and the software has to keep up or it starts costing the operation instead of helping it.",
        ],
      },
      {
        heading: "How this works in RPOMS",
        body: [
          "RPOMS has gone through multiple rounds of changes after its first release: new modules, a rewritten sign-in flow, documentation that didn't exist yet, security notes recorded honestly rather than quietly fixed and forgotten. That's normal for software that's actually in daily use.",
          "By 27 November 2026 the production branch held 779 commits, with releases on 4, 6, 7, 21, 23 and 27 November alone. Each release records what it contains, how it was verified and the deployment to roll back to.",
        ],
      },
      {
        heading: "What does maintenance actually consist of?",
        body: [
          "Maintenance consists of audits and their remediation, incident response, keeping environments safe, proving that backups restore, and growing the test suite. On RPOMS it has meant those five kinds of work, none of which is adding a feature.",
          {
            type: "list",
            items: [
              "Audits and remediation. Two read-only audits of the codebase, the first of which recorded 44 findings, six of them rated P0. The process is in [Working Through a 44-Finding Code Audit](/blog/remediating-a-code-audit-with-p0-findings).",
              "Incident response. For about six minutes the admin panel showed an error page. The cause was connection-pool exhaustion, not the code, and it was written up as an incident: [When the Supabase Session Pooler Ran Out](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
              "Environment safety. Every preview deployment had been configured with the production database. A guard now makes a preview refuse it, and since October 2026 staging runs on its own database. See [Stopping Vercel Preview Deployments From Touching the Production Database](/blog/stop-vercel-preview-deployments-using-production-database).",
              "Backups that have been restored, not just taken. In November 2026 a full production dump was restored to an isolated copy and verified.",
              "Tests that grow with the system: 958 in the September 2026 baseline, 3,666 passing in CI by 30 November 2026.",
            ],
          },
        ],
      },
      {
        heading: "What should a release record contain?",
        body: [
          "Each RPOMS release records what it contains, how it was verified and the deployment to roll back to. The September release followed a written plan listing the additive schema steps a first cold start runs, the release order and the rollback. The 20 October handover listed the five schema-only migrations production needed, in order, each with a rollback block.",
          "A release also has to prove it deleted nothing. A data-preservation check compares every table's row count before and after, described in [Proving a Release Deleted Nothing](/blog/data-preservation-check-before-production-release).",
        ],
      },
      {
        heading: "Why keep a list of known limitations?",
        body: [
          "Because the alternative is rediscovering them during an incident. The RPOMS case study lists its open limitations publicly, for example that the login throttle is per server instance and that some programme-wide baselines are still constants in code. A limitation that is written down can be scheduled. One that is only remembered gets lost when the person who remembers it is busy.",
        ],
      },
      {
        heading: "How should a team plan for maintenance?",
        body: [
          "Keep a real changelog. Knowing what changed and why matters as much as the change itself.",
          "Treat a documented gap or known issue as more valuable than a silently patched one. Silent fixes lose the lesson.",
          "Budget time for maintenance from the start. It's not a sign something went wrong.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "A system that's still being maintained a year after launch isn't a system with problems. It's a system that's still in use.",
        ],
      },
    ],
    related: [{ label: "RPOMS case study", href: "/work/rpoms" }],
  };
