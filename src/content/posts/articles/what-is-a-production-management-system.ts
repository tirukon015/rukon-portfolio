import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "what-is-a-production-management-system",
    title: "What Is a Production Management System?",
    description:
      "A plain explanation of what production management software actually does, and why it's a different problem from a generic business app.",
    date: "2026-06-02",
    updated: "2026-12-08",
    category: "Building Real Systems",
    tags: ["Production Systems", "Operations"],
    contentType: "Explainer",
    searchIntent: "informational",
    relatedProjects: ["rpoms"],
    relatedPosts: ["common-problems-manual-production-tracking", "reporting-from-operational-data"],
    sections: [
      {
        heading: "What is a production management system?",
        body: [
          "A production management system is software that tracks a physical process as it happens: units coming in, moving through stages, and going back out, with the data staying in sync with what's actually true on the floor. It's not a generic CRUD app with extra fields. It's software modeled directly on a sequence of real, physical steps, so that a figure on a dashboard can be traced back to the event that produced it.",
        ],
      },
      {
        heading: "Why does a production line need a production management system?",
        body: [
          "Most business software manages records. A production system has to manage state that changes constantly and physically, stock going up and down, units moving between stages, people doing different jobs at different points. If the software's model of the process doesn't match the real process, the data quietly stops being trustworthy, and nobody notices until a report doesn't add up.",
        ],
      },
      {
        heading: "How this works in RPOMS",
        body: [
          "I designed and built RPOMS to run a router-refurbishment production line: intake, cleaning, packing, and delivery. The system's structure follows those stages directly, not a generic template, because a generic template would have missed the constraints that actually matter on that floor (see the RPOMS case study for specifics).",
          "By 30 November 2026 that structure had grown to 62 pages and 157 API route handlers, about 173,000 lines of TypeScript, with 3,666 automated tests passing in CI.",
        ],
      },
      {
        heading: "What does a production management system track?",
        body: [
          "A production management system tracks four things: each unit by its identity, the stages it passes through, the consumables used along the way, and the people doing the work. The relationships between them matter more than any one of them.",
          {
            type: "list",
            items: [
              "Units, by identity. In RPOMS every router is recorded by serial number, model, who accepted it and when.",
              "Stages. Acceptance, cleaning, packing into a numbered box, and delivery are separate events, each with its own screen and its own rules.",
              "Consumables. Routers, chargers, cables and boxes are deducted as the work is reported, not counted separately afterwards.",
              "People and output. Each person's accepted, cleaned and packaged figures are measured against a target that can be set by department, by day, or for one person on one day.",
            ],
          },
          "The paperwork is part of the model too. A delivery is built by scanning box numbers, and the Delivery Order the customer receives is generated from that same record, so the document cannot say something the system does not know.",
        ],
      },
      {
        heading: "How is a production management system different from an ERP, a WMS or a spreadsheet?",
        body: [
          "A production management system models the events of one physical process. An ERP or WMS suite models a whole company, and a spreadsheet models nothing at all. The categories overlap, and the useful distinction is what each one treats as the source of truth.",
          {
            type: "table",
            head: ["Tool", "Source of truth", "Where it falls short on a production line"],
            rows: [
              ["Shared spreadsheet", "Whatever the latest copy says", "Does not validate, has no audit trail, and stops being one source once someone keeps a private copy"],
              ["Generic business app", "Records in tables", "Manages records well, but has no model of stages, stock consumption or who did which step"],
              ["Commercial ERP or WMS suite", "A broad company-wide model", "Covers finance, procurement and HR that a single line does not need, and has to be bent to the line's real rules"],
              ["Production management system", "The events of one physical process", "Narrow by design: it does one operation properly and nothing else"],
            ],
          },
          "RPOMS is WMS/ERP-like in shape, not in scale. There is no finance, procurement or HR module. What it shares with that category is the structure: one operational data model that inventory, production, delivery, workforce and reporting all read from. The spreadsheet side of this comparison is covered in [Common Problems in Manual Production Tracking With Spreadsheets](/blog/common-problems-manual-production-tracking).",
        ],
      },
      {
        heading: "Why refurbishment is a different problem from manufacturing",
        body: [
          "The line RPOMS runs refurbishes used routers in batches, each with a target. Units arrive in unknown condition and unpredictable quantities, and each one carries a serial number the system does not get to choose. A manufacturing system can assume its inputs. A refurbishment system has to identify whatever turns up, which is why the model is detected from the serial by [prefix rules stored as data](/blog/serial-number-model-detection-by-prefix-rules), and why a serial no rule recognises is kept, flagged and shown at the top of the list instead of being rejected.",
        ],
      },
      {
        heading: "Three rules that keep the model honest",
        body: [
          {
            type: "list",
            items: [
              "Fail in the safe direction. A missing password disables that login, a missing session secret stops the application in production, and a preview deployment pointed at the production database refuses to serve.",
              "Keep every number traceable. Stock is never stored as a balance. Remaining is what was booked in minus what was consumed, worked out when it is read, so a figure that looks wrong can be walked back to the day that produced it. The mechanics are in [Stock You Never Store](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
              "Put each business rule in one place. The arithmetic that decides how many packaging boxes a day's output consumes lives in a single module that the report form, the inventory and the Ecommerce planner all call, so they cannot disagree about the same day.",
            ],
          },
          "The system is also honest about what it does not model. Cleaning is recorded only as a daily count per person. There is no per-serial cleaning state, and the software does not pretend there is.",
        ],
      },
      {
        heading: "What should a production management system get right?",
        body: [
          "The stages in the software should match the stages in reality, not an idealized version of them.",
          "Data entered once should update everything downstream (stock, reports, dashboards) rather than needing to be re-entered.",
          "The system should catch problems (a mismatched count, a duplicate scan) at the point they happen, not weeks later in a report.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "A production management system earns its keep by being an accurate, current model of a physical process, not by having more fields than a spreadsheet.",
        ],
      },
    ],
    related: [{ label: "RPOMS case study", href: "/work/rpoms" }],
  };
