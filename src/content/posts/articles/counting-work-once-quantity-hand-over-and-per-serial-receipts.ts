import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "counting-work-once-quantity-hand-over-and-per-serial-receipts",
  title: "Counting Work Once: Quantity Hand-Over Out, Per-Serial Receipts Back",
  description:
    "How the Router Retest & Distribution system records work handed out by quantity and work returned by serial number, keeps points on only one side so nothing is counted twice, and uses a PostgreSQL trigger with a row lock so two concurrent scans cannot over-return.",
  date: "2026-12-03",
  category: "Building Real Systems",
  tags: ["PostgreSQL", "Data Modelling", "Triggers", "Concurrency", "Operations Software", "Refurbishment"],
  contentType: "Technical Guide",
  searchIntent: "informational",
  seoTitle: "Counting Work Once: Quantity Out, Serials Back in PostgreSQL",
  relatedProjects: ["router-retest-distribution"],
  relatedPosts: [
    "derived-inventory-from-a-ledger-not-a-stored-balance",
    "one-live-record-per-router-per-session-partial-unique-index",
    "immutable-reference-data-postgres-triggers-and-hash-pinning",
  ],
  sections: [
    {
      heading: "What does the floor workflow look like?",
      body: [
        "On a router cleaning and retest line, a supervisor hands batches of routers to staff, the staff clean them, and the supervisor checks each one back in with its final category. The [Router Retest & Distribution system](/work/router-retest-distribution) records both directions, and two daily reports come from those records: cleaning achievement per person (points against a target) and sorting (how many routers were finalised, delivered and still available).",
        "The first version scanned every serial on the way out as well as on the way back. The workflow was then redesigned so that the hand-over records only a quantity per cleaning level and serial scanning starts when routers come back.",
      ],
    },
    {
      heading: "Why hand out by quantity but receive by serial?",
      body: [
        "At hand-over, what matters is how many routers of each cleaning level a person took; which individual units they were does not change anyone's work or points. At return, identity matters: each router must be registered, assigned a model, inspected, categorised, later packed and delivered exactly once.",
        "So the two directions are different records:",
        {
          type: "table",
          head: ["Record", "Granularity", "Carries points?", "Key facts"],
          rows: [
            ["Distribution", "One row per employee, level and submission", "Yes, frozen at creation", "employee, cleaning level, quantity, points per router, total points, work date"],
            ["Receipt", "One row per returned serial", "No, by design", "router, completed by, inspected by, final category, dates"],
          ],
          caption: "Work out and work back are modelled separately.",
        },
        "A supervisor can enter five routers at one level and three at another for the same person in a single submission; it is saved as one row per level, all rows together, with the points counted at once.",
      ],
    },
    {
      heading: "How does that stop points from being counted twice?",
      body: [
        "The receipt table has no points column. Cleaning achievement is calculated only from distributions, and sorting only from receipts, so no report can add the same router's points twice, however the two tables are joined later. This is a structural guarantee rather than a rule in application code that a future query could forget.",
        "The points themselves are protected the same way. The database enforces `total_points = quantity × points_per_router` with a check constraint, and an update trigger refuses any change to the employee, level, quantity, points or work date of a distribution. A wrong entry is cancelled with a reason and entered again; the cancelled row stays, stops counting, and the audit log records who did it.",
      ],
    },
    {
      heading: "How does the system know how many routers someone still holds?",
      body: [
        "Outstanding work is derived, never stored: the quantities distributed to a person (active rows only) minus the receipts they completed. A small SQL function computes it, and rows from the earlier scan-based workflow are counted in the same formula, so history from before the redesign still balances.",
        {
          type: "code",
          lang: "sql",
          code: "create function employee_outstanding(emp uuid) returns int language sql stable as $$\n  select (coalesce((select sum(quantity) from cleaning_distributions\n                    where employee_id = emp and status = 'ACTIVE'), 0)\n        - coalesce((select count(*) from router_receipts\n                    where completed_by_employee_id = emp and status = 'FINALIZED'), 0))::int\n$$;",
          caption: "Outstanding = handed out − returned (simplified: the production function also counts legacy rows).",
        },
        "A stored balance column would be faster to read, but it can drift from the rows it summarises. With a handful of supervisors and partial indexes on the active rows, the derived count is cheap, and it cannot disagree with the records. The same reasoning is behind [deriving inventory from a ledger](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) in RPOMS.",
      ],
    },
    {
      heading: "What stops two scans from returning more than was handed out?",
      body: [
        "A receipt is refused when the completing employee has nothing outstanding. Checking that in application code has a race: two supervisors scanning the last router for the same person at the same moment can both read \"one outstanding\" and both insert. The check therefore lives in a `before insert` trigger on the receipts table, and it locks the employee row first:",
        {
          type: "code",
          lang: "sql",
          code: "perform 1 from employees where id = new.completed_by_employee_id for update;\noutstanding := employee_outstanding(new.completed_by_employee_id);\nif outstanding <= 0 then\n  raise exception 'OVER_RETURN: the employee has no outstanding routers to return';\nend if;",
          caption: "Concurrent returns for the same person are serialised by the row lock.",
        },
        "The second transaction waits on the lock, then counts again after the first has committed, and is refused. The same trigger refuses a retired router and a router already in stock, which is how a duplicate scan is caught even if the browser's own duplicate check is bypassed. Every scan also carries an idempotency key with a unique constraint, so a network retry of the same scan cannot create a second receipt.",
      ],
    },
    {
      heading: "What about the data from the old workflow?",
      body: [
        "The redesign added tables and columns; it removed nothing. Rows from the scan-based workflow remain as read-only history: their points still count on their original dates and their finalised routers can still be delivered. When a router that is still open in an old assignment is received under the new workflow, the old assignment is closed and linked to the new receipt, so the router is counted once.",
        "Deletes are blocked by trigger on every table, and append-only tables block updates too. The test suite applies the redesign's migrations over existing data, which is how the core workflow changed without rewriting a historical record.",
      ],
    },
    {
      heading: "When is this split worth copying?",
      body: [
        {
          type: "list",
          items: [
            "When the identity of an item does not matter on one side of a hand-over and does on the other: record each side at the granularity it actually has.",
            "When a value such as points or money belongs to one event, put it only on that event's table, so a later join cannot double it.",
            "When an invariant spans rows (outstanding must stay non-negative), enforce it in the database with a lock on the row that represents the shared resource, not in application code that reads then writes.",
          ],
        },
        "More about the system, its scan stations and its reports is on the [project page](/work/router-retest-distribution).",
      ],
    },
  ],
  related: [{ label: "Router Retest & Distribution project", href: "/work/router-retest-distribution" }],
};
