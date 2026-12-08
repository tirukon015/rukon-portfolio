import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "how-admin-panels-help-manage-operational-data",
    title: "How Admin Panels Help Manage Operational Data",
    description:
      "What a well-designed admin panel actually needs to do for a production or operations system, beyond CRUD screens.",
    date: "2026-06-23",
    updated: "2026-12-08",
    category: "Building Real Systems",
    tags: ["Admin Systems", "Software Engineering", "Data"],
    contentType: "Technical Guide",
    searchIntent: "informational",
    relatedProjects: ["rpoms"],
    relatedPosts: ["why-internal-software-needs-good-ux", "reporting-from-operational-data"],
    sections: [
      {
        heading: "What is an admin panel for operational data?",
        body: [
          "An admin panel for an operational system is the interface staff use to enter, correct, and review the data a physical process produces: reports, registries, stock, deliveries. It is where the rules of the operation are enforced, so it decides whether the data can be trusted later.",
        ],
      },
      {
        heading: "Why does an operations team need a purpose-built admin panel?",
        body: [
          "For an internal, operational tool, the admin panel isn't a secondary feature, it's most of the product. Whoever uses it every day will judge the whole system by how well it fits their actual workflow, not by how the dashboard looks.",
        ],
      },
      {
        heading: "How this works in RPOMS",
        body: [
          "In RPOMS, the admin side covers daily production reports, a serial registry, packing, delivery, workforce, inventory, and report history. Each one is scoped to a specific job on the floor rather than being one generic data-entry screen, because the jobs themselves are different.",
          "Access is granted per person and per service. In November 2026 Access Management gained a Supervisor preset for daily operations, kept separate from the owner-only boundary, with actions attributed to the individual rather than to a shared role.",
        ],
      },
      {
        heading: "Which screens does an operations admin panel need?",
        body: [
          "An operations admin panel needs one screen per job, with the rule that job depends on built into the screen. These are the RPOMS admin screens and what each one refuses to do.",
          {
            type: "table",
            head: ["Screen", "The job", "The rule it enforces"],
            rows: [
              ["Daily Production Report", "Enter the day's figures once", "Saving updates the dashboard and deducts stock in the same step"],
              ["Serial registry", "Record each router by serial, model, acceptor and time", "A serial no rule recognises is kept, flagged and listed first"],
              ["Packing", "Scan serials into a numbered box", "A serial that is unknown, not accepted or already boxed is flagged, and the box will not close around it unless the close is forced deliberately"],
              ["Delivery", "Build a delivery by scanning box numbers", "It cannot be saved until the scanned load matches the quantity it was raised for"],
              ["Inventory", "See what is left of each item and model", "Stock is derived from bookings and consumption, never stored as a balance"],
              ["Workforce", "Compare each person's output with a target", "Targets can be set by department, by day, or for one person on one day"],
              ["Report history", "Find an earlier day", "Searchable by date and batch, exportable to PDF"],
            ],
          },
          "The delivery screen is described in detail in [Designing a Delivery Module: Scan Boxes, Never Type Serials, Freeze What Left](/blog/delivery-module-scan-boxes-never-type-serials).",
        ],
      },
      {
        heading: "Who is allowed to change what?",
        body: [
          "RPOMS started with four roles: viewer, Ecommerce, admin and super admin, each with its own credentials. A role whose password is not configured is switched off entirely. Every configuration write is Super Admin only, and only a Super Admin can accept a delivery that is short of its load.",
          "The server does not take an admin's word for the totals. For a plain admin it recomputes Accepted, Cleaned, Packaged and Completed from the workforce rows, freezes batch and target, and only lets an existing output grow. A permission model that lives only in the interface is a suggestion. The checks have to run where the data is written.",
          "One limitation is worth stating: shared per-role password logins still exist beside the named accounts added in November 2026, and actions taken through them are attributed to a role, not a person.",
        ],
      },
      {
        heading: "How does an admin panel stop two people overwriting each other?",
        body: [
          "By giving every record a revision and refusing a save made from a stale one. Two admins saving the same day used to mean the second silently replaced the first. Each save now carries the row's revision, and a stale one is refused with a message to reload. That mechanism is written up in [Optimistic Concurrency for a Postgres Upsert](/blog/optimistic-concurrency-postgres-upsert-revision-409).",
          "Two related protections sit beside it. Imports are staged so problems surface before anything is written, covered in [Staged CSV Import](/blog/staged-csv-import-for-operational-data), and destructive actions are recorded with what was there before, covered in [An Append-Only Audit Log That Keeps What Was Deleted](/blog/audit-log-with-before-snapshots-for-destructive-actions).",
        ],
      },
      {
        heading: "What makes an admin panel fit the work?",
        body: [
          "Design each admin screen around a specific real task, not a generic table-and-form pattern.",
          "Validate against reality where possible. A packing screen can check a serial against the registry instead of trusting a manual entry.",
          "Make mistakes visible early. Staging an import so duplicates surface before anything is written beats catching them after.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "A good admin panel is judged by how little friction it adds to work that already has to happen, not by how much it can technically do.",
        ],
      },
    ],
    related: [{ label: "RPOMS case study", href: "/work/rpoms" }],
  };
