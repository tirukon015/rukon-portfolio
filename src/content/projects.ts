import "server-only";
import { projectProject } from "@/lib/confidentiality/projector";
import { getOriginalSlug } from "@/lib/confidentiality/registry";
import { projectCategories } from "./project-categories";

/**
 * A screenshot or diagram placed under a section's copy.
 *
 * Used only where a picture shows something the paragraphs cannot: a layout,
 * a state, a piece of tooling. A confidential project may carry figures only
 * when they were captured on synthetic demo data (see `confidentialNotice`).
 * The caption says what the reader is looking at; the alt text is written
 * for someone who cannot see it.
 */
export type CaseStudyFigure = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /**
   * Break out of the reading column to the page width on larger screens.
   * For diagrams whose labels are unreadable at column width.
   */
  wide?: boolean;
};

export type CaseStudySection = {
  heading: string;
  body: string[];
  /**
   * Optional caveat rendered beneath the section. Used to keep a claim
   * honest in place rather than qualifying it in a footnote nobody reads.
   */
  note?: string;
  figures?: CaseStudyFigure[];
};

/** Grouped technology list, so a case study can show layers rather than a bag of chips. */
export type TechGroup = {
  label: string;
  items: string[];
};

/**
 * Where a capability actually stands. Kept explicit because "it exists in the
 * repository" and "it runs in production" are different claims, and conflating
 * them is the fastest way to lose a technical reader's trust.
 */
export type CapabilityState = "implemented" | "available" | "not-connected";

export type ProjectStatusItem = {
  label: string;
  state: CapabilityState;
  detail: string;
};

export type ProjectKind = "professional" | "university-project" | "personal-project";

/**
 * Where a project sits in the portfolio's hierarchy.
 *
 * Not every project is an equal card. One flagship gets the large treatment,
 * featured work gets a full block, and the rest read as an editorial list.
 */
export type ProjectTier = "flagship" | "connected" | "featured" | "secondary";

/**
 * A system that belongs to a larger platform.
 *
 * `summary` is optional on purpose: a subsystem can be named before its
 * write-up exists, and the homepage says so rather than inventing one.
 */
export type RelatedSystem = {
  name: string;
  /** How it relates to the parent, in a few words. */
  relation: string;
  summary?: string;
  /** A case-study slug once one exists. */
  slug?: string;
  /** Somewhere to read more before a case study exists, such as an article. */
  href?: string;
};

export type ProjectCategory =
  | "Systems / ERP / WMS"
  | "Web Apps / Software"
  | "Websites"
  | "iOS / Mobile"
  | "Other";

export type ProjectCategorySlug =
  | "systems"
  | "web-apps"
  | "websites"
  | "ios-mobile"
  | "other";

export type ProjectRole = "Sole Developer" | string;

export type HROverview = {
  /** One-line value proposition / hook */
  valueProposition: string;
  /** Actual professional / engineering role */
  role: ProjectRole;
  /** Specific scope of responsibility */
  roleScope?: string;
  /** Organization, client, or business context */
  context: string;
  /** Eye-catching scannable highlights emphasizing operational impact, architecture, automation */
  highlights: string[];
  /** Scannable technologies line */
  technologies: string[];
};

export type Project = {
  slug: string;
  name: string;
  fullName: string;
  /**
   * The project overview's <title>: the name plus what the thing is, in the
   * words a search would use, kept under about 50 characters so the short
   * brand suffix still fits. It describes; it never claims more than the page
   * does. Written for the public page, so it names no confidential party.
   */
  seoTitle?: string;
  /**
   * A one-sentence meta description, for projects whose value proposition
   * runs past what a search result shows (about 160 characters). Shortened
   * from that text, never new claims.
   */
  seoDescription?: string;
  /**
   * When this write-up first appeared on the site, and when its entry in this
   * file last changed (YYYY-MM-DD, Malaysian time). Both were read from this
   * file's git history on 2026-12-08, not estimated. They feed the sitemap's
   * lastmod and the case study's datePublished / dateModified, so bump
   * `updated` when a project's text is materially revised, and leave a new
   * project's dates unset rather than guessing: an absent date is simply
   * omitted from the sitemap and the structured data.
   */
  published?: string;
  updated?: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  categorySlug: ProjectCategorySlug;
  categories: ProjectCategory[];
  hrOverview: HROverview;
  role: ProjectRole;
  roleScope?: string;
  period: string;
  affiliation: string;
  confidential: boolean;
  kind: ProjectKind;
  tier: ProjectTier;
  /**
   * The homepage's short form: one line and up to four points. The case study
   * keeps the full account; this is only what the homepage shows.
   */
  home?: { line: string; points: string[] };
  /**
   * Keeps an entry out of every listing, route and sitemap until it is ready
   * to show. The write-up stays in the file so it can be switched on later.
   */
  hidden?: boolean;
  /** Set on a platform that has connected subsystems. */
  ecosystem?: {
    label: string;
    systems: RelatedSystem[];
  };
  /** Short list shown as chips on cards and the case-study header. */
  tech: string[];
  /** Full, grouped stack shown in the case-study body. */
  techGroups?: TechGroup[];
  highlights: string[];
  workflow: string[];
  sections: CaseStudySection[];
  /** Implemented / available / not connected. Rendered as a status table. */
  status?: ProjectStatusItem[];
  /** Stated plainly rather than omitted. */
  limitations?: string[];
  /** What comes next, in the order the project's own backlog gives it. */
  roadmap?: string[];
  /**
   * Replaces the default confidentiality notice on the case study, for a
   * confidential project whose figures were captured on synthetic data.
   */
  confidentialNotice?: string;
  /** Social preview for the project's pages (1200 x 630), instead of the site default. */
  shareImage?: { src: string; width: number; height: number; alt: string };
  /** One screenshot shown on the project overview, under the summary. */
  previewFigure?: CaseStudyFigure;
  /**
   * A few checkable figures shown on the homepage card, each backed by the
   * case study or the repository. Never an outcome metric nobody measured.
   */
  facts?: { value: string; label: string }[];
  image?: {
    src: string;
    /**
     * Variant for the dark theme. Only needed where a mark ships with an
     * opaque background, which makes one file wrong in one of the two themes.
     */
    srcDark?: string;
    alt: string;
    variant: "mark" | "screenshot";
  };
  links?: { label: string; href: string; external?: boolean }[];
};

export const allProjects: Project[] = [
  {
    slug: "rpoms",
    seoTitle: "RPOMS: Router Refurbishment Operations Management System",
    seoDescription: "Operations platform for a router-refurbishment facility: intake scanning, multi-box packing, QR delivery tracking and an append-only production ledger.",
    published: "2026-08-25",
    updated: "2026-12-21",
    name: "RPOMS",
    fullName: "Router Production Operations Management System",
    tagline: "An operations platform, WMS/ERP-like in shape, powering a live enterprise router-refurbishment line.",
    summary:
      "The operations platform that replaced manual spreadsheets on a live router-refurbishment line: daily production reporting that deducts stock as it saves, serial-level tracking from acceptance into numbered boxes and out on deliveries, automated delivery paperwork generated from the office's Word template, customer QR verification portals, electronic proof of delivery (ePOD), real-time Control Center monitoring, and a stock-request portal for Ecommerce. Designed, built, deployed and maintained by me alone as a Next.js, TypeScript and PostgreSQL (Supabase) application: about 173,000 lines of TypeScript, 62 pages and 157 API route handlers, and 3,692 automated tests passing in CI.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS", "Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "Full-stack operations platform for an enterprise router-refurbishment facility: intake scanning, real-time audio-guided cleaning, multi-box packing, QR delivery tracking with mobile ePOD, and an append-only production ledger.",
      role: "IT Systems & Operations Lead",
      roleScope: "IT Systems Architecture, Full-Stack Engineering, Production Line Operations & Deployment",
      context: "Blue Bee Technologies × ERTH × Maxis programme (Cyberjaya, Malaysia)",
      highlights: [
        "Replaced manual spreadsheets with one unified operational platform covering stock intake, technical acceptance, box packing, delivery dispatch, customer tracking, and daily reporting",
        "4 November 2026 production release: Delivery Tracking & Electronic Proof of Delivery (ePOD) featuring customer QR portal, mobile digital signature capture, and private blob evidence storage",
        "Late-November releases: named staff and customer accounts with emailed one-time codes, a Supervisor access preset, a dashboard that updates live over Server-Sent Events, and the Dashboard downloadable as a PDF or PNG Daily Report",
        "Control Center in production since 6 November 2026, with an append-only production ledger written by folded CTEs inside the router-move statements: no extra round trip, and no duplicate entry on retries",
        "Serial-level traceability from acceptance barcode scan to numbered box, delivery dispatch, and automated Delivery Order documentation generated from the office's Word template",
        "Integrated real-time audio feedback cues across six warehouse scanning modules, boosting scanning throughput and eliminating head-up display checking",
        "Registry load-tested at 250,000 routers on staging (indexed first page under 1 ms); full backup dump and restore proven on a production copy",
        "Multi-cycle hardware rework architecture tracking routers through secondary repairs without losing original intake identity",
        "3,692 automated tests passing across 287 test files in CI (15 December 2026), including real SQL against in-process PostgreSQL (PGlite)",
      ],
      technologies: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Tailwind CSS v4", "Zod", "Vitest", "PGlite"],
    },
    role: "IT Systems & Operations Lead",
    roleScope: "IT Systems Architecture, Full-Stack Engineering, Production Line Operations & Deployment",
    period: "July 2026 – present",
    affiliation: "Blue Bee Technologies Sdn. Bhd., ERTH × Maxis programme",
    confidential: true,
    kind: "professional",
    tier: "flagship",
    home: {
      line: "An end-to-end production operations platform managing inventory, router refurbishment, workforce operations, serial tracking, packing, delivery and reporting in a live business environment.",
      points: [
        "Sole developer and system architect: designed, built, deployed and maintains it in production",
        "Serial-level tracking from intake through packing, delivery and electronic proof of delivery",
        "Control Center monitoring on an append-only production ledger, with operational reporting",
        "About 173,000 lines of TypeScript and 3,692 automated tests passing in CI"
      ]
    },
    /*
     * Two related systems, described from their own repositories. RPOMS AI is
     * a separate application for the same programme and shares no code or
     * data with RPOMS; the print engine is built standalone with an explicit
     * integration boundary, embedded into the refining workstation.
     */
    ecosystem: {
      label: "RPOMS ecosystem",
      systems: [
        {
          name: "RPOMS AI",
          relation: "Related system, same programme",
          summary:
            "A router surface inspector: photo quality gate, a vision model that only observes, and a deterministic rule engine that decides. Own repository and database; never connects to RPOMS. Deployed, with no model active in production yet.",
          slug: "rpoms-ai",
        },
        {
          name: "RPOMS Print Engine",
          relation: "Subsystem, linked from the Printing page",
          summary:
            "Scan-to-label printing to a NIIMBOT B1 Pro thermal printer straight from the browser over Web Bluetooth. Deployed standalone; RPOMS's Printing page sends each saved scan to the running engine tab as a label request.",
          slug: "rpoms-print-engine",
        },
        {
          name: "ERTH Router Retest & Distribution",
          relation: "Related system, same programme",
          summary:
            "Floor operations app for the router retest and cleaning facility: supervisor distribution, cleaner productivity points by difficulty level, and daily target tracking. Own database; never connects to RPOMS.",
          slug: "erth-router-distribution",
        },
      ],
    },
    tech: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL / Supabase",
      "Zod",
      "Vitest + PGlite",
      "Recharts",
      "ExcelJS / JSZip / jsPDF",
    ],
    techGroups: [
      {
        label: "Application",
        items: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Base UI / shadcn"],
      },
      {
        label: "Data & persistence",
        items: ["PostgreSQL (Supabase)", "postgres.js", "MySQL (report store)", "Local JSON file store", "Zod"],
      },
      {
        label: "Interface & reporting",
        items: ["Recharts", "next-themes", "Typed i18n (en / ar, RTL)", "sonner"],
      },
      {
        label: "Documents & import/export",
        items: ["JSZip (DOCX template fill)", "ExcelJS", "jsPDF", "Papa Parse", "qrcode"],
      },
      {
        label: "Quality & platform",
        items: ["Vitest", "PGlite", "ESLint", "GitHub Actions", "Vercel", "Node.js"],
      },
    ],
    highlights: [
      "Covers the operational chain end to end: stock intake, acceptance, cleaning with audio cues, packing, delivery tracking with ePOD, and daily reporting",
      "Serial-level traceability from acceptance through packing to delivered boxes and signed customer proof of delivery",
      "Real-Time Control Center with immutable production ledger folded directly into router moves via RETURNING CTEs",
      "Mobile customer portal (/cp/do/[id]) with permanent PIN-protected QR code and digital signature capture",
      "Word Delivery Order generation embedding verification QR codes byte-for-byte from the office's actual document template",
      "Consumable stock deducts deterministically from production figures entered once, never hand-edited",
      "Registry load-tested at 250,000 routers; full production backup restore verified",
      "3,692 automated tests passing across 287 test files in CI (15 December 2026), including real-PostgreSQL concurrency suites",
    ],
    workflow: [
      "Stock booked in and scanned into registry",
      "Refining and cleaning with real-time audio cues",
      "Packed into numbered boxes with thermal label printing",
      "Control Center ledger recording via atomic folded CTEs",
      "Delivery dispatch with QR-coded Delivery Order",
      "Customer portal verification & mobile ePOD signature capture",
    ],
    previewFigure: {
      src: "/images/rpoms/dashboard-overview.png",
      alt: "The RPOMS dashboard: accepted, retired, cleaned and packaged today with the change from yesterday, batch progress at 92 percent, and each worker's output against a per-person target.",
      width: 1440,
      height: 900,
      caption: "The dashboard, running locally on synthetic demo data. Every name and figure is fictional.",
    },
    sections: [
      {
        heading: "Overview",
        body: [
          "RPOMS is the operations platform for a router-refurbishment programme that Blue Bee Technologies runs with ERTH and Maxis. It records each day's production, tracks every router by serial number from acceptance into a numbered box and out on a delivery, keeps the stock of routers, chargers, cables and boxes, and produces the delivery paperwork the office already uses. A customer-facing portal enables electronic proof of delivery with digital signatures, while a second, locked-down build of the same code gives the Ecommerce team a portal for requesting stock.",
          "The comparison to a warehouse or resource-planning system is about shape rather than scale. It is not a commercial ERP suite and does not try to be one: there is no finance, procurement or HR module. What it shares with that category is the structure, a single operational data model that inventory, production, delivery, workforce, Control Center and reporting all read from, so a figure on a dashboard traces back to the event that produced it.",
          "It is one Next.js 15 application: about 173,000 lines of TypeScript, 62 pages and 157 API route handlers, and 3,692 automated tests (figures as of 15 December 2026). Every screenshot on this page was taken from that application running locally on synthetic data.",
        ],
        figures: [
          {
            src: "/images/rpoms/dashboard-overview.png",
            alt: "The RPOMS dashboard showing today's accepted, retired, cleaned and packaged counts with the change from yesterday, today's notes, batch progress of 2,206 of 2,400, and the workforce assignment by department against per-person targets.",
            width: 1440,
            height: 900,
            caption: "The read-only dashboard. Today's four figures against yesterday, batch progress, and each person's output against their per-person target.",
            wide: true,
          },
        ],
      },
      {
        heading: "Problem",
        body: [
          "A physical production line (intake, acceptance, cleaning, packing, delivery) was being coordinated through spreadsheets shared across a team. That made it hard to know, at any moment, what had actually happened on the floor: what stock remained, who did what, which box a serial went into, whether a delivery matched what was scanned, or whether a report was still current.",
          "Spreadsheets do not validate. They have no single source of truth once someone keeps a private copy to be safe, and no audit trail once a number looks wrong. The spreadsheet is still visible in the code: the model-detection rules were seeded from the team's Excel formula, and a registry row is described as the web equivalent of a row in the Excel ACCEPTED list.",
        ],
      },
      {
        heading: "Context",
        body: [
          "The programme refurbishes used routers in batches, each with a target. That is a different problem from manufacturing: units arrive in unknown condition and unpredictable quantities, and each one carries a serial number the system does not get to choose.",
          "The operation runs on a physical floor in Malaysia, with a small team, a shared set of consumables, two warehouse sites, and delivery paperwork a customer already expects in a particular format. Those constraints shaped the software more than any specification did.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The first rule was that the software should fail in the safe direction. A missing password disables that login rather than falling back to a known value. A missing session secret stops the application in production. A missing deployment flag leaves production write-locked rather than silently live. A preview deployment pointed at the production database refuses to start serving.",
          "The second rule was that a number should be traceable. Stock is derived from the full history of adjustments and consumption rather than stored as a running total, so a figure that looks wrong can be walked back to the day that produced it.",
          "The third rule was that business rules belong in one place. The arithmetic that decides how many packaging boxes a day's output consumes lives in a single module that the report form, the inventory and the Ecommerce planner all call, so they cannot disagree about the same day.",
        ],
      },
      {
        heading: "My Role",
        body: [
          "I am the only developer on RPOMS. Of 779 commits on the production branch (27 November 2026), every one except an uploaded copyright file is mine: the data model, every module, authentication and access control, the storage layer, the tests and CI, the remediation of two code audits, the deployment and staging runbooks, and the production releases.",
          "I work as IT Systems & Operations Lead around RPOMS, so I also work directly with the side it supports: the production line, the stock it consumes, and the people running it day to day. RPOMS models a physical process closely enough to run it, which only works if the person building it understands the process and not just the schema behind it.",
        ],
      },
      {
        heading: "How the work flows",
        body: [
          "Two things are tracked in parallel. The Daily Production Report records how many routers each person accepted, cleaned and packaged that day, and stock is deducted from those figures. Separately, the Registry, Pack and Delivery screens follow individual routers by serial number into boxes and onto deliveries.",
          "Cleaning is recorded only as a daily count per person. There is no per-serial cleaning state, and the system does not pretend there is. Alongside the main line, the Ecommerce team requests stock, an admin approves it, stages the exact routers, and transfers them, and only that transfer deducts anything.",
        ],
        figures: [
          {
            src: "/images/rpoms/diagram-workflow.png",
            alt: "Workflow diagram. Per-serial path: router arrives, accept scan, pack into a box, warehouse, delivery, paperwork. Below it the Daily Production Report feeding the dashboard and workforce reports, and an Ecommerce side flow: request, decision, stage routers, transfer, void or edit.",
            width: 2100,
            height: 1290,
            caption: "The operational workflow as implemented. Only stages that exist in the code are drawn.",
            wide: true,
          },
        ],
      },
      {
        heading: "Daily Production Report",
        body: [
          "The day's figures are entered once. Saving updates the dashboard and deducts stock in the same step: routers by accepted plus retired, chargers and cables by packaging. Batch and target carry over from the previous report, and Completed is the batch so far plus today's packaging, so progress is continuous rather than restarting each day.",
          "For a plain admin, the server does not trust the totals it is sent. It recomputes Accepted, Cleaned, Packaged and Completed from the workforce rows, freezes batch and target, and only lets an existing output grow. Two admins saving the same day no longer overwrite each other: each save carries the row's revision, and a stale one is refused with a message to reload.",
        ],
        figures: [
          {
            src: "/images/rpoms/daily-production-report.png",
            alt: "The Daily Production Report form: date, batch number BATCH-07, target 2,400, and Completed marked Auto at 2,206 with the note 2,012 earlier in this batch plus 194 packaged today.",
            width: 1440,
            height: 900,
            caption: "The report form. Completed is worked out from the batch so far plus today's packaging.",
            wide: true,
          },
          {
            src: "/images/rpoms/daily-report-workforce-rows.png",
            alt: "Workforce rows on the daily report: task, person, output, a plus button to add to the output, an optional target and notes, for accepting, cleaning and packaging staff.",
            width: 1440,
            height: 900,
            caption: "Workforce rows. The day's totals are summed from these; a plain admin can add to an output but not rewrite it.",
            wide: true,
          },
        ],
      },
      {
        heading: "Serial Registry and Packing",
        body: [
          "Every router is recorded by serial number, model, who accepted it and when. The model is detected from rules stored as data (a prefix and an optional length, longest prefix first), so a new model needs a rule rather than a release. A serial no rule recognises is kept, flagged and shown at the top of the list.",
          "Packing scans serials into a numbered box. A serial that is unknown, not accepted or already in another box is flagged, and the box will not close around it unless the close is forced deliberately. A box closed short of its capacity says so on the list, and each box prints a label with a QR code of its number.",
        ],
        figures: [
          {
            src: "/images/rpoms/serial-registry.png",
            alt: "The Router Registry list of accepted routers with serial, model, person, date and box columns. Two rows with unrecognised serials are highlighted and marked Invalid, with a badge reading 2 need attention.",
            width: 1440,
            height: 900,
            caption: "The Serial Registry. The two serials no rule recognises are flagged rather than dropped.",
            wide: true,
          },
          {
            src: "/images/rpoms/packing-scan-into-box.png",
            alt: "Packing a box: three scanned routers marked as Kaon AR2140 and two marked Not accepted, with a warning to remove the flagged rows or tick Close with issues.",
            width: 1440,
            height: 900,
            caption: "Packing. Two of five scans are flagged, and the box will not close until they are dealt with.",
            wide: true,
          },
          {
            src: "/images/rpoms/packed-boxes.png",
            alt: "The packed boxes list: box numbers with model, packed date, units, warehouse ERTH and a print button. The top box shows 7/10 incomplete.",
            width: 1440,
            height: 900,
            caption: "Packed boxes. A box closed short reports itself; each one carries its warehouse and a printable label.",
            wide: true,
          },
        ],
      },
      {
        heading: "Delivery and paperwork",
        body: [
          "A delivery is built by scanning box numbers. The serials inside come from the registry and are never typed. The delivery cannot be saved until the scanned load matches the quantity it was raised for; the server enforces the same rule, and only a Super Admin can accept a short load. Saving writes the delivery, its boxes and each router's delivered state in one transaction.",
          "The Delivery Order is generated from the office's own Word document with the details filled in, not redrawn. Word splits a line of text across several runs, so a placeholder can be broken in one place and intact in another; the generator does two passes for exactly that reason. The tracker exports to Excel in the column layout the customer's sheet expects.",
        ],
        figures: [
          {
            src: "/images/rpoms/delivery-scan-boxes.png",
            alt: "Building a delivery to a demo customer: the customer and ship-to blocks filled from stored details, two scanned boxes of 10 Kaon AR2140 routers, a status of 20 of 250 routers, 230 short, and the Save delivery button disabled.",
            width: 1440,
            height: 900,
            caption: "Building a delivery. Save stays disabled until the load matches the quantity; here it is 230 short.",
            wide: true,
          },
          {
            src: "/images/rpoms/delivery-history.png",
            alt: "Delivery history with four demo deliveries; the oldest is expanded to show its boxes and the serial numbers inside each, with DO and Tracker download buttons.",
            width: 1440,
            height: 900,
            caption: "Delivery history. Each delivery opens to its boxes and serials, with the Delivery Order and tracker one click away.",
            wide: true,
          },
        ],
      },
      {
        heading: "Inventory and workforce",
        body: [
          "Stock is never stored as a balance. Remaining is always what was booked in minus what was consumed, worked out when it is read, per item and per model, so editing or deleting a report cannot leave a stale figure behind. Every movement, including those written by an Ecommerce transfer, appears in one ledger.",
          "Workforce output is measured against per-person targets that can be set by department, by day, or for one person on one day. Names are matched case-insensitively, and the spelling shown is the one a worker is recorded under most often.",
        ],
        figures: [
          {
            src: "/images/rpoms/inventory-ledger.png",
            alt: "The Inventory page: cards for routers, chargers, LAN cables, small boxes and big packaging boxes, each with remaining, added and consumed, above a manual adjustment form and an adjustment history including two rows written by an Ecommerce transfer.",
            width: 1440,
            height: 900,
            caption: "Inventory. Remaining is added minus consumed; the ledger includes the rows an Ecommerce transfer wrote.",
            wide: true,
          },
          {
            src: "/images/rpoms/workforce-performance.png",
            alt: "The Workforce page: department cards with output against target, a top performer card, an employee ranking by total output, and recent report activity.",
            width: 1440,
            height: 900,
            caption: "Workforce. Assignment against per-person targets, and a ranking built from every saved report.",
            wide: true,
          },
        ],
      },
      {
        heading: "Router-model configuration",
        body: [
          "A router model used to be described in several places: a stock variant in inventory, detection rules in the registry, a request code in Ecommerce. They could drift apart, and a second spelling of the same model quietly became a second model. The model is now one record that all three modules read. A new name is matched against the existing models first, so a variant spelling links to the model that already exists instead of duplicating it, and detection rules point at the model by ID rather than by name.",
          "Configuration health is computed on every request and never stored: a model with no serial prefix or length, an orphaned or conflicting rule, or a request code that is missing, invalid or not yet confirmed is flagged on the Super Admin tabs, on a strip in each affected module and in a Needs attention list with the fix beside it. Request codes print only after a Super Admin confirms them, a model that still has rules cannot be deleted from under them, and every configuration write is Super Admin only. The schema change is additive, and a test builds a production-shaped database to prove the migration changes no existing value.",
        ],
      },
      {
        heading: "Ecommerce stock requests",
        body: [
          "The Ecommerce team asks for routers or sealed boxes through a portal that shows them their own requests and nothing else: no stock levels, no admin screens. Each request gets a number of the form ECR/YYMM/R/CODE/NN from a per-month counter, and a network retry returns the request the first attempt created instead of raising a second one.",
          "An admin approves or rejects it, stages the exact routers by serial or by box (each one checked against the registry), and transfers them from loose stock or a storeroom. The client never sends a charger or box quantity; the server derives them. The same deduction plan drives both the preview and the commit, and a void reverses a transfer.",
        ],
        figures: [
          {
            src: "/images/rpoms/ecommerce-request-portal.png",
            alt: "The Ecommerce portal: a Router Stock Request header with a three-step request, review, transfer strip, summary cards, a new request form, and a request history table with pending, approved, rejected and transferred demo requests.",
            width: 1440,
            height: 900,
            caption: "The Ecommerce portal, a separate build of the same code limited to this one job.",
            wide: true,
          },
          {
            src: "/images/rpoms/ecommerce-transferred-request.png",
            alt: "An admin view of a transferred request: 20 routers requested, approved and transferred with 0 outstanding, 20 chargers and 20 small boxes derived, and a processing timeline of raised, approved and transferred.",
            width: 1440,
            height: 900,
            caption: "A transferred request: the routers, the chargers and boxes the server derived from them, and who did what, when.",
            wide: true,
          },
        ],
      },
      {
        heading: "Dashboard and reporting",
        body: [
          "The dashboard answers how today went: the four figures against yesterday, batch progress, today's workforce against target, a trend, and a comparison against yesterday, a seven-day average, last week, this month or a custom range, because a comparison supports a decision and a raw count does not. It refreshes itself, and switches to Arabic with the whole layout mirrored right to left.",
          "Report history is searchable by date and batch and exports to PDF.",
        ],
        figures: [
          {
            src: "/images/rpoms/dashboard-trend-comparison.png",
            alt: "Production trend chart over seven days for accepted, retired, cleaned and packaged, above a comparison table of today against yesterday with differences.",
            width: 834,
            height: 753,
            caption: "Trend and comparison, cropped from the dashboard.",
          },
          {
            src: "/images/rpoms/dashboard-arabic-rtl.png",
            alt: "The dashboard in Arabic with the layout mirrored right to left: KPI cards, workforce assignment, today's notes and batch progress.",
            width: 1440,
            height: 900,
            caption: "The same dashboard in Arabic. The layout mirrors; names and figures stay as entered.",
            wide: true,
          },
        ],
      },
      {
        heading: "Architecture",
        body: [
          "One Next.js application with no separate backend service. Pages are server components that read the store directly; writes go through route handlers that check the role and validate every body with Zod. A single middleware sits in front of every request: it refuses a preview or laptop pointed at the production database, applies the production write lock, scopes the Ecommerce build, and sets security headers. Authentication is deliberately decided in each page and route, not there.",
          "One storage interface, three backends, selected by which environment variables are present: PostgreSQL on Supabase in production, MySQL for an earlier cPanel path (report store only), and atomic JSON files for local work. Postgres tables are created on demand behind per-store schema stamps, and only one cold-starting instance wins the build, which matters when several deployments share a database. Every read runs under a deadline, and where a fallback would be dishonest the caller gets a distinct 'could not read' value instead of an empty result.",
        ],
        figures: [
          {
            src: "/images/rpoms/diagram-architecture.png",
            alt: "Architecture diagram: four roles, then the middleware chokepoint, then pages and 41 API route handlers, then domain logic modules, then one storage interface over PostgreSQL, MySQL and a local file store, with Vercel, CI and a planned staging database at the bottom.",
            width: 2100,
            height: 1470,
            caption: "System architecture. Green is in the code today; dashed amber is planned; dotted blue is external.",
            wide: true,
          },
          {
            src: "/images/rpoms/diagram-data-flow.png",
            alt: "Data flow diagram: daily report saves, the inventory ledger and Ecommerce transfers feed the consumption rules, which produce remaining stock read by the dashboard and inventory; below, the serial chain from registry to box to delivery to delivery order.",
            width: 2100,
            height: 1230,
            caption: "How a saved day becomes stock, and how a scan becomes a delivery.",
            wide: true,
          },
        ],
      },
      {
        heading: "Technical Decisions",
        body: [
          "Four roles (viewer, Ecommerce, admin, super admin), each with its own credentials. A role whose password is not configured is switched off entirely. Sessions are an HMAC-SHA256-signed cookie carrying the role, when it was issued and a session id, compared with a timing-safe function, httpOnly, sameSite and secure in production. A viewer's session lapses after twenty-four hours; staff sessions last seven days. Sign-in attempts are throttled per address.",
          "Big packaging boxes are not calculated with a ceiling function. One box per ten packaged units, plus one more once the remainder reaches seven, because a box near enough to full has already been opened and sent, while a smaller remainder will be finished by the next day's work and would otherwise be counted twice.",
          "The business day is resolved in Asia/Kuala_Lumpur rather than from the server clock. A deployed server keeps UTC, which would not turn the day over until eight in the morning locally, long enough for early packing to file itself under the previous day.",
          "Translations are typed against English as the source, so a string added in English fails the build until every other dictionary supplies it.",
        ],
      },
      {
        heading: "Engineering challenges",
        body: [
          "Most of these came out of two read-only audits of the codebase, the first of which recorded 44 findings, six of them rated P0.",
          "Silent overwrites: two admins saving the same day meant the second replaced the first with no trace. Each save now carries the row's revision, and a stale save is refused with a 409.",
          "A client-sent 'this came from a CSV' flag relaxed the add-only rules. The server now re-parses the attached worksheet and decides for itself which sections it supplied, and refuses a worksheet dated for a different day.",
          "Every preview deployment was configured with the production database. A guard now makes a preview refuse the production database with a 503, work flows through a staging branch, and a one-way refresh script copies production to staging with names anonymised.",
          "Deployments sharing one database raced to build schema on cold start, holding an exclusive lock. The build is now claimed with a single statement and a sentinel, and new columns sit behind their own marker keys so two versions of the code cannot keep undoing each other.",
          "Box stock started mid-operation, with thousands of routers already packed. Counting them would have produced a deficit no correct booking-in could explain, so box stock starts from an opening figure on a fixed date and only later packing is counted.",
          "A production incident, written up as one: for about six minutes the admin panel showed an error page. The cause was not the code but connection-pool exhaustion, because production and a preview shared Supabase's session-mode pooler, which allows fifteen connections. Production now connects through the transaction pooler, which its public health endpoint reports, and the code detects which pooler a deployment is on from the host and port alone, warns when production is on the wrong one, and fails the environment check for it.",
        ],
      },
      {
        heading: "Testing and verification",
        body: [
          "3,692 automated tests across 287 test files, written with Vitest (CI run of 15 December 2026; 131 more are skipped there). The database files run real SQL against PGlite, PostgreSQL compiled to WebAssembly and served in-process, so transactions, locking, concurrency and schema setup are tested with the production driver and no database server. CI runs typecheck, lint, the tests, a production build and a dependency audit on every push.",
          "The test suite expanded across release milestones: 958 tests in the 28 September baseline, 1,637 tests in the 20 October release, 2,317 tests in the 4 November Delivery Tracking & ePOD production release, 2,388 tests in the 6 November Control Center branch, 3,323 tests passing in CI on 26 November, 3,666 on 30 November, and 3,692 in the 15 December release, which also made dashboard breakdowns work on touch screens and stopped the production build from migrating the database: it now only checks the schema, read-only, and fails if the database is behind. Real PostgreSQL 17 concurrency tests validate adversarial scanner storms, ensuring zero duplicate writes and complete rollback integrity under simulated deadlocks.",
        ],
        note: "There is no browser end-to-end suite yet; a Playwright smoke test per role is on the backlog.",
      },
      {
        heading: "Deployment and environments",
        body: [
          "The project deploys to Vercel from Git: pushing the main branch deploys production, and every other branch builds a preview. Production data lives in Supabase PostgreSQL. Work flows through feature branches and a staging branch before it reaches main, and a data-preservation check compares every table's row count before and after a release. The September release went out as one verified branch: main was fast-forwarded to it, following a written release plan that lists the additive schema steps a first cold start runs, the release order and the rollback.",
          "Since October 2026 staging runs on its own database, reported on its health endpoint, and the application refuses to start a preview against the production project. In November 2026, an end-to-end backup restoration drill proved full database restoration on an isolated PostgreSQL copy using the pg_trgm extension, verifying zero data loss.",
        ],
        figures: [
          {
            src: "/images/rpoms/diagram-deployment.png",
            alt: "Environments diagram: feature branches to staging to main, with an Ecommerce build from its own branch; a production database in use and a planned staging database; and the guards in code: environment guard, demo write lock and a data-preservation gate.",
            width: 2100,
            height: 960,
            caption: "Environments and release path as drawn in September 2026; staging has had its own database since October.",
            wide: true,
          },
        ],
      },
      {
        heading: "Current result",
        body: [
          "In production, the dashboard and the Daily Production Report are live: the day's figures are entered for real, stock is deducted for real, and the dashboard reads back what was saved. The Ecommerce portal runs as its own build of the same code.",
          "The registry, packing, delivery and paperwork, workforce and inventory modules are complete, but they sit behind a deployment-level write lock while the programme works through sign-off: while the lock is on, those screens show an under-development notice in production rather than their data. The lock is enforced at one middleware chokepoint, is on by default in production, and names the modules allowed to write, so a module goes live by being named rather than by accident.",
          "On 28 September 2026 the staging line was released to production: the remediation of both audits, the audit log, the environment guard, the login throttle, the test suite and CI, the full Ecommerce module, the centralised model configuration and the connection-pooler diagnostics. Production deploys from main on Vercel, and that release is what it runs today.",
        ],
        figures: [
          {
            src: "/images/rpoms/diagram-ecosystem.png",
            alt: "Ecosystem diagram: staff, the Ecommerce team and stakeholders use RPOMS, which produces Delivery Orders, tracker exports, report PDFs and box labels; below, two separate projects, RPOMS Print Engine with integration planned and RPOMS AI which is not connected.",
            width: 2100,
            height: 1080,
            caption: "RPOMS, what it produces, and the two related projects kept separate from it.",
            wide: true,
          },
        ],
      },
      {
        heading: "October 2026: Refining, Printing and the central platform",
        body: [
          "The 12 October production release added multi-box delivery batching and paginated inventory history. An 8,332-row historical router archive now lives in the production database as its own table with an import ledger; the 250,000-router import it was designed for was measured head-to-head on an isolated copy and has not been run against production.",
          "Built between 13 and 20 October and released on 20 October: a Refining workstation where the first scan starts a cleaner's session and each scan registers the router once, with a partial unique index rather than a per-scan lock catching concurrent duplicates; a Printing page that saves scans side by side and sends each label to the running Print Engine tab as soon as its own save answers, where a lost answer is shown as status unknown and never as not saved; Today's Refiner Breakdown, drill-down and Bring from Refining into the Daily Report; a Router History page with one toolbar and a Filters panel instead of a filter grid; and Row Level Security on the Refining tables.",
          "The central platform work adds Google sign-in through the Supabase project's provider with server-side PKCE and no client library, a services portal, and per-service grants: a Printing-only account sees no other tab, access requests name capabilities, and a revoked grant takes effect on the next request. Registry hardening sorts the first page on an indexed column, from 160 to 200 ms down to under 1 ms at 250,000 routers on an isolated copy, and the application now refuses to build or alter a store's schema on the production database. The 20 October handover package lists the five schema-only migrations production needs, in order, each with a rollback block; 1,637 tests pass on that branch.",
        ],
        note: "Every item in the second and third paragraphs was exercised on the staging deployment, on its own database, before release; the production schema changes run as the five approved, schema-only migration files, before the build serves traffic.",
      },
      {
        heading: "November 2026: Delivery Tracking, Electronic Proof of Delivery (ePOD) & Production Release",
        body: [
          "Released to production on 4 November 2026 under explicit owner instruction: a full delivery tracking subsystem and electronic proof of delivery (ePOD) with zero regression on existing delivery orders. Every delivery order now carries a permanent, PIN-protected QR code that links to a dedicated customer-facing tracking portal (/cp/do/[id]). The system generates Word Delivery Orders matching the office's template byte-for-byte with embedded QR verification, eliminating manual paperwork discrepancies.",
          "The ePOD mobile interface enables receiving customers and logistics operators to capture digital signatures directly on touchscreen devices. Proof uploads are validated via file magic bytes (strictly JPEG, PNG, or WebP under 4 MB) and hashed with SHA-256 before being committed to an isolated private blob store. A five-stage state machine (staged, in_transit, out_for_delivery, delivered, and delivery_discrepancy) governs order lifecycle transitions, supported by automated discrepancy reporting when delivered unit counts diverge from the scanned load.",
          "Extensive layout verification ensured 32 of 32 responsive viewport checks passed cleanly from 320 px to 1280 px across dark and light themes, while production performance baselines showed scan-to-screen response times dropping from 316 ms to 81 ms on packing and 75 ms to 39 ms on registry scans.",
        ],
      },
      {
        heading: "Real-Time Control Center & Immutable Production Ledger",
        body: [
          "Released to production on 6 November 2026, the RPOMS Control Center provides real-time operational monitoring alongside an append-only production ledger (rpoms_production_ledger). To eliminate the risk of database locks and round-trip overhead on the warehouse line, ledger history is recorded using folded common table expressions (CTEs) within the router-move statement itself over RETURNING. This architecture guarantees zero standalone ledger round trips and zero duplicate entries on retries or concurrent scanner storms.",
          "Data integrity is enforced at the PostgreSQL engine level: database triggers explicitly refuse UPDATE, DELETE, and TRUNCATE statements on the Control Center history tables for every database role, including the application itself. Row-level security revokes all public and anonymous privileges, preventing unauthorized PostgREST exposure.",
          "Accessory Links map each router model to its charger, LAN cable and boxes, chosen from live inventory, and supervisor adjustments record before-and-after deltas in an audited ledger without altering historical scan records. Ledger history is read with keyset pagination over its creation index, so a page costs the same however long the history grows.",
        ],
      },
      {
        heading: "Audio Feedback Engine & Warehouse Ergonomics",
        body: [
          "High-throughput warehouse operations suffer when technicians must continuously glance up from physical barcode scanners to computer screens to confirm each read. To solve this ergonomic bottleneck, an audio feedback engine was integrated across six core operational scanning modules: Intake, Acceptance, Refining, Packing, Delivery Loading, and Dispatch.",
          "The engine plays immediate, distinct auditory cues: a clean chime for accepted units and a crisp warning buzzer for rejected, unassigned, or duplicate serials. Sound synthesis runs entirely client-side with zero network latency, ensuring audio playback never stutters or blocks the UI thread during rapid barcode scanning runs.",
        ],
      },
      {
        heading: "Hardware Lifecycle & Multi-Cycle Rework Architecture",
        body: [
          "Refurbishment facilities frequently encounter routers that fail secondary functional testing or require component rework (such as port resoldering or cosmetic casing swaps) after initial acceptance. The RPOMS Rework architecture models this cyclical reality without corrupting the historical audit trail.",
          "Routers routed into rework preserve their initial intake serial number, original batch origin, and historical test notes while initiating a secondary processing lifecycle. When reworked units re-enter the packaging line, the system enforces secondary quality-check clearances, prevents duplicate box assignments, and preserves both first-box and final-box lineage for post-delivery warranty investigations.",
        ],
      },
      {
        heading: "High-Scale Registry & Backup Restoration Verification",
        body: [
          "The router registry was load-tested at 250,000 routers on staging: sorting the first page on an indexed column took it from 160 to 200 ms to under 1 ms. Production holds the live registry alongside an 8,332-row historical archive.",
          "Disaster recovery readiness was verified through an end-to-end production dump and restore drill (1,269,977 bytes dump, SHA-256 verified). The restoration verified table schemas, row-level security policies, and trigram extensions, proving zero operational data loss and rapid recovery capability.",
        ],
      },
    ],
    status: [
      {
        label: "Delivery Tracking & Electronic Proof of Delivery (ePOD)",
        state: "implemented",
        detail:
          "Live in production since 4 November 2026. Customer portal (/cp/do/[id]), mobile digital signatures, Word DO with QR code, and private blob evidence storage.",
      },
      {
        label: "Real-Time Control Center & Production Ledger",
        state: "implemented",
        detail:
          "In production since the 6 November 2026 release: Accessory Links, Overall Progress and the append-only production ledger, written by folded CTEs inside router moves, with triggers refusing changes.",
      },
      {
        label: "Audio Feedback Scanning Engine",
        state: "implemented",
        detail:
          "Live in production across six scanning modules, providing instant auditory confirmation for rapid barcode scanning.",
      },
      {
        label: "Dashboard (English / Arabic)",
        state: "implemented",
        detail: "Live in production. Reading is never blocked, so every figure and chart renders from real data.",
      },
      {
        label: "Daily Production Report",
        state: "implemented",
        detail: "Live in production. Writes report data and deducts stock in the same step.",
      },
      {
        label: "Ecommerce request portal",
        state: "implemented",
        detail:
          "Runs as a separate, locked-down build of the same code. The full Ecommerce module, including registering unknown routers on transfer and stored model codes, is in the production release of 28 September 2026.",
      },
      {
        label: "Centralised router-model configuration",
        state: "available",
        detail:
          "In the production release of 28 September 2026: one model record shared by inventory, the registry and Ecommerce, Super Admin-confirmed request codes, and derived configuration-health checks. Its writes sit behind the same deployment-level write lock as the registry.",
      },
      {
        label: "Serial registry, packing, delivery and paperwork, workforce, inventory",
        state: "implemented",
        detail:
          "Live in production. The deployment-level write lock that held these screens before programme sign-off is no longer in the code.",
      },
      {
        label: "Transaction pooler and connection diagnostics",
        state: "implemented",
        detail:
          "Production connects to Supabase through the transaction pooler, confirmed by the live health endpoint, after a session-pooler exhaustion incident on 26 September 2026.",
      },
      {
        label: "Audit remediation, audit log, environment guard, login throttle",
        state: "implemented",
        detail:
          "Released to production on 28 September 2026, with CI passing on main and a successful Vercel production deployment.",
      },
      {
        label: "Separate staging database and verified backup restoration",
        state: "implemented",
        detail:
          "Staging runs as a Vercel preview on its own database. Production backup dump (1.27 MB) and restore proven with byte-identical schema and pg_trgm extension verification.",
      },
      {
        label: "Refining and Printing workstation",
        state: "implemented",
        detail:
          "In the 20 October 2026 release: scan sessions per cleaner, duplicate protection, Today's Refiner Breakdown, Bring from Refining, Router History filters and CSV export. Its four schema-only migrations run before the build serves traffic.",
      },
      {
        label: "Google sign-in, services portal and per-service access",
        state: "implemented",
        detail:
          "In the 20 October 2026 release: Google proves identity, a Super Admin grants access per service and capability, and revocation takes effect on the next request. Optional in production; password logins keep working without its migration.",
      },
      {
        label: "Instant dashboard and packaging status",
        state: "implemented",
        detail:
          "Released 21 November 2026: open dashboards refresh over Server-Sent Events when a Daily Report is saved (on staging, an idle dashboard went from six polls a minute to none), and every packed box shows Available, On DO, Delivered or Cosmetic, derived from delivery records rather than stored.",
      },
      {
        label: "Named accounts, email verification and Supervisor access",
        state: "implemented",
        detail:
          "Deployed 23 November 2026: staff and customer registration with emailed one-time codes and password recovery beside Google sign-in, and Access Management with a Supervisor preset and per-person grants. The shared per-role password logins remain.",
      },
      {
        label: "Daily Report download",
        state: "implemented",
        detail: "Deployed 27 November 2026: the Dashboard downloads as a PDF or PNG snapshot of itself, built on demand.",
      },
      {
        label: "Employee performance, packaging inspection, attribution corrections, internal rework",
        state: "available",
        detail:
          "Deployed to production on 27 November 2026 behind per-feature switches, each of which turns on with its own database migration. Built and covered by the CI suite; activation in production is not recorded here yet.",
      },
      {
        label: "RPOMS Print Engine integration",
        state: "implemented",
        detail:
          "The Printing page links one named Print Engine tab and sends each saved scan as a label request; the engine side is live at print.rukon.dev since 19 October 2026 and the RPOMS side since the 20 October release. A full-batch run on the line is the next validation step.",
      },
    ],
    limitations: [
      "Shared per-role password logins still exist beside named accounts; actions taken through them are attributed to a role, not a person.",
      "The login throttle is per server instance, and sessions cannot be revoked individually; both need shared tables that are designed but not written.",
      "Some programme-wide baselines are still constants in code rather than settings.",
      "Workforce rows are matched by name until the stable employee IDs deployed on 27 November 2026 are switched on.",
      "Only the dashboard is translated; the admin panel is English-only.",
      "The content security policy still allows inline scripts, and the daily report form is one very large component.",
      "Navigation still differs by role, which reveals that a higher role exists. Blocked actions themselves never name it.",
    ],
    roadmap: [
      "Tokyo request-level A/B performance verification on staging Control Center.",
      "Legal review of customer-facing ePOD wording before universal rollout.",
      "Shared login throttle and server-side session revocation for the shared role logins.",
      "Foreign key from routers to boxes and a join table for Delivery Orders.",
      "A Playwright smoke test for each role.",
      "Verify the Printing to Print Engine link on the line with the B1 Pro.",
    ],
    facts: [
      { value: "3,692", label: "automated tests passing in CI" },
      { value: "219", label: "pages and API route handlers" },
      { value: "173k", label: "lines of TypeScript" },
      { value: "250,000", label: "routers in the registry load test" },
    ],
    confidentialNotice:
      "RPOMS is proprietary software built for a live operation. The screenshots on this page were captured from the real application running locally on synthetic demo data: every name, serial, customer and figure in them is fictional, and the dashboard's programme-wide totals are left out. No production data, customer details or credentials appear.",
    shareImage: {
      src: "/images/rpoms/og-rpoms.png",
      width: 1200,
      height: 630,
      alt: "The RPOMS dashboard on synthetic demo data",
    },
    links: [
      {
        label: "GitHub profile (RPOMS repository is private)",
        href: "https://github.com/tirukon015",
        external: true,
      },
    ],
    image: {
      src: "/images/rpoms-mark.png",
      srcDark: "/images/rpoms-mark-dark.png",
      alt: "RPOMS wordmark",
      variant: "mark",
    },
  },

  {
    slug: "itms",
    seoTitle: "ITMS: Inventory Management & B2B Operations Platform",
    seoDescription: "An inventory platform grown from an Excel tracker into Next.js and Supabase, with B2B documents, label printing and RPOMS and hardware integrations.",
    published: "2026-09-30",
    updated: "2026-12-20",
    name: "ITMS",
    fullName: "ITMS: BBTech's inventory management and B2B operations platform, from an Excel workflow to a connected web application",
    tagline: "The system the company's other tools connect to: four integrations over APIs, with the BBTech Laptop Tool, the Inspection Hub, the RPOMS Print Engine and RPOMS, two of them already in production.",
    summary:
      "BBTech's inventory management system for its refurbished-laptop operation, and the hub its other systems connect to. Four integrations, each with its own API contract: the BBTech Laptop Tool sends every laptop's detected hardware to the ITMS intake API, with idempotent submissions and a staff review queue (in production since 8 November 2026); the RPOMS Print Engine prints device labels through its relay and reports the real printer result back (in production since 4 October 2026); RPOMS sends completed delivery orders over an HMAC-signed server-to-server API; and the Inspection Hub, the server I run on a self-hosted Ubuntu machine, gives ITMS each laptop's hardware history, scan requests and customer returns (these two on the development branch, tested on staging). ITMS also carries device lookup, warranty claims, a customizable dashboard and a B2B module for quotations, invoices, delivery and purchase orders. It began as the BBTech Stock Tracker, an Excel workbook I maintained from July 2025; another BBTech developer built the first web version in 2026, and I have developed its modules and integrations since.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS", "Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "An inventory platform that grew from an operational Excel tracker into a Next.js and Supabase web application, which I now develop: hardware intake from the Laptop Tool, direct label printing, warranty claims, and a B2B operations module with RPOMS and Inspection Hub integrations.",
      role: "Developer: Modules, Integrations & Excel Automation",
      roleScope: "Excel formulas and VBA; Laptop Tool intake API and review queue; Print Engine integration; dashboard and warranty claims; B2B operations module; RPOMS and Inspection Hub integrations",
      context: "BBTech (Blue Bee Technologies), Cyberjaya. The first web version was built by another BBTech developer; I have developed its new modules and integrations since late 2026.",
      highlights: [
        "Grew the BBTech Stock Tracker (Excel) with dynamic group SKU formulas (LET, TEXTJOIN), duplicate barcode checks and VBA logs of every status change",
        "Built hardware intake from the BBTech Laptop Tool: an API with idempotent submissions, hardware duplicate matching and a staff review queue, deployed to production on 8 November 2026",
        "Connected ITMS to my RPOMS Print Engine for direct label printing, with CSV export, deployed on 4 October 2026 (commit 0f67de6)",
        "Added a customizable dashboard, warranty claims with shareable claim links, device lookup and bulk printing (on main since 27 November 2026)",
        "Built a B2B operations module: quotations, proforma invoices, delivery and purchase orders, credit notes, server-generated PDFs, an Excel import wizard with a dry run, receivables ageing and a backup and restore center, tested on staging in December 2026",
        "Built the ITMS side of a signed delivery-order API for RPOMS and of laptop hardware history from the Inspection Hub; 539 automated tests passing in CI on 13 December 2026",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Supabase (PostgreSQL)", "Vitest", "Microsoft Excel / VBA", "Web Bluetooth (via Print Engine)"],
    },
    role: "Developer: Modules, Integrations & Excel Automation",
    roleScope: "Excel formulas and VBA; Laptop Tool intake API and review queue; Print Engine integration; dashboard and warranty claims; B2B operations module; RPOMS and Inspection Hub integrations",
    period: "2025 – present (Excel tracker July 2025; web application 2026; my modules and integrations since Oct 2026)",
    affiliation: "BBTech (Blue Bee Technologies Sdn. Bhd.)",
    confidential: true,
    kind: "professional",
    tier: "connected",
    home: {
      line: "An inventory platform for a refurbished-laptop operation, grown from an Excel workflow into a connected web application.",
      points: [
        "Laptop intake API and staff review queue, in production since November 2026",
        "Direct label printing through the Print Engine, warranty claims and a customizable dashboard",
        "B2B documents and RPOMS delivery-order sync, built and tested on staging",
        "539 automated tests passing in CI"
      ]
    },
    image: {
      src: "/images/itms-mark.png",
      srcDark: "/images/itms-mark-dark.png",
      alt: "ITMS Inventory Management System logo",
      variant: "mark",
    },
    shareImage: {
      src: "/images/itms/og-itms.png",
      width: 1200,
      height: 630,
      alt: "ITMS Inventory Management System logo",
    },
    ecosystem: {
      label: "Connected systems",
      systems: [
        {
          name: "RPOMS Print Engine",
          relation: "Label printing, in production",
          summary:
            "My Web Bluetooth label-printing workstation. ITMS opens its relay page to print device QR labels; the Print Engine drives the printer and reports the real result back.",
          slug: "rpoms-print-engine",
        },
        {
          name: "BBTech Laptop Tool",
          relation: "Hardware intake, in production",
          summary:
            "The portable Windows QC utility sends each laptop's detected hardware to the ITMS intake API, or as a single QR code for offline intake, where staff review it before a device is created.",
          slug: "bbtech-laptop-tool",
        },
        {
          name: "RPOMS",
          relation: "Delivery orders, receiving side tested on staging",
          summary:
            "ITMS receives completed RPOMS delivery orders over a signed server-to-server API, with the official document attached; staff match, approve and print them in ITMS.",
          slug: "rpoms",
        },
        {
          name: "Inspection Hub",
          relation: "Hardware history; the Hub is in production",
          summary:
            "The Laptop Tool's server side keeps every laptop's scans and hardware changes. ITMS shows that history on the device, can request a new scan and opens customer returns, without letting Hub data create or change a device.",
          slug: "inspection-hub",
        },
      ],
    },
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vitest", "Microsoft Excel / MS365", "VBA macros", "Web Bluetooth (via Print Engine)"],
    techGroups: [
      { label: "Excel phase (my work)", items: ["Microsoft Excel / MS365", "Dynamic formulas (LET, lookups, TEXTJOIN)", "VBA macros", "Data validation", "Conditional formatting", "User documentation"] },
      { label: "Web application", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase (PostgreSQL, row-level security)", "Vitest"] },
      { label: "Modules I built", items: ["Laptop Tool intake API and review queue", "Customizable dashboard", "Warranty claims", "B2B documents and server-generated PDFs", "Excel / CSV import wizard", "Backup and restore center"] },
      { label: "Integrations (my work)", items: ["RPOMS Print Engine relay", "RPOMS delivery orders (HMAC-signed API)", "Inspection Hub hardware history", "BBTech Laptop Tool (API and offline QR)"] },
    ],
    highlights: [
      "Four systems integrated with ITMS over APIs: Laptop Tool hardware intake and Print Engine label printing in production; RPOMS delivery orders (HMAC-signed) and Inspection Hub hardware history tested on staging",
      "The operation first ran on the BBTech Stock Tracker, a macro-enabled Excel workbook I enhanced with dynamic group SKU generation and automated VBA status logging",
      "The first web ITMS was built from that process by another BBTech developer in 2026; I moved from troubleshooting it to developing its new modules",
      "Laptop Tool intake went to production on 8 November 2026: idempotent submissions, hardware duplicate matching and a review queue, so no laptop enters inventory without a person approving it",
      "Direct thermal label printing through my Print Engine, from the new-device form, the device details and the device drawer (commit 0f67de6)",
      "A B2B operations module for quotations, proforma invoices, delivery and purchase orders and credit notes, with server-generated PDFs, an import wizard that never merges two customers without confirmation, and a backup and restore center",
      "A signed API for delivery orders from RPOMS and laptop hardware history from the Inspection Hub, with ITMS keeping ownership of its own records",
    ],
    workflow: [
      "Excel stock tracker in daily use",
      "First web version by another developer",
      "Laptop Tool intake and review queue",
      "Label printing through the Print Engine",
      "Dashboard, warranty claims and B2B operations",
      "Delivery orders from RPOMS, hardware history from the Inspection Hub",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "ITMS is the inventory management system for BBTech's refurbished-device operation: devices are received, identified by barcode and group SKUs, moved through their stages, and sold or handled under warranty. It now also covers the business documents around those sales, and it is where BBTech's other systems hand their data over. This page is about how it got there and what my part in it has been, which grew from phase to phase.",
        ],
        note: "The first version of the web application was written by another BBTech developer. The modules and integrations described on this page are mine; the system's internals are not shown because it is internal company software.",
      },
      {
        heading: "The Excel workflow",
        body: [
          "Before any web application, the operation ran on the BBTech Stock Tracker, a macro-enabled Excel workbook that went live on 1 July 2025. I worked on it as a small product, and its own change history records versions from June 2025 to January 2026: splitting receiving, technician and e-commerce work into separate sheets; generating barcode SKUs from the serial, model and specification; group SKUs so e-commerce could list variants together on Easystore; switching long SKUs to QR codes; and tracking cost, sell price, sold date and warranty end date.",
          "The automation lived in formulas and VBA. A macro logs each status change with the timestamp, the time spent in the previous stage and the person who made the change, so the time each department took could be measured. An Update button lets staff scan a SKU and edit its record without touching formula-driven cells. A user guide explains which columns are formulated, which are drop-downs and which are free text, and how to extend the drop-down lists, and several versions were changes users asked for. Labels were printed from it on a NIIMBOT printer, the same printer the Print Engine later drives.",
          "The team ran the operation on it and shared it as a weekly submission. It is also where I learned the process itself, which is what still makes me useful when the web system misbehaves.",
        ],
      },
      {
        heading: "The web application",
        body: [
          "BBTech then moved the workflow into a web application. I was committed to other BBTech projects at the time, so another developer built the first web ITMS: a Next.js, TypeScript and Supabase application covering devices, SKU generation, sales, warranty, members, audit history and reporting.",
          "I did not write that first version, and this portfolio does not claim it. Once it was released I became involved again, first troubleshooting and fixing problems as the team used it, then building new parts of it.",
        ],
      },
      {
        heading: "Hardware intake from the Laptop Tool",
        body: [
          "Laptops used to be typed into inventory by hand, and generated stock tags hid the fact that the same laptop had come back for a second refurbishment. The BBTech Laptop Tool already reads a laptop's firmware serial and hardware; I built the ITMS side that receives it.",
          "A laptop arrives either through the intake API, where each submission carries its own request id so a retry cannot create a second record, or as a single QR code scanned at the bench for laptops without a network. Nothing goes straight into inventory: submissions land in a review queue, are matched against existing hardware to catch duplicates, and a member of staff decides. It went to production on 8 November 2026.",
        ],
      },
      {
        heading: "Solving label printing",
        body: [
          "Label printing was one of the problems I took on, and my manager asked me to solve it. Rather than patch around it inside ITMS, I built the RPOMS Print Engine: my own, independently developed browser workstation that drives a NIIMBOT B1 Pro thermal printer over Web Bluetooth, with a device-label module for BBTech's QR labels and a relay page that other applications print through.",
          "I built the ITMS side of that integration, merged and deployed on 4 October 2026 (commit 0f67de6): a small print service that validates a device's barcode and group SKUs and opens the relay, and print buttons on the new-device form, the device details and the device drawer, plus a printer-setup button in the devices header. ITMS never talks to the printer; the open, connected Print Engine does, and reports the real result back. Bulk printing and a printer status indicator followed in November.",
        ],
      },
      {
        heading: "Dashboard, warranty and B2B operations",
        body: [
          "On main since 27 November 2026: a dashboard whose widgets each person arranges and keeps, warranty claims with a public claim page and shareable claim links, a device lookup with model-variant search, and business reporting.",
          "The largest piece is a B2B operations module, built on the development branch and tested on staging in December 2026. It covers quotations, proforma invoices, delivery orders, purchase orders and credit notes, each with its own numbering, and produces the company's official documents as PDFs on the server from versioned templates. An Excel and CSV import wizard brings in the history the team kept in spreadsheets: a dry run lists every row that needs a decision first, and it never combines two spellings of a customer, or treats another customer's document as the same record, without a person confirming it. Customer statements, receivables ageing, quotation follow-ups and a management overview sit on top, and a backup and restore center checks that backups happen and says so in words when one fails.",
          "Access is permission-based and checked on the server, so an action the server would refuse is not offered in the first place.",
        ],
      },
      {
        heading: "Integrations: RPOMS and the Inspection Hub",
        body: [
          "ITMS now has a receiving side for delivery orders from RPOMS, the operations platform I built for the router programme. Each request is signed with a shared secret and a timestamp, the RPOMS record id rather than the printed DO number identifies the order, and a revision number tells a retry from a real change. ITMS keeps the first official document it receives for each revision and never replaces it, and never calls RPOMS back. Staff match, approve and print the orders in ITMS. The receiving side was tested on staging in December 2026; the sending side in RPOMS is not released yet.",
          "The Inspection Hub, the server side of my BBTech Laptop Tool and in production since December 2026, keeps the hardware history of every laptop the Tool scans. ITMS shows that history on the device, can ask the Hub for a new scan, and opens customer returns with their warranty claim. A laptop is linked to a device only on an exact firmware serial, or on the asset number when the serials do not contradict it; when two candidates fit, nothing is linked and an administrator chooses. Hub data never creates or changes a device, and ITMS sends the Hub only reference numbers and the reason staff typed, never a customer's name, phone, address or price.",
        ],
      },
    ],
    status: [
      {
        label: "BBTech Stock Tracker (Excel)",
        state: "implemented",
        detail: "Live from 1 July 2025 and used operationally, including weekly submissions; superseded by the web ITMS.",
      },
      {
        label: "Web ITMS",
        state: "implemented",
        detail: "In use at BBTech. First version by another BBTech developer; I develop its new modules and integrations.",
      },
      {
        label: "Laptop Tool intake API & review queue",
        state: "implemented",
        detail: "Deployed to production on 8 November 2026: idempotent submissions, offline QR intake, hardware duplicate matching and a staff review queue.",
      },
      {
        label: "Label printing through the Print Engine",
        state: "implemented",
        detail: "Deployed on 4 October 2026 (commit 0f67de6); print buttons on the device drawer, details and new-device form, plus CSV export.",
      },
      {
        label: "Dashboard, warranty claims and device lookup",
        state: "implemented",
        detail: "On main since 27 November 2026, committed from the running server.",
      },
      {
        label: "B2B operations module",
        state: "available",
        detail: "Built on the development branch and tested on staging in December 2026; not yet released to production.",
      },
      {
        label: "RPOMS delivery-order sync",
        state: "available",
        detail: "ITMS receiving side of a signed server-to-server API, tested on staging in December 2026; the RPOMS sender and the production release are still to come.",
      },
      {
        label: "Inspection Hub hardware history",
        state: "available",
        detail: "ITMS side built on the development branch in December 2026; the Hub itself has been in production since 5 December 2026.",
      },
      {
        label: "Automated test suite",
        state: "implemented",
        detail: "539 tests passing and 1 skipped across 51 test files, with a successful build, in the CI run of 13 December 2026 on the development branch.",
      },
    ],
    facts: [
      { value: "539", label: "automated tests passing" },
      { value: "4", label: "connected systems, 2 in production" },
      { value: "5", label: "B2B document types" },
    ],
    limitations: [
      "ITMS is internal company software, so there is no public link or screenshot.",
      "The Excel tracker is internal and contains operational data, so it is described rather than shown.",
      "The B2B module and the RPOMS and Inspection Hub integrations are not in production yet. CI on main last failed at the build step (27 November 2026); the development branch passes tests and build.",
    ],
    confidentialNotice:
      "ITMS is BBTech's internal software. Its first web version was developed by another BBTech developer; this page describes the Excel tracker I worked on and the modules and integrations I built, at a level that is safe to share publicly, with no internal screenshots, data or credentials.",
    roadmap: [
      "Release the B2B operations module and the RPOMS delivery-order sync from staging to production.",
      "Connect ITMS to the production Inspection Hub so hardware history and customer returns appear on each device, and release the RPOMS sending side.",
      "Validate label printing on the line with the real printer across a full batch.",
    ],
    links: [
      {
        label: "RPOMS Print Engine case study",
        href: "/work/rpoms-print-engine",
      },
      {
        label: "RPOMS case study",
        href: "/work/rpoms",
      },
      {
        label: "BBTech Laptop Tool case study",
        href: "/work/bbtech-laptop-tool",
      },
      { label: "Inspection Hub case study", href: "/work/inspection-hub" },
    ],
  },

  {
    slug: "rpoms-print-engine",
    seoTitle: "RPOMS Print Engine: Web Bluetooth Label Printing",
    published: "2026-09-25",
    updated: "2026-12-03",
    name: "RPOMS Print Engine",
    fullName: "Offline-first label printing workstation for the RPOMS refurbishment line",
    tagline: "Scan a router, and the right label prints: a browser app that drives a Bluetooth thermal printer with no server in the loop.",
    summary:
      "A TypeScript and React Progressive Web App that turns any PC with Chrome and Bluetooth into a label station for a NIIMBOT B1 Pro. A USB scanner reads a router serial, a prefix-and-length rule names the model, a fixed 50 by 30 mm template is rendered to the printer's raster and printed over one persistent Web Bluetooth session. The print path never touches the network, the app boots offline from cache and IndexedDB, and a Node.js and PostgreSQL backend adds Google sign-in, device provisioning and sync. Deployed on a self-hosted Ubuntu server behind nginx, with a second module that prints QR device labels for BBTech's inventory system, ITMS, and a link through which RPOMS sends router labels to the running engine tab. My own independent project: 430 app tests passing in CI on 29 November 2026, and 39 backend tests in the last CI run that executed them, on 10 November 2026.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS", "Web Apps / Software"],
    hrOverview: {
      valueProposition: "Offline-first browser workstation that drives a thermal Bluetooth printer with zero server latency on the production line.",
      role: "Sole Developer",
      roleScope: "Hardware Protocol Driver, Canvas 2D Renderer, Offline PWA & Backend",
      context: "Blue Bee Technologies × ERTH × Maxis programme (Hardware workstation)",
      highlights: [
        "Eliminated manual phone apps and spreadsheets with a single-scan-to-print browser workstation",
        "Deterministic model identification from barcode serial prefix and length without network calls",
        "Offline-by-construction PWA architecture booting and printing from service worker and IndexedDB",
        "Continuous Web Bluetooth session management eliminating paper rewind and feed jitter between labels",
        "Canvas-first template editor with automated raster hash freezing to guarantee physical label alignment",
        "Deployed and running on a self-hosted Ubuntu server (nginx, systemd, PostgreSQL) with Google sign-in, role-gated admin pages, sign-in rate limiting and an audit log",
        "A relay page lets another web application send a label to the open, connected workstation, which is how BBTech's ITMS prints device labels",
        "Verification: 430 app tests passing in CI on 29 November 2026 and 39 backend tests in the last CI run that executed them (10 November), with a simulated printer, headless Chrome checks and PostgreSQL store tests",
      ],
      technologies: ["TypeScript", "React 19", "Web Bluetooth", "Canvas 2D", "IndexedDB", "Vite 8", "Workbox", "Vitest"],
    },
    role: "Sole Developer",
    roleScope: "Hardware Protocol Driver, Canvas 2D Renderer, Offline PWA & Backend",
    period: "September 2026 – present (deployed; hardware validation in progress)",
    affiliation: "Blue Bee Technologies Sdn. Bhd., ERTH × Maxis programme",
    confidential: false,
    kind: "professional",
    tier: "connected",
    home: {
      line: "A standalone printing service that turns any PC with Chrome into a label station for a NIIMBOT B1 Pro, used by RPOMS and ITMS.",
      points: [
        "Browser-to-printer over Web Bluetooth; the print path works offline",
        "Barcode SKU and group SKU QR labels on a fixed 50 × 30 mm template",
        "A relay page through which other applications print and get the real result back",
        "Node.js, TypeScript and PostgreSQL backend on a self-hosted Ubuntu server"
      ]
    },
    ecosystem: {
      label: "Related systems",
      systems: [
        {
          name: "ITMS",
          relation: "BBTech inventory system, printing integration live",
          summary:
            "BBTech's inventory management system, developed by another developer and supported by me. It prints device labels through this engine's relay; merged and deployed on 4 October 2026.",
          slug: "itms",
        },
        {
          name: "RPOMS",
          relation: "Parent system, router labels through the RPOMS link",
          summary:
            "RPOMS's Printing page opens one named Print Engine tab and sends each saved scan as a label request over a first-party channel; the tab holding the connected printer answers. Live on the engine side since 19 October 2026.",
          slug: "rpoms",
        },
      ],
    },
    tech: [
      "TypeScript",
      "React 19",
      "Vite 8",
      "Web Bluetooth",
      "Canvas 2D",
      "IndexedDB",
      "Service worker (Workbox)",
      "Node.js 24",
      "PostgreSQL",
      "Google OpenID Connect",
      "nginx / Ubuntu",
      "Vitest",
    ],
    techGroups: [
      {
        label: "Workstation app",
        items: ["TypeScript", "React 19", "Vite 8", "Tailwind CSS v4", "Lucide icons"],
      },
      {
        label: "Print engine (framework-free core)",
        items: ["Web Bluetooth", "NIIMBOT B1 Pro protocol", "Canvas 2D rendering", "Code 128 encoder", "qrcode", "Print queue", "Web Worker timers", "BroadcastChannel relay", "Structured tracing"],
      },
      {
        label: "Offline & storage",
        items: ["IndexedDB", "Service worker (vite-plugin-pwa / Workbox)", "Web app manifest"],
      },
      {
        label: "Backend (optional)",
        items: ["Node.js 24 http", "PostgreSQL (pg)", "Google OIDC with PKCE", "HMAC-signed sessions", "Device tokens"],
      },
      {
        label: "Hosting",
        items: ["Self-hosted Ubuntu server", "nginx", "systemd", "Deploy, backup and restore scripts"],
      },
      {
        label: "Verification",
        items: ["Vitest", "fake-indexeddb", "Simulated printer", "Headless Chrome (DevTools protocol)", "GitHub Actions"],
      },
    ],
    highlights: [
      "One scan prints one label: Enter completes the scan, there is no second click, no preview in Fast mode and no lookup of the serial anywhere",
      "Model detection is prefix plus length with the longest prefix winning; an unknown serial says so and nothing prints",
      "One Bluetooth session for the whole shift: queued labels go out as one continuous printer job and each is marked complete as the printer's page counter passes it",
      "A job the printer accepted but did not confirm is marked Uncertain and left to a person; nothing is ever reprinted automatically",
      "The four shipped label templates are frozen by a test that hashes their JSON and rendered raster; a design change fails the build",
      "A guard test fails if anything in scan → print makes a network request",
      "Boots and renders from cache with the network unplugged, proven by an automated headless-Chrome test that cuts the connection and reloads",
      "Google is the identity provider, RPOMS the authority: users start pending, administrators activate them, workstations are provisioned with revocable hashed device tokens",
      "RPOMS link: an RPOMS page opens one named engine tab, which answers label requests itself over a first-party BroadcastChannel from allow-listed RPOMS origins; a lost answer is reported as unknown, never as printed",
      "Category-based template routing: an RPOMS print request can carry a category that an administrator has mapped to a label template; with no category, or none usable, the label prints with the default template choice (added 27 to 29 November 2026)",
      "Releases are gated: migrations are a separate approved step, deploys run typecheck, tests and builds before the service restarts, restores never drop the live database, and the health endpoint reports the deployed commit",
    ],
    workflow: [
      "Scan the router",
      "Detect the model from the serial",
      "Resolve and render the frozen template",
      "Queue behind whatever is printing",
      "Print over the open Bluetooth session",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "On the refurbishment line that RPOMS runs, every processed router gets a sticker with its model name and its serial number as a barcode, and every packed box gets one with its number as a QR code. The printer is a NIIMBOT B1 Pro, a small Bluetooth thermal printer for 50 by 30 mm labels. The Print Engine is the workstation that produces those labels: a Progressive Web App that runs in Chrome or Edge, talks to the printer over Web Bluetooth, and keeps working when the internet does not.",
          "It was built standalone first, with an explicit boundary for RPOMS, so the printer protocol, the label rendering and the queue could be tested and validated without touching a system in daily use. RPOMS has sent router labels across that boundary since 19 October 2026.",
        ],
        figures: [
          {
            src: "/images/rpoms-print-engine/router-fast-print.png",
            alt: "The Router page of the RPOMS Print Engine: a large scan field, a status card reading NIIMBOT B1 Pro Not connected with a Connect button, and an empty print queue beside it.",
            width: 1440,
            height: 900,
            caption: "The worker's whole screen: a scan field, the printer state, the queue. Nothing technical.",
          },
        ],
      },
      {
        heading: "Problem",
        body: [
          "The vendor's route to this printer is its own phone app, fed in practice by a spreadsheet that worked out the model from the serial. That is one interaction per label, on a phone, with the model logic living in a formula. It does not follow a worker who scans one router after another, and it puts the correctness of every label on transcription.",
          "The requirement was blunt: scan a serial with the USB scanner, and the correct label comes out. Continuously, on an ordinary PC, without a vendor app, a spreadsheet or a server between the scan and the printer.",
        ],
      },
      {
        heading: "Constraints that shaped it",
        body: [
          "Web Bluetooth is the only way to reach a Bluetooth printer from a browser without an installer, and it comes with limits: Chromium browsers on desktop only, HTTPS or localhost, and a native device chooser that the page cannot style or open on its own. The app is designed around those limits rather than against them: the chooser is Chrome's, and everything before and after it is the app's.",
          "The label design was locked from the start. The owner had a template that matched the labels already in use, and the brief for every later change was that the physical output must not move. That constraint became a test: the JSON and the rendered raster of each shipped template are hashed against a baseline, and any difference fails the suite.",
          "Printing had to be independent of everything else. The line cannot stop because a server is down or the internet is out, so the critical path from scan to printer is local by construction, and a test proves it makes no network request.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "A scanner service bound to one input field completes a scan on Enter, Tab, whitespace, an inserted line break or a short pause after machine-speed characters, so scanners with different suffix settings all work and a person typing is never auto-submitted. The workflow detects the model, resolves the template and renders it in a promise chain, so scans made while a label is printing are processed in order rather than lost.",
          "Detection is a rule table: a serial prefix and an exact length name a model, and the longest matching prefix wins. There is no lookup of the serial in a database, deliberately; the line prints for any router that matches a rule, and an unknown serial produces the message “No matching detection rule.” and nothing else.",
          "The queue keeps one printer session open. Labels waiting while the printer is busy are sent as one continuous printer job with two pages of look-ahead, which is what stops the paper feeding out and pulling back between labels. The driver polls the printer's page counter and reports it; the queue marks each label complete as the counter passes it. If a link drops after the printer accepted a job, the labels the counter did not reach are marked Uncertain and wait for a person to choose Reprint or Discard.",
        ],
        figures: [
          {
            src: "/images/rpoms-print-engine/detection-rules.png",
            alt: "The Detection rules page: a form to add a rule with prefix, length and model name, a test field showing a serial matched to Kaon AR2140 with its prefix and length, and a table of the current rules.",
            width: 1440,
            height: 900,
            caption: "Detection rules: prefix plus length, longest prefix wins. The test field shows what a scan would resolve to, without printing.",
          },
        ],
      },
      {
        heading: "Template editor",
        body: [
          "Administrators edit templates in a canvas-first editor: the label fills the screen, a floating icon toolbar adds text, images, barcodes, QR codes, lines and rectangles, and layers and properties live in drawers that stay closed until asked for. A contextual toolbar above the selected element shows only that element's controls. Fields appear as human-readable chips, Serial number and Model, with the template's own syntax kept under Advanced.",
          "The editor changes the administrator's draft only. The shipped templates cannot change unnoticed, because the freeze test compares their rendered raster with the accepted baseline on every run.",
        ],
        figures: [
          {
            src: "/images/rpoms-print-engine/templates-editor-canvas.png",
            alt: "The template editor with the router label filling the canvas: Maxis logo, divider, model text, Code 128 barcode and serial text. A floating toolbar sits above the label and a zoom control below it.",
            width: 1440,
            height: 900,
            caption: "The editor with nothing selected: the label is the product, the tools float.",
          },
          {
            src: "/images/rpoms-print-engine/ui-drawers-open.png",
            alt: "The template editor with the model text selected: a contextual toolbar with font, size, bold and alignment controls, the layers drawer open on the left, and the properties drawer open on the right showing the Model field as a chip.",
            width: 1440,
            height: 813,
            caption: "Selecting the model text: a contextual toolbar, the layers drawer and the inspector with field chips rather than template syntax.",
          },
        ],
      },
      {
        heading: "Offline by construction",
        body: [
          "The first online visit installs a service worker that caches the whole build, including the fonts and the logo the templates need. Templates, detection rules, settings, print history and pending changes live in the workstation's IndexedDB. After that, the employee opens the app and works; with the network unplugged, the app boots from cache, detects, renders and prints from local data.",
          "An automated test proves it: headless Chrome loads the built app online, waits for the worker, cuts the network at the protocol level, reloads, and checks that the Router page boots, the template renders from cache and the diagnostics panel reports Offline Ready.",
        ],
        figures: [
          {
            src: "/images/rpoms-print-engine/system-offline-ready.png",
            alt: "The administrator's System panel showing Offline Ready: YES, with rows for cached assets, service worker, local database, detection rules, templates, Bluetooth, pending sync and last sync, and an Offline indicator in the header.",
            width: 1440,
            height: 900,
            caption: "The administrator's readiness check, captured with the network cut: everything the print path needs is local.",
          },
        ],
      },
      {
        heading: "Identity, provisioning and sync",
        body: [
          "For a fleet of stations, an optional backend on the company's own Ubuntu server provides Google sign-in, RPOMS authorisation, device provisioning and synchronisation. Google is the identity provider; RPOMS decides who may print. A new user starts pending unless allow-listed, an administrator activates them, and the first active login silently provisions the workstation with a device identity and a revocable, hashed token. The local session then keeps the station usable offline for thirty days after its last online check.",
          "Sync is local-first and runs on its own timer, never on the print path: local writes happen first, the engine pushes print history and edits, then pulls configuration when the server has a newer version. The conflict policy is written down: templates last-writer-wins by timestamp with the losing local edit kept beside the winner, rules server-wins with a local backup, settings never synced. Without a backend URL the app runs standalone, which is how the hardware work is done.",
          "Sync was hardened after the 19 October build, on 27 and 28 November 2026. An event the server refuses five times is parked: kept with its reason, no longer sent, and no longer holding back newer events. Network failures never count towards that. A workstation left holding sync data it can never send now offers one confirmed in-app action that discards the unsent sync data and resyncs from the server, leaving the session, device identity, print history and settings alone.",
        ],
        note:
          "The backend was built and tested against a fake identity provider and an in-memory store, then deployed: it now runs on a self-hosted Ubuntu server behind nginx and systemd, with a PostgreSQL store and Google sign-in configured, and its health endpoint reports both. The PostgreSQL store tests also run in CI against a real Postgres 16. A complete production sign-in, activation and provisioning round trip has not yet been recorded.",
      },
      {
        heading: "Device labels and a print relay for other applications",
        body: [
          "A second module came from a different problem. Label printing had become an issue for ITMS, BBTech's inventory management system, and my manager asked me to solve it. The module prints a QR code of each device's barcode SKU with its group SKU and logo. It has its own dashboard, quick and direct print pages, job history, printers, templates and settings, and access to each module is approved per user by a super admin and enforced on the server.",
          "A third operation was added on 27 and 28 November 2026, for super administrators only: a standalone label designer for 50 by 30 mm labels, with its own templates, print runs and history. It is local only. Its data stays on the workstation and is never synchronised, so it has no server API.",
          "Other web applications print through a relay page rather than talking to the printer. The calling site opens the relay with the label data, the relay hands the job over a same-origin BroadcastChannel to the Print Engine tab that already holds the Bluetooth connection, and a Web Lock makes sure exactly one open tab answers. The relay waits for the printer's actual result and reports it back, and it refuses outright when no printer is connected or the queue is paused, rather than reporting a queued job as printed.",
          "I also built the other side of that integration in ITMS, a Next.js and Supabase application developed by another BBTech developer, which I support and maintain: a small print service that validates the SKUs and opens the relay, and print buttons on the new-device form, the device details and the device drawer. The Print Engine itself, including this module, is my own independent development.",
        ],
        note: "The ITMS changes were merged into ITMS and deployed on 4 October 2026.",
      },
      {
        heading: "Things that went wrong, and what they taught",
        body: [
          "The printer fed the paper out and pulled it back between labels. The cause was one printer job per label; the fix was multi-page jobs with look-ahead, and continuous printing became the default. Matching the device's own session model mattered more than any timing tweak.",
          "A scanner did not send Enter, so six serials arrived as one value and were rejected. A scanner-test panel that records raw key events showed what the device actually sent, and the scan service now ends a scan on any of the suffixes scanners use.",
          "The offline build cached nothing, silently. The worker was active, the cache was empty, and the reload showed Chrome's error page. Attaching to the service worker over the DevTools protocol exposed a Workbox error about a duplicate precache entry for the logo, listed once by a glob and once explicitly. Verify what the worker cached, not whether it registered.",
          "A performance gate flagged regressions on metrics of a few milliseconds for identical code. Single runs of that size are timer jitter; the gate now compares medians of three runs and ignores anything under a ten-millisecond floor.",
          "Labels slowed from about four seconds to thirteen or more whenever the workstation's tab was in the background. Chrome throttles timers in hidden tabs, and the Bluetooth pacing and status polls were plain timers. Those waits now run in a dedicated Web Worker, which is not throttled the same way: fifty ten-millisecond waits in a hidden tab went from 49.5 seconds to 0.84, and labels returned to about four seconds.",
        ],
      },
      {
        heading: "Testing and verification",
        body: [
          "430 app tests and 39 backend tests run without a printer: a simulated B1 Pro speaks the documented protocol, so framing, identification, the print sequence, error codes, disconnect recovery, the queue, both workflows, storage, offline readiness, auth, sync and the backend are all exercised in Node. The template freeze test and the no-network guard run with them, a GitHub Actions workflow fails if the freeze baseline changes, and the PostgreSQL store tests run against a Postgres 16 service in CI. The app figure is from the CI run of 29 November 2026; the backend figure is from 10 November, the last CI run that executed the backend tests.",
          "Two headless-Chrome scripts check what unit tests cannot: the offline boot, and the editor's behaviour at desktop, tablet and phone widths. A benchmark tool runs the pipeline at the pre-build baseline and at the current tree and fails on regressions.",
          "On the real printer, the B1 Pro connected, identified itself as model 4097 with a 576-dot head, and printed a router label with every acknowledgement in a session on 24 September 2026. The multi-label, scanner and offline runs on hardware are the next validation step, and the app records the timings for them itself.",
        ],
        figures: [
          {
            src: "/images/rpoms-print-engine/ui-desktop-collapsed.png",
            alt: "The template editor with the template list collapsed to a narrow icon rail on the left, giving the label canvas the full width.",
            width: 1440,
            height: 900,
            caption: "One of the states the headless UI check verifies: the template list collapsed to an icon-only rail, with the canvas reclaiming the width.",
          },
        ],
      },
    ],
    status: [
      {
        label: "Scan-to-print, detection, queue, templates, editor",
        state: "implemented",
        detail:
          "Complete and covered by the automated suite. Verified on the real printer once: connection, identification and one router label with every acknowledgement.",
      },
      {
        label: "Continuous printing on the physical printer",
        state: "available",
        detail:
          "Implemented and tested against the simulated printer. The 10, 25, 50 and 100-label runs and the scanner-order runs on the B1 Pro are the next validation step; the Hardware test page records their timings.",
      },
      {
        label: "Offline boot and printing",
        state: "available",
        detail:
          "Boot from cache and IndexedDB is proven by the automated headless test. The same run with the printer connected has not been recorded yet.",
      },
      {
        label: "Google sign-in, provisioning and sync",
        state: "available",
        detail:
          "Deployed with a PostgreSQL store and Google sign-in configured, and tested in CI against Postgres 16. A full production sign-in, activation and provisioning round trip has not been recorded yet.",
      },
      {
        label: "Device-label module and print relay",
        state: "implemented",
        detail:
          "Deployed with the engine: QR device labels, per-module access approved by a super admin, and a relay page that reports the printer's real result back to the calling site.",
      },
      {
        label: "ITMS printing integration",
        state: "implemented",
        detail:
          "Print from the new-device form, device details and the device drawer, through the relay. Merged into ITMS and deployed on 4 October 2026 (commit 0f67de6).",
      },
      {
        label: "Production deployment",
        state: "implemented",
        detail:
          "Live since 29 September 2026 at print.rukon.dev, and since October also at print.neksdev.tech with sign-in on each hostname, on a self-hosted Ubuntu server: nginx, a systemd service and PostgreSQL. The health endpoint reports the PostgreSQL store and Google sign-in.",
      },
      {
        label: "Release 1.0.1: multi-origin RPOMS link",
        state: "implemented",
        detail:
          "Released 9 November 2026 and served at print.rukon.dev (the live app bundle reports 1.0.1): several trusted RPOMS origins, RPOMS's Printing page answered from the Print Engine tab it opened, and a production engine that refuses requests from local pages. The late-November work (category-based template routing, the standalone label designer and the sync hardening) sits on master after the 1.0.1 tag.",
      },
      {
        label: "Dashboard, gated deploys, approved migrations",
        state: "implemented",
        detail:
          "Per-account statistics dashboard with RPOMS sections; deploy gates, migrations as a separately approved step, a never-drop restore and an update checker; sync pushes refused with 413 are split and oversized events parked. In the 19 October production build.",
      },
      {
        label: "Integration into RPOMS",
        state: "implemented",
        detail:
          "The RPOMS link page and tab entry answer router label requests from allow-listed RPOMS origins, live since 19 October 2026; RPOMS's Printing page uses it since its 20 October release.",
      },
    ],
    limitations: [
      "Web Bluetooth means Chrome or Edge on desktop or Android; no Firefox and no iPhone.",
      "As of 29 November 2026 the CI run on master is failing: the dependency audit and the backend typecheck steps fail, so the backend tests after the typecheck do not run, while the app typecheck, tests and build pass.",
      "Real labels have been printed on the B1 Pro, but no 10, 25, 50 or 100-label run, scanner run or offline run on the hardware is recorded yet.",
      "A device token in the workstation's IndexedDB can be read by anyone with local access to that PC; the mitigation is OS login and server-side revocation.",
      "The repository is private. Access can be granted on request.",
    ],
    image: {
      src: "/images/rpoms-print-engine-mark.png",
      srcDark: "/images/rpoms-print-engine-mark-dark.png",
      alt: "RPOMS Print Engine wordmark",
      variant: "mark",
    },
    links: [
      {
        label: "GitHub profile (Print Engine repository is private)",
        href: "https://github.com/tirukon015",
        external: true,
      },
      {
        label: "Read the article",
        href: "/blog/printing-labels-from-the-browser-over-web-bluetooth",
      },
    ],
  },
  {
    slug: "erth",
    seoTitle: "ERTH E-Waste Recycling Platform: Website Design & Build",
    seoDescription: "Website for a Malaysian e-waste recycling platform: designed, built with 3.7 kB of JavaScript, rebuilt in Next.js and optimized for search and speed.",
    published: "2026-08-25",
    updated: "2026-12-21",
    name: "ERTH",
    fullName: "ERTH: website design, production build, Next.js rebuild and optimization",
    tagline: "A website I designed, built, rebuilt and optimized: from my own design file to a production page that ships 3.7 kB of JavaScript.",
    summary:
      "I designed the website of ERTH, an e-waste collection and recycling service in Malaysia that presents itself as the country's #1 authorised collector, recognised by Jabatan Alam Sekitar (JAS). My design runs on the live site at erth.app, implemented there as a WordPress theme I contributed to. I built the production homepage from that client-approved design, kept as a self-extracting design-tool bundle, as static HTML, CSS and vanilla JavaScript on Vite: JavaScript cut from about 250 kB to 3.7 kB and images from 12.0 MB to 2.7 MB, with technical SEO, Schema.org structured data and accessibility, deployed on Vercel. I have since rebuilt the page in Next.js 16 and strict TypeScript; that rebuild is not yet deployed.",
    category: "Websites",
    categorySlug: "websites",
    categories: ["Websites"],
    hrOverview: {
      valueProposition: "Designed, implemented, rebuilt and optimized the website of a Malaysian e-waste recycling platform: my design runs on the live site, the production build ships 3.7 kB of JavaScript, and a Next.js and TypeScript rebuild is complete.",
      role: "Website Designer & Front-End Engineer",
      roleScope: "Figma UI/UX Design, Asset Extraction, Static Web Development, Technical SEO, Accessibility & Next.js Rebuild",
      context: "ERTH, e-waste collection and recycling (Cyberjaya, Malaysia)",
      highlights: [
        "Delivered Figma UI/UX design and built the production homepage for an authorized e-waste collection and recycling service in Malaysia",
        "Iterated UI design and components in Figma (ERTH V2.3), establishing responsive layouts, typography, and visual hierarchy",
        "Rebuilt the approved design into pure semantic HTML, CSS, and vanilla JS, eliminating 250 kB of prototype framework runtime",
        "Optimized media payload by more than 75%: reduced 12.0 MB image assets to 2.7 MB using WebP and responsive srcset variants",
        "Engineered comprehensive structured data: Organization/RecyclingCenter, FAQPage (16 Q&As), and WebSite Schema.org JSON-LD",
        "Rebuilt the page as a Next.js 16, React 19 and strict TypeScript application of 21 section components with typed content and structured data (local rebuild)",
      ],
      technologies: ["Figma", "HTML5", "CSS3", "JavaScript", "Vite 7", "Schema.org JSON-LD", "WebP", "axe-core", "Next.js 16", "TypeScript"],
    },
    role: "Website Designer & Front-End Engineer",
    roleScope: "Figma UI/UX Design, Asset Extraction, Static Web Development, Technical SEO, Accessibility & Next.js Rebuild",
    period: "2026 (design live on erth.app; homepage build deployed on Vercel; Next.js rebuild complete, not deployed)",
    affiliation: "ERTH (e-waste collection and recycling, Malaysia)",
    confidential: false,
    kind: "professional",
    tier: "featured",
    home: {
      line: "Designed, implemented, rebuilt and optimized the website of a Malaysian e-waste recycling platform.",
      points: [
        "Designed the website; the design runs on the platform's live site",
        "Built the production homepage with 3.7 kB of JavaScript, deployed on Vercel",
        "Rebuilt it in Next.js 16 and TypeScript (built, not yet deployed)",
        "Technical SEO, structured data, image and performance optimization"
      ]
    },
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Vite 7",
      "Schema.org JSON-LD",
      "WebP / srcset",
      "Responsive CSS",
    ],
    techGroups: [
      {
        label: "Source",
        items: ["Client-approved design-tool bundle", "Design lock", "Asset extraction"],
      },
      {
        label: "Implementation",
        items: ["HTML5", "CSS3", "Vanilla JavaScript", "Semantic HTML", "Responsive CSS", "Vite 7"],
      },
      {
        label: "Rebuild",
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript (strict)", "Tailwind CSS v4"],
      },
      {
        label: "Search & structured data",
        items: [
          "Schema.org JSON-LD",
          "Organization / RecyclingCenter",
          "FAQPage",
          "WebSite",
          "Open Graph",
          "Twitter cards",
          "Canonical URLs",
          "robots.txt / sitemap.xml",
        ],
      },
      {
        label: "Performance & accessibility",
        items: [
          "Self-hosted WOFF2 subsets",
          "WebP re-encoding",
          "srcset",
          "axe-core",
          "prefers-reduced-motion",
          "Focus management",
        ],
      },
      {
        label: "Quality & platform",
        items: ["ESLint 9", "sharp", "Post-build verification script", "Vercel"],
      },
    ],
    highlights: [
      "Prototype runtime removed: roughly 250 kB of CDN React and design-tool JavaScript replaced by 3.7 kB that only handles interaction",
      "Image payload cut from 12.0 MB to 2.7 MB by re-encoding to WebP and adding srcset variants",
      "A post-build script fails the build on a missing asset, a dead in-page link, an image without alt text, or a JSON-LD block that does not parse",
      "axe-core reports zero violations across the default, mobile, menu-open, dialog-open and disclosure-open states",
      "Head block went from no canonical, no social metadata and no structured data to all three, with three JSON-LD blocks",
      "Four real prototype defects found and fixed, including a wrapper element that closed early and rendered a heading black on near-black",
      "Zero third-party requests: every font and image is self-hosted",
    ],
    workflow: [
      "Receive the approved design file",
      "Audit the approved design",
      "Rebuild as static HTML/CSS/JS",
      "Verify the build",
      "Deploy",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "ERTH is an e-waste collection and recycling service in Malaysia, operated in partnership with Blue Bee Technologies, which presents itself as the country's #1 authorised collector, recognised by Jabatan Alam Sekitar (JAS): doorstep pickup, free shipping through Pos Malaysia, a 24/7 drop-off point in Cyberjaya, and cashless rewards. The site is a comprehensive single-page digital gateway covering residential and corporate e-waste pickups, real-time device pricing, accepted electronics catalogs, enterprise recycling compliance, and its environmental credentials.",
          "I built the production website from the design file the client approved as final: a fast, zero-bloat static page (1,076 lines of markup, 534 lines of CSS and 228 lines of JavaScript bundled by Vite), and then rebuilding it as a typed Next.js application.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "A recycling and trade-in service depends on people trusting it enough to hand over a device and the data on it. For a service that leans on its standing with Jabatan Alam Sekitar, the page has to make the process, the pricing, the eligibility rules and the handling of personal data legible before someone commits to anything.",
          "The approved design existed only as a self-extracting design-tool bundle: fonts, images and markup encoded as base64 inside script blocks, unpacked in the browser at runtime, with React and Babel pulled from a CDN and a runtime that re-rendered inline styles on every state change. It demonstrated the design. It was not a website anyone should ship.",
        ],
      },
      {
        heading: "Context",
        body: [
          "The client's decision was that one design file was final and every earlier revision was superseded. That made the brief unusually precise: not build something like this, but ship exactly this, correctly.",
          "A locked design is the interesting constraint. Meeting a long list of content, search and accessibility requirements is straightforward if you are allowed to add sections. Meeting them inside a design nobody may change is a different problem, and it is the one this build was.",
        ],
      },
      {
        heading: "My Role",
        body: [
          "My role was Figma UI/UX Designer and Website Developer for the ERTH homepage. The engagement spanned both visual design in Figma and front-end implementation: translating client brand requirements into responsive UI components, and building a fast, accessible production website that earns trust quickly and holds up on mobile.",
          "On the design side, I prototyped the interface in Figma (ERTH V2.3), refining component typography, color contrast, and layout hierarchy. On the engineering side, I extracted assets, eliminated 250 kB of unnecessary prototype framework runtime, and authored clean, semantic HTML, CSS, and vanilla JS with full technical SEO and Schema.org structured data. Afterwards, I created a typed Next.js 16 / React 19 rebuild in strict TypeScript with 21 modular section components, a booking dialog with focus management, and accessible landmarks.",
        ],
        note:
          "Developed while employed at Blue Bee Technologies, which operates ERTH. The static Vite build is the live deployed production site (erth-homepage.vercel.app); the typed Next.js and TypeScript rebuild is a local engineering asset.",
      },
      {
        heading: "Engineering Approach",
        body: [
          "The stack decision was to remove rather than add. A single static page does not need React, Babel, a CDN dependency or a render pass before first paint. Dropping all of it took roughly 250 kB of JavaScript out of the page and left 3.7 kB that does nothing but handle interaction.",
          "The inline styles were deliberately kept. In the approved file the inline style attributes are the design specification: every dimension, colour and clamp() lives there. Rewriting a thousand of them into class names would have introduced visual drift for no functional gain, so the markup was preserved and only the parts a static file cannot express moved into CSS.",
          "Three things had to move. Hover attributes the prototype's runtime interpreted became real hover rules. Open and closed state the prototype expressed by rewriting inline display became hidden, aria-expanded and a class, with CSS deciding appearance. And the desktop and mobile split the prototype computed from window.innerWidth in JavaScript became a media query at the same breakpoint, so the correct layout is painted on the first frame instead of after hydration.",
        ],
      },
      {
        heading: "Fixing the prototype",
        body: [
          "Rebuilding a design file section by section surfaces defects that a demo hides. Four were real enough to fix.",
          "The page wrapper closed early, part-way down the document, so every section after it never inherited the light text colour. One heading rendered black on a near-black background. The colours now live on the body element.",
          "A dialog contained an iframe whose source was an unresolved template binding, so every page load fetched a URL that did not exist. No booking form was configured, so the iframe is gone and the contact-channel list the design already provided is the dialog body.",
          "Six links pointed at the section they were already inside. They now resolve to the action they describe. And two grid definitions forced horizontal scrolling below 400px, which a minmax floor and a released column span fixed.",
        ],
      },
      {
        heading: "Verifying the build",
        body: [
          "A hand-built static page has no type checker, so the guarantees had to be written. A post-build script runs as part of every build and fails it on a referenced asset missing from the output, an in-page link or aria-controls pointing at an id that does not exist, an absent required head tag, JSON-LD that does not parse, an image with no alt text or no intrinsic size, more or fewer than one h1, or any prototype artefact surviving into the output.",
          "That last check is the one that matters most on a project like this. A template binding or a generated class name that leaks into production is invisible in review and obvious to a visitor, and it is exactly the kind of thing a rebuild leaves behind.",
        ],
      },
      {
        heading: "Technical SEO",
        body: [
          "The head block was built out from nothing: the specified title and meta description, a canonical URL, robots directives, a full Open Graph set with the locale declared as Malaysian English, and a large-image Twitter card, plus robots.txt, sitemap.xml, a web manifest and a full favicon set.",
          "Three JSON-LD blocks ship. An Organization node also typed as a recycling centre, carrying the alternate name, legal name, logo, contact details, a full postal address for the Cyberjaya premises, the areas served and a verified social profile. An FAQPage node mirroring the sixteen questions visible on the page. And a WebSite node stating the site name and alternate name.",
          "Structure was treated as information architecture rather than decoration: one h1, section-level h2s, card-level h3s, descriptive alt text, and an internal-linking pass that found several sections were unreachable from the navigation despite being on the page. All page content is in the static HTML; nothing depends on JavaScript to be crawlable.",
        ],
      },
      {
        heading: "GEO / AI-search readability",
        body: [
          "Content an AI system can read and answer from directly is a different target from ranking a page. The approach was to test it rather than assert it: nine questions a visitor actually asks, each checked for whether the page answers it self-containedly.",
          "Where a section needed to survive being extracted on its own, it was written to do so. The block explaining the difference between disposal and recycling defines both terms, states the distinction and says why it matters, so an answer engine quoting only that block still produces something correct.",
          "Recognition claims were restructured to carry who recognised the achievement, when, and where it can be verified, because for an AI system an unattributed claim and an invented one look the same. The FAQ was expanded from the objections customers actually raise rather than from a keyword list, and the structured data mirrors exactly what a reader sees.",
        ],
      },
      {
        heading: "Content accuracy",
        body: [
          "A consistency pass across the page found six contradictions and unsupported claims. These were raised for a client decision rather than resolved unilaterally, because picking one reading of a business rule is not a developer's call to make.",
          "One was a headline figure that appeared to confuse two different units: a large number presented as currency where the cited source reported it as a weight. Catching that before publication mattered more than any markup change in the engagement.",
          "The working stance throughout was to verify, soften, or omit. No award, statistic, certification, testimonial or coverage claim was introduced that the source material did not support.",
        ],
      },
      {
        heading: "Performance and accessibility",
        body: [
          "Every font and image is self-hosted, so the page makes no third-party requests at all. Photographic and illustrative assets were re-encoded to WebP and the largest ones given srcset variants, taking the image payload from 12.0 MB to 2.7 MB. Every image carries intrinsic width and height so nothing shifts as they arrive, below-the-fold images are lazy, the hero backdrop is marked high priority, and the two Latin font subsets are preloaded.",
          "On accessibility: a skip link, main, nav, footer and aside landmarks, accessible names on sections carrying no heading, a visible focus ring on every interactive element, aria-expanded and aria-controls on all disclosures and dropdowns, Escape and focus trapping in both dialogs with focus restored to the opener, keyboard-operable navigation dropdowns, underlines on inline links that colour alone did not distinguish, and prefers-reduced-motion honoured. axe-core reports zero violations in the default, mobile, menu-open, dialog-open and disclosure-open states.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "The website development is complete. The production homepage is built, verified and deployed on Vercel, serving the approved design as static files with no third-party requests, a passing post-build check, and a head block carrying full metadata and three structured-data blocks where previously there were none.",
          "It is recognisably the same design the client approved. What changed is everything underneath it: a quarter of a megabyte of prototype JavaScript gone, an image payload cut by more than three quarters, four real defects fixed, and a build that refuses to ship if any of that regresses.",
        ],
      },
    ],
    status: [
      {
        label: "Website design on the live site",
        state: "implemented",
        detail: "My design runs on erth.app, implemented as a WordPress theme with contributions from me. That theme's code is not in my repositories; the design file is.",
      },
      {
        label: "Production homepage build",
        state: "implemented",
        detail: "Complete and deployed on Vercel. Static HTML, CSS and vanilla JavaScript bundled by Vite 7; the source is public on GitHub.",
      },
      {
        label: "Title, meta description, canonical, robots",
        state: "implemented",
        detail: "All present in the shipped page; none existed before.",
      },
      {
        label: "Open Graph and Twitter card",
        state: "implemented",
        detail: "Full Open Graph set with Malaysian English locale, and a large-image Twitter card.",
      },
      {
        label: "Structured data",
        state: "implemented",
        detail:
          "Three JSON-LD blocks: Organization / RecyclingCenter, a sixteen-question FAQPage, and WebSite.",
      },
      {
        label: "Semantic landmarks and accessibility",
        state: "implemented",
        detail:
          "Skip link, main / nav / footer / aside landmarks, focus management in both dialogs. axe-core reports zero violations across five interaction states.",
      },
      {
        label: "Performance pass",
        state: "implemented",
        detail:
          "Self-hosted fonts and images, WebP with srcset, intrinsic sizing, lazy loading. Image payload 12.0 MB to 2.7 MB.",
      },
      {
        label: "Post-build verification",
        state: "implemented",
        detail:
          "Runs on every build and fails it on a missing asset, dead in-page link, missing head tag, unparseable JSON-LD, image without alt or intrinsic size, or a surviving prototype artefact.",
      },
      {
        label: "Next.js and TypeScript rebuild",
        state: "available",
        detail:
          "The whole page rebuilt in Next.js 16, React 19 and strict TypeScript, with typed content and structured data. Complete and in its own repository since 29 October 2026; not deployed.",
      },
      {
        label: "Free-pickup eligibility wording",
        state: "not-connected",
        detail:
          "A content question, not a build one. Two readings of the eligibility rule appear in the client-approved copy; it was raised for a ruling and both are carried through as supplied rather than silently picked between.",
      },
      {
        label: "Gallery and press-outlet imagery",
        state: "available",
        detail:
          "Intentional placeholders in the approved design, labelled as awaiting photography and carried through as-is.",
      },
    ],
    limitations: [
      "The content and SEO strategy was supplied by the client. This engagement was the production build and the requirements-compliance implementation, not the design or the strategy.",
      "Two sections are placeholders in the approved design pending client-supplied photography, and are carried through rather than invented.",
      "One eligibility rule is stated two ways in the approved copy and remains a client content decision.",
    ],
    image: {
      src: "/images/e-waste-platform-mark.png",
      alt: "E-waste platform mark",
      variant: "mark",
    },
    links: [
      { label: "Deployed build", href: "https://erth-homepage.vercel.app", external: true },
      { label: "Source on GitHub", href: "https://github.com/tirukon015/erth-homepage", external: true },
    ],
  },

  {
    slug: "researchforge",
    seoTitle: "ResearchForge: AI Research Paper Assistant",
    published: "2026-09-02",
    updated: "2026-09-25",
    name: "ResearchForge",
    fullName: "ResearchForge: AI research paper assistant",
    tagline: "An AI research assistant built to say when the paper doesn't support the answer.",
    summary:
      "A university AI research-paper assistant, live on its own domain. Upload a paper and get a summary, a gap analysis carrying its own evidence, and a literature review, with the system declining rather than inventing where the paper does not support a section. Built end to end: planning documents through architecture, Next.js and FastAPI, PostgreSQL Row Level Security, 538 tests, deployment and maintenance.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software"],
    hrOverview: {
      valueProposition: "Full-stack AI research assistant engineered with schema validation to decline unsupported queries rather than hallucinate.",
      role: "Sole Developer",
      roleScope: "End-to-End Planning, Dual-Service Architecture, AI Pipeline & Automated Tests",
      context: "University of Cyberjaya (BIT4543 AI) — live application deployed on custom domain",
      highlights: [
        "Architected dual-service system on Vercel: FastAPI Python backend paired with Next.js frontend behind a single origin",
        "Enforced 4-layer groundedness: explicit model decline paths, strict schema validation, and immediate discard of invalid outputs",
        "Designed provider abstraction with automatic failover: Groq (qwen3.6-27b) primary with Anthropic (claude-opus-5) fallback",
        "Implemented database-level data isolation via PostgreSQL Row Level Security (RLS) ensuring strict per-user boundaries",
        "Engineered 538 automated tests (522 backend with pytest, 16 frontend with Vitest) running offline without API consumption",
      ],
      technologies: ["Python 3.14", "FastAPI", "Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase Auth & RLS", "Groq", "Anthropic", "pytest"],
    },
    role: "Sole Developer",
    roleScope: "End-to-End Planning, Dual-Service Architecture, AI Pipeline & Automated Tests",
    period: "2026",
    affiliation: "University of Cyberjaya, BIT4543 Artificial Intelligence",
    confidential: false,
    kind: "university-project",
    tier: "featured",
    home: {
      line: "A university AI research-paper assistant, live on its own domain, that declines rather than invents when a paper does not support an answer.",
      points: [
        "Built end to end: Next.js, FastAPI and PostgreSQL with Row Level Security",
        "Summary, evidence-backed gap analysis and literature review per paper",
        "538 automated tests, none calling a paid API"
      ]
    },
    image: {
      src: "/images/researchforge-mark.png",
      alt: "ResearchForge mark",
      variant: "mark",
    },
    previewFigure: {
      src: "/images/researchforge/04_analysis_result_provenance.png",
      alt: "A ResearchForge analysis of a fictional demonstration paper on the live site: the file name, page and character counts, provenance badges reading Claude, Fallback used and claude-opus-5, and tabs for Summary, Research Gaps, Literature Review and Paper Information above the summary text.",
      width: 1398,
      height: 631,
      caption: "A real analysis on the live deployment, run on a clearly fictional demo paper. The badges record which provider actually wrote it and that the fallback was used.",
    },
    facts: [
      { value: "538", label: "automated tests, none calling a paid API" },
      { value: "3", label: "schema-validated model passes per paper" },
      { value: "98.8 s", label: "median new analysis, 5-paper evaluation" },
    ],
    shareImage: {
      src: "/images/researchforge/01_landing_hero.png",
      width: 1440,
      height: 900,
      alt: "The ResearchForge landing page: Understand research faster with AI, with a preview of the summary, research gaps and literature review panels.",
    },
    tech: [
      "Python 3.14",
      "FastAPI",
      "Pydantic",
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Supabase / PostgreSQL",
      "Groq",
      "Anthropic",
      "pytest",
    ],
    techGroups: [
      {
        label: "Backend",
        items: ["Python 3.14", "FastAPI", "Pydantic", "pydantic-settings", "uvicorn"],
      },
      {
        label: "Frontend",
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript (strict)", "Plain CSS"],
      },
      {
        label: "AI",
        items: [
          "Groq (qwen3.6-27b, primary)",
          "Anthropic (claude-opus-5, fallback)",
          "Schema-constrained structured output",
          "Automatic provider fallback",
        ],
      },
      {
        label: "Data & auth",
        items: [
          "Supabase Postgres",
          "Supabase Auth",
          "Row Level Security",
          "SQL migrations",
          "Content-hash analysis cache",
        ],
      },
      {
        label: "Documents",
        items: ["pypdf", "Conditional chunking", "Signature and encryption checks"],
      },
      {
        label: "Quality & platform",
        items: ["pytest", "Vitest", "ruff", "Vercel (multi-service, one origin)"],
      },
    ],
    highlights: [
      "Taken end to end: project plan, milestones, risks and numbered decisions committed before the first feature, through to a deployed system still being maintained",
      "A data-isolation defect that every automated test passed: the backend held a privileged key that bypassed Row Level Security, so every policy was present and every policy was inert",
      "Every claim must be grounded in the uploaded paper, enforced in the prompt, the response schema, and the interface",
      "Two providers behind one interface: Groq qwen3.6-27b as configured primary, Anthropic claude-opus-5 as automatic fallback",
      "Fallback fires only for rate limits and temporary provider failures, never for a bad PDF or a validation error that would fail identically on either vendor",
      "Every analysis records which provider and model actually produced it, whether the fallback was used, and how long it took",
      "Per-user isolation moved out of application code and into Postgres Row Level Security, after an application-level check proved insufficient in production",
      "538 passing tests, 522 backend and 16 frontend, none of which call a paid interface",
      "The model tier was chosen to fit a 300-second function ceiling, not from a benchmark table",
      "What it cannot do is published on the site, not buried in a README",
    ],
    workflow: [
      "Sign in",
      "Upload a PDF",
      "Validate and extract",
      "Analyse",
      "Read and keep the result",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "ResearchForge reads an academic PDF and produces three things: a structured summary covering the research problem, methodology, key findings and conclusion; a research-gap analysis where each gap is shown alongside the wording in the paper that supports calling it a gap; and a literature review of the prior work the paper itself discusses.",
          "It is deployed on its own subdomain as a single Vercel project running two services behind one origin, with email and Google sign-in and a research library private to each account.",
        ],
        figures: [
          {
            src: "/images/researchforge/01_landing_hero.png",
            alt: "The public ResearchForge landing page. The headline reads Understand research faster with AI, with Get Started and See How It Works buttons, three promises (private to your account, grounded in your paper, says when it cannot tell) and an illustrative panel of summary, research gaps and literature review.",
            width: 1440,
            height: 900,
            caption: "The public landing page at researchforge.rukon.dev. Everything past it requires an account.",
          },
        ],
        note:
          "Every screenshot on this page was captured from the live deployment on 25 September 2026, using two short demonstration papers written for the purpose and labelled fictional on their first line. The analyses shown are the model's real output for those papers. The account name in the header is blurred.",
      },
      {
        heading: "Problem",
        body: [
          "The failure mode of an AI summarising tool is not that it produces nothing. It is that it produces something plausible for a section the source never covered: an invented methodology for a position paper, a confidently stated gap with nothing behind it.",
          "For a tool meant to help with research, that failure is worse than no answer at all, because it is indistinguishable from a correct one unless the reader already knows the paper.",
        ],
      },
      {
        heading: "Context",
        body: [
          "ResearchForge was developed as part of BIT4543 Artificial Intelligence at the University of Cyberjaya. It is a university project, but it was not built as a classroom prototype: it is deployed on its own subdomain, has accounts and stored user data, and the reported results come from running the deployed system rather than from estimates.",
          "It began as a stateless tool with no accounts, which kept the first version defensible while there was nothing stored to protect. Adding a library meant that stopped being true, so authentication, per-user ownership and database-level access control went in together rather than being retrofitted around a feature that had already shipped.",
        ],
      },
      {
        heading: "My Work",
        body: [
          "I took this from an empty repository to a deployed system that is still maintained, and the order matters: the first commit is the project structure, the working rules, a project plan with milestones, risks and numbered decisions, the environment contract and the documentation skeleton. Features came after that, not before it.",
          "Planning and specification. Milestones were tracked and closed in the repository (M1 complete, risk R1 resolved), and technical choices were recorded as numbered decisions rather than made silently, including one that was locked, revisited and re-locked when a better option was found. Requirements were derived from the objectives and refined during development as defects exposed expectations nobody had written down.",
          "Architecture and design. Two services in one Vercel project behind a single origin, a provider interface that keeps vendor SDKs out of the analysis code, a storage-independent repository, the database schema and its migrations, and the decision to enforce ownership in PostgreSQL rather than in application code.",
          "Implementation, both sides. The Python and FastAPI backend, its API endpoints and error semantics, PDF ingestion and text normalisation, the three-pass analysis pipeline, prompt and structured-output handling, schema validation, the content-hash cache, authentication and owner configuration. On the frontend, the Next.js application: the landing page, sign-in and account flows, the analysis workspace, the research library, paper detail and cross-paper review, themes, and the responsive layout.",
          "Then the parts that only exist once something is real: production configuration and environment management, deployment, debugging live failures, refactoring, the test suite, and maintenance after the system was already working.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "A signed-in user drops a PDF on the dashboard. The browser checks type, emptiness and size, then posts it to POST /api/analyze. The backend validates it again, extracts and cleans the text, checks whether that exact text has been analysed before, and if not makes three structured model calls: summary, research gaps, literature review. The result comes back as one validated JSON response and renders in tabs.",
          "Nothing is stored until the user chooses Save to library. Saved papers can then be selected together in the Workspace to produce one literature review across several of them. That second step reads the stored analyses rather than re-reading the PDFs.",
          "A new analysis takes one to three minutes; the interface says so and lists the steps the request performs, without pretending to know which one is running, because the backend does not report progress.",
        ],
        figures: [
          {
            src: "/images/researchforge/diagram-workflow.png",
            alt: "Workflow diagram. Row one: sign in, upload a PDF, analyse, read the result, save to library. Beneath Analyse, three outcomes: rejected upload (422 or 413), same text seen before (cache hit, no model call) and provider problem (429, 502, 503). Row two: My Papers, select two or more, cross-paper review, read and copy. An owner-only settings box chooses the primary AI provider.",
            width: 1600,
            height: 1000,
            caption: "The verified user workflow, traced from the Next.js routes and API calls. Search inside papers, notes, citation export and collaboration are not in the product.",
            wide: true,
          },
          {
            src: "/images/researchforge/03_analysis_in_progress.png",
            alt: "The dashboard while a paper is being analysed: an Analysing paper progress bar with elapsed time, a note that analysis normally takes one to three minutes and that the backend does not report which step is running, and a list of five steps from uploading to preparing the literature review.",
            width: 1398,
            height: 713,
            caption: "Analysis in progress. The steps are listed but none is marked complete, because the backend does not report which one is running.",
          },
        ],
      },
      {
        heading: "Engineering Approach",
        body: [
          "The founding principle is that every claim must be grounded in the uploaded paper, and it is enforced in four layers rather than requested once in a prompt. The prompt requires it, and the prompts live in version-controlled files rather than scattered through the code. The response schema carries explicit insufficient-evidence fields, giving the model a way to decline that is as easy as complying. Every reply is validated against that schema on return. And output that fails validation is discarded rather than repaired, which is the rule that makes the other three mean anything: a partially valid analysis that the system patched up would be an invented analysis.",
          "Structured output is the mechanism, not a convenience. Each response model is converted to a JSON Schema and handed to the model as the required output format, with additional properties forbidden. Every reply is validated on return, and a truncated or malformed answer is refused outright rather than partially rendered.",
          "The three analyses run as three separate model calls. They are different tasks with different evidence rules, so separating them means a failure in one does not corrupt the others, and each can be improved on its own. They run sequentially on purpose: running them in parallel would multiply the peak rate-limit burden for a latency win that does not matter on a single upload.",
        ],
        figures: [
          {
            src: "/images/researchforge/05_research_gaps_evidence.png",
            alt: "The Research Gaps tab of a saved paper. Limitations stated by the authors are listed, followed by identified gap 1: no individual-level randomisation or clustering-adjusted analysis. Under it, why it matters, and an evidence block quoting the paper's own sentence about tutorial-section assignment.",
            width: 1398,
            height: 675,
            caption: "Each gap carries the paper's own wording as evidence. Evidence is a required field in the response schema, so a gap returned without it fails validation.",
          },
          {
            src: "/images/researchforge/06_single_paper_literature_review.png",
            alt: "The Literature Review tab. A blue scope notice says the review covers only prior work discussed within the uploaded paper, which it identifies as a fictional demonstration paper, and that the cited works were not consulted. Below are major themes and relevant findings attributed to the authors the paper cites.",
            width: 1398,
            height: 698,
            caption: "The single-paper review states its own scope: only the prior work this paper discusses, with the cited works not consulted. The model also noticed, unprompted, that the paper declares itself fictional.",
          },
        ],
      },
      {
        heading: "Architecture",
        body: [
          "One Vercel project runs two services. A Next.js frontend serves everything except the API, and a FastAPI backend serves /health and /api/*, with routing declared in the project configuration. Because both share one origin, the frontend calls the API with a relative path, which is what makes the custom domain, the .vercel.app domain and every preview URL work from the same build.",
          "Generation sits behind a provider interface. The analysis service depends on that interface and never on a vendor SDK, each vendor's SDK is imported only inside its own provider module, and the concrete provider is built by a factory with a local import so adding one never forces every caller to import every SDK. An earlier version used Google Gemini; it is a historical provider only and produces none of the current analyses.",
          "Vendor errors are wrapped in project-owned exception types, with a missing API key separated out from the rest because it is a deployment problem rather than a user's fault and maps to a different status code. Status codes are chosen so the frontend can tell the cases apart without parsing message text: too large, unusable PDF, unusable model reply, no credentials configured. Nothing expected returns a 500.",
        ],
        figures: [
          {
            src: "/images/researchforge/diagram-architecture.png",
            alt: "System architecture diagram. The browser reaches one Vercel project at researchforge.rukon.dev, where vercel.json routes /api and /health to a FastAPI backend and everything else to a Next.js 16 frontend. The backend calls Supabase Auth to verify tokens, Supabase Postgres with the user's own token so Row Level Security applies, and the Anthropic and Groq APIs. Dashed boxes mark Jina embeddings and pgvector retrieval as planned scaffolding that nothing calls, and Google Gemini as retired.",
            width: 1600,
            height: 1080,
            caption: "System architecture. Solid boxes run in production; dashed boxes are scaffolding nothing calls; Gemini is retired and kept only for historical rows.",
            wide: true,
          },
          {
            src: "/images/researchforge/diagram-data-flow.png",
            alt: "Data flow diagram of one analysis: PDF bytes, validation, extraction and cleaning with pypdf, a SHA-256 content hash checked against the analysis cache, a 400,000-character decision between whole-document context and map-reduce digests, three structured model calls through the routed provider to Anthropic or Groq, Pydantic validation, and the response to the browser. The cache is written only on success, and the library is written only when the user saves.",
            width: 1600,
            height: 1270,
            caption: "One analysis, end to end. There is no retrieval step: the whole paper is the context. The PDF itself is never stored.",
            wide: true,
          },
        ],
      },
      {
        heading: "Providers and fallback",
        body: [
          "The owner picks which of the two providers is primary, and the other automatically becomes the fallback. Groq running qwen3.6-27b is the configured primary and Anthropic claude-opus-5 the fallback, as the live owner settings showed on 25 September 2026. There is no per-user model picker: the choice is an operational one, made once, and the interface does not pretend otherwise.",
          "Availability is enforced when the router is constructed rather than checked at call time, so a provider that has been switched off is never built and no code path can reach it.",
          "Fallback is deliberately narrow. It fires once per analysis, and only for a rate limit or a temporary provider failure, checked against a whitelist so a new error type does not become retryable by default. It does not fire for a malformed PDF, a schema validation failure or a missing key, because those fail identically on either vendor and retrying them just spends a second vendor's quota to produce the same error more slowly.",
          "One switch per analysis, not per call. An analysis makes at least three calls, and allowing each to fail over independently would let different sections be written by different models, which makes the recorded model identity meaningless.",
          "Every stored analysis records which provider and model actually produced it, whether the fallback was used, and how long the call took. Without that, a result whose quality looks off has no explanation attached to it, and 'which model wrote this' becomes unanswerable a week later.",
          "The screenshots below show that working rather than asserted. Both demonstration papers were analysed with Groq as primary, and both records say Claude produced them with the fallback used. That is the behaviour the evaluation predicted, since the primary's free tier is smaller than one call over a whole paper.",
        ],
        figures: [
          {
            src: "/images/researchforge/diagram-ai-pipeline.png",
            alt: "Provider routing flowchart. The router is built per request from the owner's primary and the enabled providers, then calls the primary. On success the primary is recorded. On error, a whitelist decides whether it is retryable: rate limits and transient errors are, credential and response errors are not. A retryable error switches to the fallback, which stays in place for the rest of the analysis. If the fallback also fails, one error names both vendors and there is no third attempt.",
            width: 1600,
            height: 820,
            caption: "Routing and fallback, as implemented in src/rag/llm/router.py.",
            wide: true,
          },
          {
            src: "/images/researchforge/04_analysis_result_provenance.png",
            alt: "The recent-analysis card on the dashboard for the second demonstration paper, with badges reading Claude, Fallback used and claude-opus-5, a Save to library button, and the summary tab open.",
            width: 1398,
            height: 631,
            caption: "Provenance on a real result: Groq was primary, Claude wrote it, and the record says so.",
          },
          {
            src: "/images/researchforge/10_owner_ai_settings.png",
            alt: "The owner-only AI configuration panel in Settings. Primary AI model is set to Groq Qwen 3.6 27B, the fallback shows Claude (automatic), and an availability list shows Claude claude-opus-5 and Groq qwen/qwen3.6-27b both enabled, with Groq marked Primary.",
            width: 1399,
            height: 518,
            caption: "The owner-only control. Choosing a primary makes the other provider the fallback; switching one off removes it from routing entirely. API keys are never stored or shown here.",
          },
        ],
      },
      {
        heading: "Accounts and data ownership",
        body: [
          "Authentication is Supabase Auth: email and password with sign-up, sign-in, forgot-password and reset flows, plus Google sign-in completing at a dedicated callback route. Passwords never reach the ResearchForge database.",
          "Every paper, analysis and review belongs to exactly one account. Application-level ownership checks alone proved insufficient for reliable isolation in production, so the guarantee was moved into the database: PostgreSQL Row Level Security enforces per-user access at the data layer.",
          "The mechanism is which credential the backend uses to reach the database. Requests are made as the signed-in user, so PostgreSQL resolves the authenticated identity and applies every policy automatically. A forgotten ownership filter then returns nothing rather than everything, which is the opposite of how that mistake usually fails. Ownership columns default to the authenticated identity, so a row cannot be inserted without an owner even if the application code omits it.",
          "Records created before authentication existed remain unowned. They were deliberately neither deleted nor assigned to an owner that could not be established, and they are unreachable because a null owner never matches an authenticated identity.",
          "Re-uploading a paper that has already been analysed reuses the stored analysis instead of paying for it again. Identity is a content hash of the extracted text, not the filename, so the same paper saved under a different name still matches.",
        ],
        figures: [
          {
            src: "/images/researchforge/diagram-database.png",
            alt: "Database relationship diagram. Supabase auth.users owns papers, analyses and literature_reviews, each with user_id defaulting to auth.uid() and a Row Level Security policy. Analyses reference papers with cascade delete; literature_review_papers links reviews to papers and restricts deleting a reviewed paper. An analysis_cache table is keyed by content hash and analysis version. system_settings and app_owners hold the owner's AI configuration. A dashed chunks table with a 1024-dimension pgvector column is marked planned: nothing writes or reads it.",
            width: 1600,
            height: 960,
            caption: "The schema built by six additive migrations. Every table has RLS enabled; the chunks table is scaffolding for retrieval that was never built.",
            wide: true,
          },
        ],
      },
      {
        heading: "Library and cross-paper review",
        body: [
          "A saved paper keeps its analysis, and the library can be searched by title or filename, filtered by status and sorted. Opening one shows the same four tabs as a fresh analysis, plus the document facts that were measured rather than generated: pages, characters extracted, file size, whether it was analysed whole, and the model recorded for it.",
          "Selecting two or more saved papers in the Workspace builds one literature review across them. It deliberately reads each paper's stored summary, findings, limitations and themes rather than re-extracting the PDFs, which keeps the combined prompt inside the context window and avoids paying for the same reading twice. The trade-off is stated in the code: the cross-paper review cannot surface anything the original analyses missed.",
          "Every paper in a review must still exist and carry a stored analysis, or the request is refused: 404 for a paper that is missing or belongs to someone else, 422 naming any paper with no stored analysis. A review that quietly covered four of the five papers the user picked would be worse than an error, because the interface would still say five.",
        ],
        figures: [
          {
            src: "/images/researchforge/08_workspace_selection.png",
            alt: "The Research Workspace. The library is filtered to the two demonstration papers, both ticked. A Selected papers panel lists them in order with remove buttons and a Generate literature review button.",
            width: 1399,
            height: 620,
            caption: "Choosing papers for a cross-paper review. The panel refuses to continue with fewer than two.",
          },
          {
            src: "/images/researchforge/09_cross_paper_review.png",
            alt: "A generated cross-paper review titled Review of 2 papers, 25 Sep 2026, based on 2 selected papers. It lists the papers included, a scope notice saying the review covers only the two supplied papers, both labelled fictional, and major themes that attribute each point to the paper it came from.",
            width: 1399,
            height: 695,
            caption: "The cross-paper review names the papers it was built from and attributes each theme to its source paper.",
          },
          {
            src: "/images/researchforge/07_paper_details_provenance.png",
            alt: "A saved paper's Paper Details tab showing filename, 3 pages, 7,393 characters extracted, 6 KB file size, analysed as a single document, model claude-opus-5, saved date, and content truncated: No.",
            width: 1398,
            height: 600,
            caption: "Measured document facts, kept apart from anything a model generated.",
          },
        ],
        note:
          "Saved cross-paper reviews are stored and counted on the dashboard, but no screen lists or reopens them yet. The API route exists; the interface does not call it.",
      },
      {
        heading: "Interface",
        body: [
          "The frontend is Next.js 16 with React 19, TypeScript in strict mode and plain CSS rather than a component library. Light and dark themes follow a stored preference or the operating system, the navigation collapses to a menu on narrow screens, and empty and error states are written to say what happened, for example distinguishing an empty library from one that is not connected.",
        ],
        figures: [
          {
            src: "/images/researchforge/11_dark_mode_research_gaps.png",
            alt: "The saved paper view in the dark theme, with the Research Gaps tab open showing seven limitations stated by the authors.",
            width: 1399,
            height: 713,
            caption: "Dark theme. The limitations the authors state are listed separately from the gaps the analysis identifies.",
          },
          {
            src: "/images/researchforge/13_mobile_landing_and_sign_in.png",
            alt: "Two mobile screenshots side by side. Left: the landing page with the headline, full-width Get Started and See How It Works buttons, and three promises. Right: the sign-in screen with email and password fields, Sign In, Continue with Google, and a link to create an account.",
            width: 1556,
            height: 1120,
            caption: "Landing and sign-in at mobile width. Google sign-in uses the PKCE flow, so no token ever appears in a URL.",
          },
        ],
      },
      {
        heading: "Document ingestion",
        body: [
          "An upload is validated twice. The browser checks type, emptiness and size; the backend re-checks the real byte count and verifies the file actually begins with a PDF signature, so a renamed file cannot get through on its content type alone.",
          "Encrypted files get an empty-password decrypt attempt, which covers the common printing-restricted case, and are rejected otherwise rather than guessed at. A file whose extraction yields almost no text is a scanned image with no text layer; it is rejected with an explanation instead of returning an empty result.",
          "Extracted text is cleaned conservatively: ligatures normalised, words rejoined across hyphenated line breaks, runs of spaces collapsed but never across newlines, because paragraph structure is a real signal about where sections begin. Nothing in the cleaning removes content.",
          "Chunking is deliberately conditional. A paper that fits is sent whole, because cross-section reasoning is exactly what gap analysis depends on and chunking would destroy it. Only a genuinely oversized document takes the map step, and its boundaries are chosen at paragraph breaks where possible, falling back to sentence ends and only then to a hard offset.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "538 passing tests: 522 backend with pytest and 16 frontend with Vitest, plus 5 live-provider tests skipped by design. No test in the suite calls a paid interface. Every provider is replaced by a fake through FastAPI's dependency-override mechanism, which is the practical reason the endpoint takes its provider as a dependency rather than constructing one.",
          "The distribution is deliberate rather than even. Authentication is the largest module at 61 tests, on the judgement that a silent failure there costs most. Then the LLM providers at 49, every database access path at 48, rate-limit recognition and retry discipline at 42, and the provider router at 36.",
          "Automated tests were not sufficient on their own. The isolation defect described above passed every one of them while being wrong in production, because the ownership tests modelled Row Level Security with a stub. Verifying it needed live scripts running a scenario as two different people against the deployed system. That is the argument for keeping unit, integration and live testing as separate levels: each can pass while another fails.",
        ],
      },
      {
        heading: "Technical Decisions",
        body: [
          "The model tier was chosen against a platform constraint rather than a benchmark. A Vercel function has a 300-second ceiling, and three sequential schema-constrained calls have to complete inside it. A deeper-reasoning model is one environment variable away with no code change.",
          "pypdf was chosen over faster alternatives on licensing. The fastest option ships native binaries and is AGPL, which is incompatible with an MIT repository intended to be read publicly. Only one function touches the library, so swapping it later is a one-function change.",
          "Provenance columns degrade per migration rather than all at once: a database that has not yet run a later migration loses only the fields that migration added, instead of the whole write failing. A schema change should not be able to take the feature down while it is rolling out.",
        ],
      },
      {
        heading: "Deployment",
        body: [
          "This did not stop at localhost. One Vercel project runs both services behind a single origin: a Next.js frontend serving everything except the API, and a FastAPI backend serving /health and /api/*, with the routing declared in the project configuration and a 300-second function ceiling the analysis has to fit inside.",
          "Single-origin is the decision that makes the rest work. Because both services answer on the same origin, the frontend calls the API with a relative path, so the custom domain, the .vercel.app domain and every preview URL all work from one build with no per-environment base URL to get wrong.",
          "Production configuration is its own body of work: environment and secret management across the application, the database and two model providers, a guard that refuses a publishable key in a slot that requires a private one rather than silently showing an empty library, and a health endpoint that reports whether auth and the library are actually wired rather than just that the process is up.",
        ],
      },
      {
        heading: "Production debugging",
        body: [
          "The most instructive defect was in data isolation, and it is instructive precisely because nothing caught it. An earlier version of the backend connected to the database with a privileged key, the kind designed to bypass Row Level Security. Every policy was present. Every policy was correctly written. Every policy was inert. The application worked, every feature behaved correctly, and the whole automated suite passed, because at the unit level nothing was wrong.",
          "It was found by signing in as a second real account and checking whether the first account's papers were visible. The fix was to connect as the signed-in user so PostgreSQL resolves the caller identity itself. That is the episode that turned isolation from something every query has to remember into something the database enforces.",
          "A content delivery network hid the real errors. The custom domain is served through a CDN that replaces an origin error body with a short generic message, so every failed analysis looked identical and carried no explanation. Addressing the application origin directly returned the real provider message, which is how the free-tier token limit behind the whole evaluation was identified. Without that step the central finding would have stayed invisible.",
          "A schema change broke every library read. Queries were selecting new provenance and cache columns before the matching migration had been applied, and the database rejected the entire request rather than the missing columns, so all reads failed at once. The fix retries and degrades one migration level at a time, returning the columns that do exist instead of failing completely.",
          "Rate limiting arrived disguised as generic server errors. Handling was rewritten to be vendor-neutral: rate limits are recognised as such, retry information is passed through, an exhausted quota is distinguished from temporary throttling, and the hidden retries inside client libraries were switched off because they multiply cost without telling the caller.",
          "Sign-out, sign-in and same-origin routing each needed their own fix: pinning the PKCE flow and deriving every redirect from the running origin, making logout take effect promptly, and calling the backend same-origin so the custom domain and every preview URL work from one build.",
        ],
      },
      {
        heading: "Maintenance",
        body: [
          "Work did not stop at the first working version. After the analysis path was live, the system gained authentication and private libraries, Google sign-in, a second provider with owner-controlled availability, account settings, analysis reuse, and provenance recording, each of which meant revisiting code that already worked.",
          "Some of that was correcting earlier decisions rather than adding to them. The provider architecture was rebuilt when the original vendor's rate limits proved unworkable, the frontend was rebuilt as a research dashboard, and provenance columns were changed to degrade per migration after the schema-skew failure rather than being left to fail as a unit.",
          "A caching subtlety is recorded rather than quietly fixed: because the cache is keyed by content rather than by user or provider, a cached result can be returned where a fresh analysis was expected. That affected measurement twice during evaluation. Neither was a defect in the cache, which behaved as designed; both were defects in measurement, resolved by clearing the relevant rows before measuring. It is worth stating because a correctness-preserving optimisation invalidating an experiment silently is a general risk, not a one-off.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "A working, deployed application with accounts, a private research library and recorded provenance, that does what it says and states what it does not do. The analysis and library paths are complete and in production; retrieval over a stored corpus is written only as far as the embedding request construction, and both the interface and the documentation say so rather than implying otherwise.",
          "Measured on the deployed system: a new analysis of a full paper takes a median of 98.8 seconds, ranging from 72.6 to 115.2 across the evaluation corpus, because three separate passes are made over the whole document. A cache hit returns in 2.7 to 3.2 seconds.",
          "The evaluation also produced a negative result worth stating. The intended comparison between the two providers could not be completed: with the fallback removed, the configured primary refused every request, because its free tier allows 7,000 input tokens per minute and every corpus paper needed more than that in a single call. The architecture supports two providers and the fallback is verified, but the system is effectively single-provider until a primary that can accept a whole paper is configured.",
        ],
      },
    ],
    status: [
      {
        label: "PDF upload, validation and extraction",
        state: "implemented",
        detail: "Live. Double validation, signature check, encryption and scanned-file rejection.",
      },
      {
        label: "Summary, gap analysis, literature review",
        state: "implemented",
        detail: "Live. Three schema-constrained model calls, each validated on return.",
      },
      {
        label: "Accounts and authentication",
        state: "implemented",
        detail:
          "Live. Supabase Auth with email and password, plus Google sign-in. The deployed /health endpoint reports auth enabled.",
      },
      {
        label: "Private research library",
        state: "implemented",
        detail:
          "Live and database-backed. Papers, analyses and reviews are scoped to one account by Postgres Row Level Security.",
      },
      {
        label: "Provider abstraction and automatic fallback",
        state: "implemented",
        detail:
          "Groq qwen3.6-27b is the configured primary and Anthropic claude-opus-5 the fallback. Availability is enforced when the router is constructed, so a disabled provider is never built.",
      },
      {
        label: "Recorded provenance",
        state: "implemented",
        detail:
          "Each analysis stores the provider and model that produced it, whether the fallback was used, and the elapsed time.",
      },
      {
        label: "Analysis reuse",
        state: "implemented",
        detail:
          "A paper already analysed is matched by a content hash of its extracted text and its stored analysis reused.",
      },
      {
        label: "Conditional chunking for long papers",
        state: "implemented",
        detail: "Whole-document by default; map-reduce only above a configured character threshold.",
      },
      {
        label: "Cross-paper literature review",
        state: "implemented",
        detail:
          "Live. Built from the stored analyses of two or more saved papers in one model call, and saved with links to the papers it covers.",
      },
      {
        label: "Reopening saved cross-paper reviews",
        state: "available",
        detail:
          "Reviews are stored and an API route lists them, but no screen reads that route yet, so a saved review cannot be reopened from the interface.",
      },
      {
        label: "Grounded Q&A chat and export",
        state: "not-connected",
        detail:
          "Planned in the project plan (F8, F10). Not built. Results can be copied section by section; there is no file export.",
      },
      {
        label: "Embedding provider",
        state: "not-connected",
        detail:
          "The provider interface and request construction are written and unit-tested offline. The HTTP call is deliberately not implemented, so no embedding is ever produced.",
      },
      {
        label: "Retrieval / vector search",
        state: "not-connected",
        detail:
          "Not implemented. The analysis path performs no retrieval: it sends the document, not retrieved passages. This is not a RAG system.",
      },
    ],
    limitations: [
      "Effectively single-provider. The two-provider architecture works and the fallback is tested, but the configured primary's free tier cannot accept a full paper, so genuine redundancy is not achieved today.",
      "Grounded is not the same as accurate. Output is constrained to the supplied document and non-conforming output is discarded, but nothing establishes that a summary is correct. Generated content needs checking before it is relied on or cited.",
      "No labelled benchmark, so no accuracy figure is reported. The evaluation measures completion, fallback behaviour, provenance, latency and cost avoidance instead.",
      "The evaluation covers five English-language papers from one discipline, analysed once per configuration and assessed by the project team rather than independently.",
      "A revoked session stays valid for up to about five seconds, a deliberate trade against contacting the auth service on every request.",
      "No OCR, so scanned papers with no text layer are rejected rather than processed.",
      "The literature review covers only the prior work one paper discusses. It does not search a corpus.",
      "Upstream provider rate limits are handled and surfaced with a retry hint, but the application does not rate-limit its own users.",
      "Papers are identified by filename and content hash: bibliographic metadata extraction is not implemented.",
      "Retrieval over a stored corpus is planned, not built.",
      "The dashboard's How ResearchForge works panel still says the paper goes to Gemini, which is out of date since Gemini was retired from routing. A copy fix, not yet made.",
    ],
    roadmap: [
      "Show saved cross-paper reviews in the interface, using the list and fetch routes that already exist.",
      "Correct the stale Gemini wording on the dashboard.",
      "Configure a primary provider whose limits accept a whole paper, so the fallback is redundancy rather than the normal path.",
      "Planned in the project plan, not started: embeddings and retrieval over a stored library (F3), grounded question answering across papers (F8), page-level citations (F9) and Markdown or PDF export (F10).",
    ],
    links: [
      { label: "Live application", href: "https://researchforge.rukon.dev", external: true },
      { label: "Source on GitHub", href: "https://github.com/tirukon015/researchforge", external: true },
      { label: "Startup Research Hub case study", href: "/work/startup-research-hub" },
    ],
  },

  {
    slug: "rpoms-ai",
    seoTitle: "RPOMS AI: Vision-Model Router Cosmetic Inspection",
    published: "2026-09-30",
    updated: "2026-09-30",
    name: "RPOMS AI",
    fullName: "RPOMS AI: router cosmetic inspection where the AI observes and rules decide",
    tagline: "A photo inspection where a vision model describes the damage and a deterministic rule engine makes the call.",
    summary:
      "An AI-assisted visual inspection system for refurbished routers, built for the same ERTH × Maxis programme as RPOMS but kept fully separate from it. A photo of a router casing passes a quality gate, a self-hosted vision model (Qwen2.5-VL 7B on Ollama) reports only what it sees, and a versioned, deterministic rule engine applies the programme's written cosmetic criteria to answer Acceptable, Not acceptable or Unclear. A qualification gate stops it issuing any verdict it has not proved on the reference set. Next.js 16 and PostgreSQL on Supabase, 247 automated tests. The public checker is deployed; no model is active in production yet, and it has not been used on real line photos.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software", "Systems / ERP / WMS"],
    hrOverview: {
      valueProposition:
        "Turns a client's photo-based cosmetic criteria into a traceable inspection decision, with an AI that observes and never decides.",
      role: "Sole Developer",
      roleScope: "Architecture, Vision Pipeline, Rule Engine, Evaluation, Self-hosted Inference & Deployment",
      context: "Blue Bee Technologies × ERTH × Maxis programme (Cyberjaya, Malaysia)",
      highlights: [
        "Vision model output has no verdict field: it reports kind, count, extent and visibility, and a pure, versioned rule engine decides",
        "Qualification gate: a model may only issue the verdicts it proved on the thirteen reference photos, and everything else is Unclear",
        "Quality gate rejects blurred, dark, over-exposed, glare-filled or off-frame photos before any model is called",
        "Free, self-hosted inference: Ollama behind a token-checked gateway and a tunnel, reached from a Vercel deployment",
        "Evaluated honestly: under the gate, 2 correct and 0 wrong verdicts on the references, with the other 11 left Unclear",
        "247 automated tests with Vitest and in-process PostgreSQL (PGlite)",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Ollama", "Qwen2.5-VL", "Zod", "Vitest"],
    },
    role: "Sole Developer",
    roleScope: "Architecture, Vision Pipeline, Rule Engine, Evaluation, Self-hosted Inference & Deployment",
    period: "September 2026 (deployed; model not yet active)",
    affiliation: "Blue Bee Technologies Sdn. Bhd., ERTH × Maxis programme",
    confidential: true,
    kind: "professional",
    tier: "secondary",
    facts: [
      { value: "247", label: "automated tests" },
      { value: "0", label: "wrong verdicts under the gate, 13 references" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "PostgreSQL / Supabase", "Ollama", "Qwen2.5-VL 7B", "Zod", "Vitest + PGlite"],
    techGroups: [
      { label: "Application", items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Zod"] },
      { label: "Data", items: ["PostgreSQL (Supabase)", "postgres.js", "PGlite for local work and tests", "Row Level Security", "Immutable reference tables"] },
      { label: "Vision & decision", items: ["Qwen2.5-VL 7B (Apache-2.0)", "Ollama", "Observation-only output contract", "Deterministic rule engine", "Qualification gate", "Image quality gate"] },
      { label: "Inference hosting", items: ["Self-hosted GPU/iGPU (Vulkan)", "Token-checked inference gateway", "Cloudflare tunnel", "Vercel"] },
      { label: "Security & quality", items: ["scrypt and Google OAuth admin sign-in", "HMAC-signed sessions", "Rate limiting", "Vitest", "GitHub"] },
    ],
    highlights: [
      "The model is asked what it sees, never whether the router passes: its output schema has no field for a verdict",
      "ERTH's criteria are applied by a pure rule engine, versioned with every decision, so any verdict can be traced to the rule and observation behind it",
      "No numeric thresholds were invented: where the written criteria are vague, the answer is Unclear by design",
      "A qualification gate turns what the model has proved into what it is allowed to say, and removing it would have passed six damaged routers",
      "Photos are downscaled and re-encoded in the browser, which strips location data, and are only ever served to an administrator",
      "Inference costs nothing: an open-weight model on local hardware, reached through a gateway that checks a token",
    ],
    workflow: [
      "Photograph one face of the router",
      "Quality gate",
      "Vision model observes",
      "ERTH rules decide",
      "Qualification gate",
      "Acceptable, Not acceptable or Unclear",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "RPOMS AI checks the cosmetic condition of a refurbished router from a photo. Someone photographs one face of the casing, and the system answers ACCEPTABLE, NOT ACCEPTABLE or UNCLEAR, with a short explanation, against the programme's written acceptance criteria. An admin area, not linked from the public page, covers inspections and reviews, the reference set, model configuration and lifecycle, settings and an audit log.",
          "It belongs to the RPOMS ecosystem but shares nothing with RPOMS: its own repository, its own database and its own deployment. I built it alone, from the design of the decision pipeline to the evaluation and the inference setup.",
        ],
      },
      {
        heading: "Problem",
        body: [
          "The programme's cosmetic acceptance criteria exist only as thirteen annotated example photos in a spreadsheet, each with a note and a yes or no. The notes use words like long, multiple, minimal and small, with no numbers behind them.",
          "Handing that to a vision model and asking whether a router passes would produce confident verdicts with nothing traceable behind them. The goal was a decision that can be explained, reproduced and audited, and that says Unclear rather than guessing.",
        ],
      },
      {
        heading: "How a decision is made",
        body: [
          "One pipeline function is shared by the public check and the evaluation runs. First a quality gate, with no model involved, rejects a photo that is too small, blurred, dark, over-exposed, full of glare, or where no router or no plain surface is visible. Then the vision model reports observations only: the kind of mark, how many, how large and how visible. Its output contract has no verdict field.",
          "A deterministic rule engine applies ERTH's categories to those observations, and every decision records the rule version it was made under. Finally a qualification gate compares the verdict with what the active model has proved on the reference set: a model may accept only if it made no false accepts and at least two correct accepts there. Anything it has not earned becomes UNCLEAR, which the public sees as a request to check manually.",
          "The thirteen references are pinned by hash and protected by database triggers that refuse updates and deletes. Because their original images carry drawn annotations, annotation-free copies are derived for evaluation, also hash-pinned.",
        ],
      },
      {
        heading: "Self-hosted inference",
        body: [
          "The application runs on Vercel; the model does not. Inference runs on local hardware through Ollama, behind a small gateway that checks a token, reached through a Cloudflare tunnel. The model is Qwen2.5-VL 7B, open-weight and Apache-2.0 licensed, so the inspection itself costs nothing.",
          "The cost that replaced money was time. On the CPU a new photo took 119 seconds. Enabling the integrated GPU through Vulkan brought the median to 41 seconds (38 to 82), and capping the image the model sees at 896 pixels, the scale it was evaluated at, kept a full-size phone photo inside the 60-second function limit.",
        ],
      },
      {
        heading: "Evaluation",
        body: [
          "On the thirteen references with annotations removed, the model's raw observations run through the rules give 3 correct, 6 false accepts, 1 false reject and 3 unclear. That is not good enough to accept a unit, and the system says so rather than hiding it.",
          "Under the qualification gate, the latest run (22 September 2026) gives 2 correct rejections, 0 wrong verdicts and 11 Unclear. Removing the gate would have turned six damaged routers into passes to gain one correct acceptance. Four degraded control photos (glare, blur, a very dark frame and a blank frame) were all stopped by the quality gate before reaching the model.",
        ],
        note: "Thirteen references are a floor, not statistical evidence, so no accuracy figure is claimed. The reference photos are client material and are not shown here.",
      },
      {
        heading: "Security and data",
        body: [
          "The public check needs no account. It accepts JPEG or PNG only, checked by magic bytes, up to 4 MB, from the same origin, with burst and hourly rate limits keyed by an HMAC of the address. The browser downscales and re-encodes each photo before upload, which strips EXIF and location data.",
          "Photos are stored in PostgreSQL and served only through an admin-guarded route. Admins sign in with a scrypt-hashed password or Google on an allow-list; sessions are HMAC-signed, HttpOnly cookies that expire after twelve hours, the role is re-read on every request, and an unauthorised request gets a 404. Row Level Security is enabled on every table.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "247 automated tests with Vitest across 16 files, using PGlite, PostgreSQL compiled to WebAssembly, so the schema, triggers and queries are tested without a database server. Two further tests call a live model and skip themselves when no model endpoint is configured.",
        ],
      },
    ],
    status: [
      {
        label: "Public checker and admin area",
        state: "implemented",
        detail: "Deployed on Vercel with PostgreSQL on Supabase.",
      },
      {
        label: "Quality gate, rule engine, qualification gate",
        state: "implemented",
        detail: "In the deployed code and covered by the test suite.",
      },
      {
        label: "Self-hosted inference through the gateway",
        state: "available",
        detail: "Verified end to end on local hardware on 20 and 22 September 2026. Available only while the inference machine and tunnel are running.",
      },
      {
        label: "Active model in production",
        state: "not-connected",
        detail: "No model is activated in the production database yet, so a production check currently answers that the AI check is unavailable.",
      },
      {
        label: "Use on the refurbishment line",
        state: "not-connected",
        detail: "Not used on real line photos yet; no real inspection photo with a verified verdict has been evaluated.",
      },
      {
        label: "Training and a permanent inference host",
        state: "not-connected",
        detail: "Dataset versioning and model lifecycle are scaffolded; training is deliberately not wired, and the move to a dedicated server has not started.",
      },
    ],
    limitations: [
      "The model is weak at this task: on the references it never reported a dent or tape residue.",
      "Inference is available only while the local machine and tunnel are up, and handles one analysis at a time.",
      "Thirteen low-resolution references are a floor, not statistical evidence; no accuracy figure is claimed.",
      "The model sees photos at 896 pixels on the long edge, which can hide small marks.",
      "The repository is private. Access can be granted on request.",
    ],
    roadmap: [
      "Activate a model in production and move inference to a dedicated, always-on server.",
      "Collect real workshop photos with verdicts from an ERTH-trained reviewer, and re-evaluate on them.",
      "Train or fine-tune only once there are enough verified examples per verdict.",
    ],
    confidentialNotice:
      "RPOMS AI is proprietary work for a client programme. The ERTH reference photos it is evaluated on are client material and do not appear on this page.",
    links: [
      {
        label: "GitHub profile (RPOMS AI repository is private)",
        href: "https://github.com/tirukon015",
        external: true,
      },
      {
        label: "Read the article",
        href: "/blog/a-vision-model-that-only-observes",
      },
    ],
  },

  {
    slug: "drivekeep",
    seoTitle: "DriveKeep: Fuel, Mileage & Maintenance Log for iOS",
    published: "2026-09-25",
    updated: "2026-10-20",
    name: "DriveKeep",
    fullName: "DriveKeep: photo-first fuel, mileage and maintenance log for iOS and the web",
    tagline: "Log a refill from two photos, and never mistake a guess for a measurement.",
    summary:
      "A personal log for running a car and a motorcycle. A refill starts with a receipt photo and an odometer photo; extraction fills in the form and the owner confirms. Economy is only reported when it was measured between two full tanks, estimates are labelled as estimates, and a vehicle with nothing to measure from shows \"Not available\" rather than a default. One repository: a SwiftUI iOS app with on-device extraction and opt-in Supabase sync, a Next.js web app with server-side OCR, and a standalone Express backend. Personal project; the web app is deployed on Vercel, the iOS app is not published.",
    category: "iOS / Mobile",
    categorySlug: "ios-mobile",
    categories: ["iOS / Mobile", "Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "A vehicle log where a refill starts with two photos and every number is labelled as measured or estimated, built as an iOS app, a web app and an API.",
      role: "Sole Developer",
      roleScope: "Product, iOS App, Web App, Backend API, Database & Security, Tests",
      context: "Personal project, built for the author's own car and motorcycle",
      highlights: [
        "iOS extraction on the device with Apple Vision, and Apple's Foundation Models returning structured results on iOS 27+",
        "Google sign-in through Supabase without the Google SDK; credentials in the Keychain; sync to row-level-secured tables, off by default",
        "Economy only from full tanks, estimates labelled, and \"Not available\" instead of any default figure",
        "Next.js web app with server-side OCR (sharp + Tesseract.js) and guards for backwards odometers and duplicate refills",
        "Express 5 API over PGlite with JWT auth, versioned migrations, sync tombstones and backup tooling",
        "64 backend checks (database, API, security) and 21 engine checks passing on the latest commit",
      ],
      technologies: ["Swift", "SwiftUI", "Apple Vision", "Foundation Models", "Supabase", "Next.js 16", "TypeScript", "Express 5", "PostgreSQL"],
    },
    role: "Sole Developer",
    roleScope: "Product, iOS App, Web App, Backend API, Database & Security, Tests",
    period: "September 2026 (web app on Vercel; iOS unpublished)",
    affiliation: "Personal project",
    confidential: false,
    kind: "personal-project",
    tier: "secondary",
    image: {
      src: "/images/drivekeep-mark.png",
      alt: "DriveKeep mark",
      variant: "mark",
    },
    facts: [
      { value: "64 / 64", label: "backend checks passing" },
      { value: "21 / 21", label: "calculation engine checks" },
    ],
    tech: ["Swift", "SwiftUI", "Apple Vision", "Foundation Models", "Supabase", "Next.js 16", "React 19", "TypeScript", "Tesseract.js", "Express 5", "PGlite", "Prisma"],
    techGroups: [
      { label: "iOS app", items: ["Swift", "SwiftUI", "Apple Vision", "Foundation Models (iOS 27+)", "AuthenticationServices", "Keychain", "UserNotifications"] },
      { label: "Cloud (opt-in)", items: ["Supabase Auth (Google)", "PostgreSQL with row-level security", "PostgREST", "Supabase Storage"] },
      { label: "Web app", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Recharts", "Prisma", "Tesseract.js", "sharp"] },
      { label: "Backend (standalone)", items: ["Express 5", "PGlite", "HS256 JWT", "SQL migrations", "OpenAPI"] },
      { label: "Verification", items: ["Engine test script", "Database, API and security suites", "ESLint", "tsc"] },
    ],
    highlights: [
      "A refill is two photos and a confirmation; extraction is a suggestion in an editable form, never saved on its own",
      "Economy is stored only for a full tank with no missed refill, so a top-up can never produce a false figure",
      "Without a full-tank refill, tank level, range and the refill target read \"Not available\" instead of a default",
      "On iOS, receipts are read on the phone; an image quality gate runs first and odometers pass consensus and plausibility checks",
      "Sign-in and sync exist but sync is off by default, and every synced row is restricted to its owner by RLS",
      "Car and motorcycle are isolated, each with its own tank, units and service intervals",
    ],
    workflow: [
      "Photograph the receipt",
      "Photograph the odometer",
      "Extraction fills the form",
      "Check and confirm",
      "Validate and compute",
      "Dashboard recalculates",
    ],
    shareImage: {
      src: "/images/drivekeep/og.png",
      width: 1200,
      height: 630,
      alt: "DriveKeep: log a refill from two photos, and never mistake a guess for a measurement. Dashboard and refill review screenshots.",
    },
    previewFigure: {
      src: "/images/drivekeep/dashboards.png",
      alt: "Three phone screenshots of the DriveKeep web app: the car dashboard with odometer, estimated range and tank level; the motorcycle dashboard with its own 12 litre tank; and the vehicle spending card split into fuel, service and other costs.",
      width: 1600,
      height: 1200,
      caption: "The web app's dashboards for the car and the motorcycle, and total cost of ownership. Real app, synthetic demo data.",
    },
    sections: [
      {
        heading: "Overview",
        body: [
          "DriveKeep is a log for the running costs of a car and a motorcycle: fuel, mileage, servicing and everything else a vehicle costs. It started from a spreadsheet of refills and repairs, and it is built around one rule the spreadsheet could not enforce: a number that was measured and a number that was estimated must never look the same, and a number that cannot be worked out is not shown at all.",
          "The repository holds three parts. The iOS app is the most developed: extraction on the phone, local data by default, and Google sign-in with opt-in sync to Supabase. The Next.js web app applies the same rules with OCR on the server, and it is the part shown in the screenshots below. A standalone Express backend with its own database and tests is built but not yet connected to either app. The web app is deployed on Vercel from the main branch; the iOS app is not published.",
        ],
        figures: [
          {
            src: "/images/drivekeep/dashboards.png",
            alt: "Three phone screenshots of the DriveKeep web app: the car dashboard with odometer 53,134 km, estimated range 451 km and tank level 79 percent; the motorcycle dashboard with a 12 litre tank; and the vehicle spending card showing fuel, service and other costs for both vehicles.",
            width: 1600,
            height: 1200,
            caption: "Web app: car, motorcycle and total cost of ownership. Built from the latest commit, run locally with synthetic demo data.",
          },
        ],
      },
      {
        heading: "Problem",
        body: [
          "Tracking fuel by hand fails in predictable ways. The odometer is not written down at the pump, a top-up gets treated as a full tank and the economy figure jumps, one mistyped reading makes every later distance wrong, and a second vehicle ends up in the same sheet. A spreadsheet also cannot say how much fuel is probably left or when a service is due.",
        ],
      },
      {
        heading: "Logging a refill from two photos",
        body: [
          "Add Refill asks for the receipt, then the odometer. On iOS both are read on the phone: an image check first rejects a photo that is not a receipt or an odometer, Apple's Vision framework reads the text, and on iOS 27 and later Apple's on-device Foundation Models return the litres, price and total as a structured result. Odometers go through their own path: the display is cropped, several readings are compared, and a reading has to be plausible against the previous one.",
          "In the web app the photos go to the server, where sharp produces three or four preprocessed variants, Tesseract.js reads each, and the variant that parses into the most fields with the highest confidence wins. Either way nothing is saved from extraction alone: the values land in an editable form and only Confirm & Save sends them on. The web server then rejects an odometer lower than the last reading and flags a refill that looks like a duplicate.",
        ],
        figures: [
          {
            src: "/images/drivekeep/refill-flow.png",
            alt: "Three phone screenshots of the web app: step 1 of the refill flow with a Choose from Gallery fallback; the review form after OCR with odometer 53261, fuel 22.45 litres, total RM 46.02 and price RM 2.05 filled in from a sample receipt and odometer image; and the refill history listing each refill with trip distance, cost and an ACTUAL km per litre badge.",
            width: 1600,
            height: 1200,
            caption: "Web app: camera step with the gallery fallback, the review form after real OCR of a synthetic receipt and odometer, and the resulting history.",
          },
          {
            src: "/images/drivekeep/refill-workflow.png",
            alt: "Workflow diagram of the web app: receipt photo, odometer photo, server OCR, then a human review step; on save the server rejects a backwards odometer with 400 and flags duplicates with 409, computes distance and full-tank efficiency, and the dashboard recalculates ACTUAL and ESTIMATED figures.",
            width: 1600,
            height: 880,
            caption: "The web refill path as implemented, including the server rules applied on save.",
            wide: true,
          },
        ],
      },
      {
        heading: "Measured, estimated, or not available",
        body: [
          "Fuel economy is stored only for a full tank with no missed refill before it; a partial fill makes distance divided by litres meaningless. The fuel probably in the tank is carried forward refill by refill (previous estimate, plus litres added, minus distance over average economy, clamped to the tank size) and range follows from it. Both are labelled ESTIMATED.",
          "The last change to the project removed every default that stood in for missing data. Earlier, a new vehicle showed a 75% tank and a 10 or 25 km/L economy it had never measured, and those numbers flowed into range and the refill target. Now the engine returns nothing, the card says \"Not available\", and the app asks for a refill instead.",
        ],
      },
      {
        heading: "Accounts and sync on iOS",
        body: [
          "The iOS app works on local data with no account. Sign-in is Google through Supabase, run in the system's authentication session so no Google SDK or client secret ships in the app; tokens and the Supabase configuration are kept in the Keychain only. An earlier build derived a user id from the email address on the phone. That id existed in no database, so every row-level security policy would have rejected it, and it was replaced with the real Supabase identity.",
          "Cloud sync is off by default, so sign-in can be checked without pushing a single record. When it is switched on, records go to Supabase tables whose policies limit every row to its owner, deletes travel as tombstones so a record removed offline does not come back, photos are uploaded once, and changes queue while the phone is offline.",
        ],
        note: "The iOS app could not be built or run for this write-up (the audit machine runs Windows), and the project has no automated iOS tests. The behaviour described here is from the source code.",
      },
      {
        heading: "Architecture",
        body: [
          "The three parts do not share a live data path yet. The iOS app keeps its data on the phone and optionally syncs to Supabase. The web app calls ten REST routes backed by Prisma and PostgreSQL when a database is configured, or an in-memory store otherwise. The Express backend is an API on its own PostgreSQL, run in-process with PGlite so it needs no database server, with JWT auth, versioned migrations, an audit log, sync tombstones, and backup, restore and backup-verification scripts.",
        ],
        figures: [
          {
            src: "/images/drivekeep/architecture.png",
            alt: "Architecture diagram: a native iOS app with SwiftUI views, a local data store, on-device extraction and an auth and sync manager that optionally talks to Supabase Auth, PostgreSQL with row-level security and Storage; a Next.js web app with REST routes and server-side OCR; and a standalone Express and PGlite backend marked built and tested but not connected to either client.",
            width: 1600,
            height: 1090,
            caption: "What each part does, what is optional, and what is not connected yet.",
            wide: true,
          },
          {
            src: "/images/drivekeep/data-model.png",
            alt: "Data model diagram of the web app: a Vehicle has many Refills, OdometerChecks, Expenses and Maintenance items, all deleted with the vehicle.",
            width: 1600,
            height: 760,
            caption: "The web app's five models. Range, fuel balance and due status are computed, not stored.",
            wide: true,
          },
        ],
      },
      {
        heading: "Servicing and reports",
        body: [
          "Each vehicle has its own service items with an interval in kilometres, in months, or both; an item is overdue when either limit is passed, so tyres can be overdue by time while still well inside their distance. Reports show monthly fuel against other spending and the economy trend, and the web app exports refills, expenses and the service schedule to CSV.",
        ],
        figures: [
          {
            src: "/images/drivekeep/maintenance-reports.png",
            alt: "Two phone screenshots of the web app: the maintenance schedule with an engine oil change overdue by 34 km and a tyre rotation overdue by date; and the reports page for the motorcycle with a monthly spending bar chart and a fuel efficiency line chart.",
            width: 1600,
            height: 1200,
            caption: "Web app: service items due by distance or by date, and reports for the motorcycle.",
          },
        ],
      },
      {
        heading: "What went wrong, and what it taught",
        body: [
          "Defaults are claims. A 75% tank and a 10 km/L economy looked harmless as placeholders, but on screen they read as measurements and fed every estimate after them. Removing them made new vehicles look emptier and the app more honest.",
          "Odometer digits confuse OCR. In a test of the web pipeline on a synthetic odometer display, the digits-only pass read 053261 as 953261. The plausibility check against the previous reading discarded it and 53,261 was used. Reading more than once and letting domain knowledge choose is what made the result usable.",
          "Tests that depend on state are fragile. The backend's API and security suites pass 64 of 64, but only after the database has been migrated and seeded; on a fresh checkout they fail. The next step is for the suite to create its own database.",
        ],
      },
      {
        heading: "Testing and verification",
        body: [
          "On a fresh clone of the latest commit: the web calculation engine's test script passes 21 of 21 (12 scenarios and 9 regression checks); TypeScript, ESLint on the web source and the production build pass; the backend passes 12 database, 35 API and 17 security checks after migrate and seed. The security checks cover missing, forged and expired tokens, access to another user's records, SQL injection in paths and bodies, malformed JSON and invalid identifiers. The web screens here come from a local production build of that commit, including a real OCR call on a synthetic receipt.",
          "Not verified: the iOS app (no macOS machine and no XCTest target), the Supabase sign-in and row-level security in a live project, and ESLint across the whole repository, which reports 30 errors in the backend's CommonJS scripts because the root configuration does not exclude them.",
        ],
      },
    ],
    status: [
      {
        label: "Web app: photo-first refill, OCR, engine, guards, maintenance, reports",
        state: "implemented",
        detail: "Live on Vercel at drivekeep-gamma.vercel.app, deployed from the main branch and covered by the engine tests. It has no sign-in yet.",
      },
      {
        label: "iOS app with on-device extraction",
        state: "available",
        detail: "Source complete for the main screens; not built or run during this audit, and no automated iOS tests.",
      },
      {
        label: "iOS sign-in and cloud sync (Supabase, RLS)",
        state: "available",
        detail: "Implemented and off by default. Not verified against a live Supabase project here.",
      },
      {
        label: "Express backend with PGlite",
        state: "available",
        detail: "64 of 64 checks pass after migrate and seed. Not connected to either app.",
      },
      {
        label: "Web sign-in and one shared backend",
        state: "not-connected",
        detail: "Not built yet.",
      },
      {
        label: "Live fuel-price updater",
        state: "not-connected",
        detail: "Unbuilt roadmap concept (Idea-only); no external scraping pipeline, government API integration, or background task currently exists.",
      },
    ],
    limitations: [
      "The iOS app is not published on the App Store or TestFlight.",
      "The deployed web app has no sign-in; its API is open to anyone who can reach it.",
      "Odometer OCR defect in web pipeline (src/lib/ocr.ts): candidate numbers containing 'trip' or sorted naively in ascending order can misclassify trip meter values as odometer totals when ambiguous candidate numbers appear on receipts; fix is pending formal multi-line heuristic.",
      "Live fuel-price updater remains an unbuilt roadmap concept (Idea-only; no API or scraping pipeline implemented).",
      "The three parts keep separate data: the iOS app uses Supabase, the web app its own database, and the backend is not used by either.",
      "No automated iOS tests, and the iOS app was not built for this write-up.",
      "The backend's tests need a migrated and seeded database.",
      "Web: refills and expenses cannot be edited or deleted, and the Reports total leaves out servicing while the dashboard includes it.",
      "The repository is private. Access can be granted on request.",
    ],
    roadmap: [
      "One backend for both apps",
      "Sign-in for the web app",
      "Unit tests for the iOS calculation engine and extraction",
      "Backend tests that create their own database",
      "Edit and delete for refills and expenses",
    ],
    links: [
      {
        label: "Live web app",
        href: "https://drivekeep-gamma.vercel.app",
        external: true,
      },
      {
        label: "GitHub profile (DriveKeep repository is private)",
        href: "https://github.com/tirukon015",
        external: true,
      },
    ],
  },

  {
    slug: "spendrop",
    seoTitle: "SpenDrop: Personal Finance & Receipt OCR App",
    published: "2026-09-25",
    updated: "2026-12-03",
    name: "SpenDrop",
    fullName: "SpenDrop: tri-platform personal finance and on-device receipt intelligence (iOS, Android, Web)",
    tagline: "Share a payment screenshot, get an expense. Local-first, sub-millisecond saves, with shared bills and multi-platform sync.",
    summary:
      "A cross-platform personal finance ecosystem spanning native iOS (SwiftData, Apple Vision OCR), native Android (Kotlin, Jetpack Compose, Room SQLite, Google ML Kit), and a Next.js 16 Web PWA. Share a payment confirmation from Touch 'n Go, a bank app, or Apple Pay, or pick a receipt photo, and SpenDrop extracts financial metadata on-device before confirmation. Features a local-first persistent outbox with verified 0.240 ms save latency, Hybrid Split (combining individual fixed allocations with automatic remainder distribution), integer-sen exact arithmetic, and an evaluation corpus of 9,811 test cases. Local-first with optional Supabase cloud sync. Personal project; verified on iOS simulator, Android hardware (OPPO A57), and web production.",
    category: "iOS / Mobile",
    categorySlug: "ios-mobile",
    categories: ["iOS / Mobile", "Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "A tri-platform personal finance system engineered for sub-millisecond persistence (0.240 ms) and on-device receipt OCR across iOS, Android, and the Web.",
      role: "Sole Developer",
      roleScope: "Product Design, iOS Architecture, Android Jetpack Compose App, Web App, ML Kit/Vision OCR Engines, Tests",
      context: "Personal project, built for everyday Malaysian payments and multi-platform parity",
      highlights: [
        "Tri-platform parity: Native iOS (SwiftData/SwiftUI), native Android (Kotlin/Compose/Room), and Next.js 16 Web PWA",
        "Sub-millisecond local persistence: 0.240 ms on-device save latency with background persistent outbox sync active (PR #5)",
        "On-device OCR without cloud APIs: Apple Vision on iOS, Google ML Kit on Android, covering Malaysian bank receipts and e-wallets",
        "9.8k AI evaluation corpus: 9,811 test cases across train, dev, holdout, and adversarial sets with an independent integer-sen math oracle (PR #4)",
        "Hybrid Split: Combines group fixed, individual fixed, and automatic remainder distribution without sen rounding discrepancies",
        "Separation of Funding Accounts from Payment Channels, with reconciliation merging Apple Pay taps with delayed bank debits",
        "619 in-app iOS checks across 27 suites, 298 Android JVM tests, and 52 Android UI/Robolectric tests passing; verified on physical OPPO A57",
      ],
      technologies: ["Swift", "SwiftUI", "SwiftData", "Kotlin", "Jetpack Compose", "Room SQLite", "Google ML Kit", "Apple Vision", "Next.js 16", "Supabase"],
    },
    role: "Sole Developer",
    roleScope: "Product Design, iOS Architecture, Android Jetpack Compose App, Web App, ML Kit/Vision OCR Engines, Tests",
    period: "September – October 2026 (Web deployed; iOS simulator & Android local APK)",
    affiliation: "Personal project",
    confidential: false,
    kind: "personal-project",
    tier: "secondary",
    facts: [
      { value: "0.240 ms", label: "on-device save latency" },
      { value: "9,811", label: "evaluated test cases" },
      { value: "572+", label: "automated tests across platforms" },
    ],
    tech: ["Swift", "SwiftUI", "SwiftData", "Kotlin", "Jetpack Compose", "Room SQLite", "Google ML Kit", "Apple Vision", "Next.js 16", "Supabase"],
    techGroups: [
      { label: "App", items: ["Swift", "SwiftUI", "SwiftData", "Swift Charts", "PhotosUI"] },
      { label: "Capture", items: ["Share Extension (UIKit host + SwiftUI)", "App Group shared container", "Apple Vision (VNRecognizeTextRequest)"] },
      { label: "Parsing", items: ["Rule-based Malaysian transaction parser", "Monetary candidate classification", "Provider, merchant and category detection", "Duplicate detector"] },
      { label: "Data & money", items: ["SwiftData VersionedSchema (V1 to V6)", "SchemaMigrationPlan", "Integer-sen money maths", "Local backups and JSON export"] },
      { label: "Accounts & cloud (optional)", items: ["Supabase Auth, Storage and Postgres (RLS)", "Google sign-in with OAuth PKCE", "ASWebAuthenticationSession", "Keychain"] },
      { label: "Verification", items: ["619-check in-app test runner", "6 XCUITest flows", "Image pipeline diagnostics", "Simulator builds with xcodebuild"] },
    ],
    highlights: [
      "Sharing a screenshot to SpenDrop opens a review form already filled in: amount, merchant, provider, category, date and reference",
      "Receipts are read on the phone with Apple Vision; nothing leaves the device unless the user turns on cloud backup",
      "Each RM value gets a label, and advertisement, balance, fee and cashback amounts are excluded from the payment",
      "Sender and recipient banks are told apart in interbank transfers, and Apple Pay is linked to the underlying bank",
      "The same screenshot shared twice is caught before it is saved, with an explicit Add Anyway",
      "PayBook keeps people and their payment details, shows who owes whom, and records repayments",
      "Splits equally, by parts or by exact amounts, whoever paid, and always add up to the sen",
    ],
    workflow: [
      "Share a payment screenshot",
      "OCR on the phone",
      "Classify amounts and detect provider",
      "Check for duplicates",
      "Confirm on the review form",
      "Save to the shared store",
    ],
    shareImage: {
      src: "/images/spendrop/og.png",
      width: 1200,
      height: 630,
      alt: "SpenDrop: share a payment screenshot, get an expense, read on the phone. Share Extension review and in-app review screenshots.",
    },
    previewFigure: {
      src: "/images/spendrop/share-flow.png",
      alt: "Three iPhone screenshots of SpenDrop: the dashboard with today, week and month totals; the iOS share sheet with SpenDrop in the app row; and the Share Extension's review form showing Payment Detected, RM 18.50, McDonald's, Food, Touch 'n Go.",
      width: 1600,
      height: 1200,
      caption: "Dashboard, the share sheet, and the extension's filled-in review. iPhone 17 simulator, synthetic data.",
    },
    sections: [
      {
        heading: "Overview",
        body: [
          "Most everyday payments in Malaysia now end with a confirmation screen: Touch 'n Go, a bank app, DuitNow QR, Apple Pay. SpenDrop turns that screen into an expense. Take a screenshot, share it to SpenDrop, check the form it fills in, and save. Cash spending goes in by hand with Quick Cash.",
          "This page follows the iOS app, one of three clients beside the native Android app and the Next.js 16 web app. It is native, with a Share Extension, written in Swift and SwiftUI with SwiftData for storage and Apple's Vision framework for OCR. Reading and parsing run on the phone, and the app is local-first: it works offline with no account, and there is no third-party package. Version 1.4.0 adds optional sign-in with cloud backup to Supabase. It is verified on the simulator; it is not on the App Store.",
        ],
        figures: [
          {
            src: "/images/spendrop/share-flow.png",
            alt: "Three iPhone screenshots of SpenDrop: the dashboard with today, week and month totals and provider-tagged rows; the iOS share sheet with SpenDrop in the app row; and the Share Extension review form showing Payment Detected, RM 18.50, paid to McDonald's, category Food, payment Touch 'n Go, 16 September 2026.",
            width: 1600,
            height: 1200,
            caption: "From dashboard to share sheet to a filled-in expense. Real app on an iPhone 17 simulator; the shared screenshot is synthetic.",
          },
        ],
      },
      {
        heading: "Problem",
        body: [
          "Expense apps ask you to type what your phone already shows you. The payment screen has the amount, the merchant, the provider and a reference number, but copying them by hand is slow enough that most people stop doing it. And a payment confirmation is financial data: sending it to a server to be read is a poor trade for convenience.",
        ],
      },
      {
        heading: "From screenshot to expense",
        body: [
          "The Share Extension receives the image from any app's share sheet. Vision reads the text on the phone, on an image downsampled to 1280 pixels to stay inside the extension's memory limit, and the lines are sorted into rows. A rule-based parser then works out what the screen is: which provider, which merchant, which category, the date and time, and the reference number. The extension shows the result as a review form; nothing is saved until the user confirms.",
          "The app and the extension are two separate processes, so they share one SwiftData store through an App Group. An expense saved from the share sheet is on the dashboard the next time the app opens, and the duplicate check in the extension can see everything the app has saved.",
        ],
        figures: [
          {
            src: "/images/spendrop/architecture.png",
            alt: "Architecture diagram: the Share Extension and the app both feed a shared on-device engine of Vision OCR, amount candidate classification, provider and merchant detection, a duplicate detector and a review screen, which saves to an App Group SwiftData store read by the dashboard, analytics and PayBook.",
            width: 1600,
            height: 900,
            caption: "Two targets compile the same engine and share one store. Reading and parsing never leave the phone.",
            wide: true,
          },
        ],
      },
      {
        heading: "Choosing the right amount",
        body: [
          "A payment screen rarely has one number on it. A Touch 'n Go confirmation can carry an advert for an RM 450 air conditioner under an RM 18.50 payment; a receipt lists a subtotal, a service charge and a total; a bank screen shows the balance. The parser labels every RM value it finds (total, fee, balance, cashback, discount, advertisement) and chooses from the valid candidates only. When several remain, the review form shows them as one-tap alternatives; when one remains, the row is hidden.",
          "Screens that are not payments at all, such as a balance, a credit limit or reward points, are recognised and are not saved as expenses, or are flagged for review. Sharing the same screenshot twice is caught by its reference number, or by the same merchant and amount on the same day within a 48-hour window, and the user decides whether to add it anyway.",
        ],
        figures: [
          {
            src: "/images/spendrop/parsing.png",
            alt: "Three iPhone screenshots: a receipt review with RM 19.08 selected as the total and other amounts offered as possible amounts; the Touch 'n Go review with RM 18.50 chosen and no advertisement price offered; and a Possible Duplicate Expense alert for the same transaction reference with Cancel and Add Anyway.",
            width: 1600,
            height: 1200,
            caption: "The total wins and the alternatives stay one tap away; the advert's RM 450 is never offered; a repeated share is caught.",
          },
        ],
      },
      {
        heading: "Payment channels, accounts and reconciliation",
        body: [
          "A payment answers two separate questions, and the app keeps them separate. The Payment Channel is how it was paid: Apple Pay, QR payment, DuitNow QR, bank transfer, online banking, card, e-wallet or cash. The Funding Account is where the money came from, a bank, an e-wallet or cash. Detection is conservative: when the screen does not say, the channel stays Unknown rather than being guessed. Since 1.4.0 funding accounts are real records, with money recorded in and out per account, and deliberately no balance field, because the app records activity rather than reading a bank.",
          "The same purchase often arrives twice: once as an Apple Pay tap and again, days later, as the bank's own record. Before saving, a reconciliation engine looks for an existing expense with the same amount within 48 hours. When it finds one it merges the two, filling in whatever the first record lacked (channel, funding account, merchant, reference) instead of adding a second expense. Separate duplicate checks warn on a repeated reference, or the same merchant and amount close together, for both expenses and money records, and never delete anything on their own.",
          "Categories learn from use: saving or correcting an expense teaches the app, on the device, which category a merchant belongs to.",
        ],
      },
      {
        heading: "The rest of the app",
        body: [
          "Around capture sits the rest of the app, in five tabs. Home shows today, week and month spending, with cash flow and balances when they apply. Transactions is one filterable timeline of expenses, money in, money out and transfers. PayBook holds people and their payment details, with calculated balances and recorded repayments. Breakdown, built with Swift Charts, splits spending and cash flow by category, payment channel, account and merchant. More holds accounts, settings and a self-test runner that executes the app's in-app checks on the device. A Shortcuts action, Log Apple Pay Purchase, lets the Wallet transaction automation hand an Apple Pay tap straight to SpenDrop.",
        ],
        figures: [
          {
            src: "/images/spendrop/app.png",
            alt: "Three iPhone screenshots: analytics with a category donut chart and top category and payment source; the in-app test runner reporting All Tests Passed 48 of 48; and PayBook listing payees with masked account numbers.",
            width: 1600,
            height: 1200,
            caption: "Analytics, the in-app test run and PayBook, from a build before version 1.4.0, when the suite had 48 checks (it now has 619).",
          },
        ],
      },
      {
        heading: "Version 1.4: shared money, safe data and optional backup",
        body: [
          "Version 1.4.0 turns the expense log into a small personal-finance model without making normal entry any longer. Each number answers one question: an expense's amount is always the full bill, spending is my share of it, money in and money out cover income, refunds, loans and repayments, net cash flow is the difference, and a person's balance says who owes whom. A bill can be split equally, by parts or by exact amounts, whoever paid, and all of this arithmetic runs in integer sen so a split always adds up exactly. Balances are calculated when they are shown, never stored.",
          "The data is protected before any of that ships. The SwiftData store moved to an explicit versioned schema with a migration plan, a copy is taken before every upgrade, and a store that cannot be opened puts the app into a safe mode that deletes nothing. Local backups keep a dated history and export to JSON. Sign-in is optional: Google through OAuth PKCE or email, with the session in the Keychain, and it adds an append-only cloud backup to Supabase, with Row Level Security policies written to restrict each row to its owner. A restore merges by record and takes a local safety copy first.",
        ],
      },
      {
        heading: "What went wrong, and what it taught",
        body: [
          "Adverts looked like payments. A Touch 'n Go confirmation can show an RM 450 air-conditioner banner under an RM 22.00 transfer, and any pattern for an RM amount matches both. The fix gives every amount a meaning before any is chosen: advertisement keywords, the words on neighbouring lines, and position, using Vision's bounding boxes, since adverts sit in the bottom of the screen. Layout turned out to be a stronger signal than the text alone.",
          "Interbank transfers name two banks. A CIMB to Maybank receipt mentions both, and the expense belongs to CIMB. Keyword matching alone was ambiguous, so the parser now reads the screen as a document: it collects the banks named after a recipient label first, then reads the from-block, and never attributes a payment to a bank that only appears as the recipient. Apple Pay is treated the same way, as a wrapper around the bank behind it.",
          "Column-aligned receipts still break it. On a synthetic receipt with the label and the amount far apart, Vision returned \"TOTAL\" and \"RM 19.08\" as separate observations, the total lost its label, and a line item won. The review screen correctly downgraded to \"Possible Expense Detected\", and the case is recorded as a known limitation rather than hidden.",
        ],
      },
      {
        heading: "Testing and verification",
        body: [
          "The app carries its own test runner, run in memory or in temporary folders so the real database is never opened. It has grown to 619 checks across 27 suites, covering parsing, providers and real reference screenshots; data safety, from safe mode to frozen schemas and backups; the money model, splits and migrations; accounts and money in and out; shared expenses and PayBook balances; the unified timeline; and sign-in and cloud backup against a simulated Supabase server. Six XCUITest flows drive the app itself: tabs, adding an expense, a split with its PayBook balance, accounts with money in and a transfer, the cash-flow views and the account screen.",
          "The repository's sync design document records the verification of 8 October 2026 on an iPhone 17 Pro Max simulator: 619 of 619 in-app checks passed across 27 suites. The UI tests were not run in that verification; their last recorded run is 29 September 2026 on the iOS 27 simulator, when 6 of 6 passed and both the app and the Share Extension built. The parser checks feed synthetic OCR text, so they test the parser, not Vision's recognition quality. There is no CI yet, and version 1.4.0 has not yet been verified on a physical iPhone.",
        ],
        note: "Every screenshot on this page is from the real app on a simulator, captured before version 1.4.0. The payment screenshot and the receipt it reads are synthetic images made for testing; PayBook shows the app's built-in sample payees.",
      },
    ],
    status: [
      {
        label: "Capture, parsing, review, duplicates, history, analytics, PayBook",
        state: "available",
        detail: "Working on the simulator; earlier builds also ran on the developer's iPhone. Not published on the App Store or TestFlight.",
      },
      {
        label: "In-app checks and UI tests",
        state: "available",
        detail: "619 of 619 in-app checks across 27 suites recorded in the verification of 8 October 2026 on an iPhone 17 Pro Max simulator; the UI tests were not run then, and their last recorded run is 6 of 6 XCUITest flows on 29 September 2026 on the iOS 27 simulator. Version 1.4.0 not yet verified on a physical iPhone.",
      },
      {
        label: "Splits, money in and out, PayBook balances, accounts",
        state: "available",
        detail: "In version 1.4.0, verified on the simulator by the in-app checks and UI tests.",
      },
      {
        label: "Optional sign-in and cloud backup (Supabase)",
        state: "available",
        detail: "Implemented with Google (OAuth PKCE) or email sign-in and an append-only backup with Row Level Security policies. Tested against a simulated server; the policies have not yet been run on a live Supabase project.",
      },
      {
        label: "Camera capture on iOS, multi-currency amounts, CI",
        state: "not-connected",
        detail: "Not implemented yet: on iOS, capture is from screenshots and Photos (the Android app has an in-app receipt camera), and the currency preference is stored but all amounts are in RM.",
      },
    ],
    limitations: [
      "The parser is keyword-driven: an unfamiliar layout falls back to \"Unknown\" with low confidence.",
      "Column-aligned paper receipts can lose the label on the total, so a line item may be proposed instead.",
      "One synthetic screenshot read 9:42 PM as 9:42 AM.",
      "Some local saves still ignore errors, and deleting an expense leaves its receipt image on disk.",
      "Cloud backups are protected by HTTPS, sign-in and Row Level Security but are not end-to-end encrypted, and receipt images are not backed up.",
      "Account totals are recorded activity, not live bank balances.",
      "The iOS app is iPhone only, portrait only and English only. There is no CI on any platform.",
      "The repository is private. Access can be granted on request.",
    ],
    roadmap: [
      "Verify sign-in and cloud backup on a live Supabase project and a physical iPhone",
      "Replace the remaining ignored saves with handled errors",
      "CI running the build, the in-app checks and the UI tests",
      "Camera capture on iOS, transfers from the Share Extension, and currency support",
      "Optional receipt images in backups, and deleting them with their expenses",
    ],
    links: [
      {
        label: "GitHub profile (SpenDrop repository is private)",
        href: "https://github.com/tirukon015",
        external: true,
      },
    ],
  },

  {
    slug: "rukon-link",
    seoTitle: "rukon-link: QR Link Hub with Gated Contact Details",
    published: "2026-09-30",
    updated: "2026-10-20",
    name: "rukon-link",
    fullName: "rukon-link: QR link hub with gated contact details and first-party analytics",
    tagline: "A link page for a QR code that shares social links openly and contact details only on request.",
    summary:
      "A personal link hub built for a QR code: public social links, and email, phone and WhatsApp released only after a visitor asks through a validated, rate-limited form. It carries its own privacy-first analytics (no third-party trackers, no cookies, no stored IP addresses) and a private admin dashboard with a contact-request inbox and data-retention settings. Next.js 16, TypeScript and Supabase PostgreSQL, deployed on Vercel at link.rukon.dev.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "One QR code for every profile, without putting private contact details in the page.",
      role: "Sole Developer",
      roleScope: "Product, Full-Stack Build, Database, Security & Analytics",
      context: "Personal project",
      highlights: [
        "Contact details live only in server-side environment variables and are released per request, never shipped in the page",
        "Contact form with same-site checks, a honeypot, a minimum fill time, validation and a database-backed rate limit",
        "First-party analytics with no cookies or third-party trackers; addresses are stored only as a daily-rotating salted hash",
        "Admin dashboard: traffic, sources, devices and locations, per-link clicks, and a contact-request inbox",
        "Retention settings with a scheduled purge that rolls old events up into daily totals",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS v4"],
    },
    role: "Sole Developer",
    roleScope: "Product, Full-Stack Build, Database, Security & Analytics",
    period: "October 2026 (live)",
    affiliation: "Personal project",
    confidential: false,
    kind: "personal-project",
    tier: "secondary",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Supabase Auth", "PostgreSQL", "pg_cron"],
    techGroups: [
      { label: "Application", items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Server actions"] },
      { label: "Data", items: ["Supabase PostgreSQL", "Row Level Security (deny by default)", "SQL aggregate functions", "pg_cron retention job"] },
      { label: "Security", items: ["Supabase Auth (admin)", "HMAC-signed reveal tokens", "Same-site checks", "Rate limiting", "Security headers"] },
    ],
    highlights: [
      "Private contact details are server-only and released per request, with a signed token that lets the same visitor see them again for 24 hours",
      "The contact form checks same-site origin, a honeypot, fill time and every field, and is rate-limited per hashed address in the database",
      "Analytics without cookies or third parties: page views and link clicks sent by beacon, bots filtered, IP addresses never stored",
      "One SQL function returns every dashboard figure in a single round trip",
      "Old events are rolled up into daily totals and deleted on a schedule, with retention set from the admin panel",
    ],
    workflow: [
      "Scan the QR code",
      "Open a social link, or ask for contact details",
      "Validate and rate-limit the request",
      "Release only the methods asked for",
      "Review requests and traffic in the admin panel",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "rukon-link is the page behind a personal QR code. It lists social profiles and links to this portfolio openly, while email, phone and WhatsApp are kept off the page and released only when a visitor asks. Behind it is a private admin panel for the requests and for the page's own analytics.",
        ],
      },
      {
        heading: "Contact details on request",
        body: [
          "The private details exist only in server-side environment variables, so they are never in the HTML or the JavaScript a visitor downloads. A visitor who wants them fills in a short form with their name, email and consent. The server checks that the request came from the same site, rejects a filled honeypot or a form completed implausibly fast, validates and cleans every field, and applies a rate limit stored in the database against a hashed address: three requests in ten minutes, ten a day.",
          "It then returns only the methods the visitor asked for, with a signed token, compared in constant time, that lets them see the details again for 24 hours without asking twice. Every request lands in the admin inbox, where it can be marked contacted or handled, or deleted.",
        ],
      },
      {
        heading: "Privacy-first analytics",
        body: [
          "Page views and link clicks are recorded by the site itself, with no third-party tracker and no cookies. The raw IP address is never stored: only a hash of it with a secret salt and the date, which changes daily and cannot be linked across days. Country and city come from the hosting edge, and bot traffic is filtered out.",
          "The admin dashboard shows views, visits, unique visitors, link clicks and contact requests for today, yesterday, seven or thirty days, this month or a custom range, with a traffic chart and breakdowns by source, device, operating system, browser and location. A single SQL function computes the whole dashboard in one round trip. Events older than the retention period, 90 days by default and adjustable from the admin panel, are rolled up into daily totals and deleted by a scheduled job.",
        ],
      },
      {
        heading: "Architecture and security",
        body: [
          "One Next.js 16 application on Vercel with Supabase PostgreSQL behind it. Four tables, all prefixed and with Row Level Security enabled and no policies, so only the server can read or write them. Admin access is Supabase email sign-in restricted to one confirmed address, checked in every admin page and API route; the request proxy only refreshes the session and marks admin responses private and not indexable.",
          "The site sends a standard set of security headers, generates its own social share images, and keeps the admin area and API out of search engines.",
        ],
      },
    ],
    status: [
      {
        label: "Public link page, contact requests, analytics, admin panel",
        state: "implemented",
        detail: "Live at link.rukon.dev on Vercel, with the admin area and API excluded from search engines.",
      },
      {
        label: "Notifications for new contact requests",
        state: "not-connected",
        detail: "Not built: new requests appear only in the admin inbox.",
      },
    ],
    limitations: [
      "No automated tests or CI; lint and type checks only.",
      "No Content Security Policy yet, and the analytics endpoint's rate limit is per server instance.",
      "One admin account.",
      "The repository is private. Access can be granted on request.",
    ],
    links: [
      {
        label: "Live site",
        href: "https://link.rukon.dev",
        external: true,
      },
      {
        label: "GitHub profile (rukon-link repository is private)",
        href: "https://github.com/tirukon015",
        external: true,
      },
      { label: "LinkNest case study", href: "/work/link-nest" },
    ],
  },

  {
    slug: "inspection-hub",
    seoTitle: "Inspection Hub: Laptop Inspection History & Hardware API",
    seoDescription: "An ASP.NET Core and PostgreSQL server for laptop inspections: hardware history, change detection, remote scans and an API that ITMS reads. In production.",
    published: "2026-12-21",
    updated: "2026-12-24",
    name: "Inspection Hub",
    fullName: "Inspection Hub: central inspection records, hardware history and integration API for refurbished laptops",
    tagline: "The server where every laptop inspection lands, every hardware change is noticed, and other systems ask what a laptop really contains.",
    summary:
      "The central server of my laptop inspection platform. The portable BBTech Laptop Tool inspects laptops from registered USB drives; the Inspection Hub receives what it finds, keeps every hardware scan, compares each one with the one before and lists what changed for a person to review. It is where the platform is administered (USB drives, employees, departments, checklists, test definitions, updates and audit), and it answers ITMS through a read API for hardware history, remote scan requests and customer-return evidence. ASP.NET Core 8 with PostgreSQL on a self-hosted Ubuntu server, in production since 5 December 2026.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS", "Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "A production server for laptop inspections: it keeps every hardware scan, detects part changes for review, and gives ITMS a read API for hardware history and returns.",
      role: "Sole Developer",
      roleScope: "Architecture, ASP.NET Core API, PostgreSQL schema and migrations, administration UI, deployment on a self-hosted Ubuntu server, ITMS integration API",
      context: "BBTech (Blue Bee Technologies), Cyberjaya. Server side of the BBTech Laptop Tool, in its own part of the same repository.",
      highlights: [
        "Took the Hub to production on 5 December 2026 behind a Cloudflare Tunnel and nginx, running as its own hardened systemd service",
        "Stores every hardware snapshot unchanged and lists replaced, added, removed and worn parts for a person to review",
        "Read API for ITMS: laptops by serial or part serial, scans, changes, online state, scan requests and returns",
        "Nightly checksummed backups with a tested, checksum-verified restore",
        "Added role-based access, Help & Support with email notification and full test traceability in releases 2.11.0 to 2.18.2",
        "385 automated Hub tests run on every change (release 2.18.2, 23 December 2026)",
      ],
      technologies: ["C#", "ASP.NET Core 8", "PostgreSQL", "nginx", "Cloudflare Tunnel", "systemd", "xUnit"],
    },
    role: "Sole Developer",
    roleScope: "Architecture, ASP.NET Core API, PostgreSQL schema and migrations, administration UI, deployment on a self-hosted Ubuntu server, ITMS integration API",
    period: "December 2026 – present (in production since 5 December 2026)",
    affiliation: "BBTech (Blue Bee Technologies Sdn. Bhd.)",
    confidential: true,
    kind: "professional",
    tier: "secondary",
    home: {
      line: "The server behind the laptop platform: inspection records, hardware change detection and an API that ITMS reads.",
      points: [
        "ASP.NET Core 8 and PostgreSQL on a self-hosted Ubuntu server, in production since 5 December 2026",
        "Keeps every hardware scan and flags replaced, added or worn parts for review",
        "Remote scan requests and customer-return evidence for ITMS",
        "385 automated Hub tests on every change",
      ],
    },
    ecosystem: {
      label: "Connected systems",
      systems: [
        {
          name: "BBTech Laptop Tool",
          relation: "Sends inspections from registered USB drives",
          summary: "The portable Windows application that reads each laptop's hardware and seals its inspection records onto the USB drive before syncing them here.",
          slug: "bbtech-laptop-tool",
        },
        {
          name: "ITMS",
          relation: "Reads hardware history and opens returns",
          summary: "The inventory platform shows a laptop's hardware history on its device page, requests scans and opens customer returns through the Hub's API.",
          slug: "itms",
        },
      ],
    },
    tech: ["C#", "ASP.NET Core 8", "PostgreSQL", "nginx", "Cloudflare Tunnel", "systemd", "xUnit"],
    techGroups: [
      { label: "Server", items: ["C#", "ASP.NET Core 8", "Embedded, additive database migrations", "Self-contained linux-x64 build"] },
      { label: "Data", items: ["PostgreSQL", "Append-only hardware snapshots", "Audit history"] },
      { label: "Operations", items: ["Ubuntu", "systemd", "nginx", "Cloudflare Tunnel", "Nightly checksummed backups"] },
      { label: "Integration", items: ["Per-USB credentials for the desktop app", "Read API for ITMS", "Scan requests and returns"] },
    ],
    highlights: [
      "A hardware snapshot is never changed or deleted; each new scan is compared with the last and the differences are listed for review",
      "A difference is treated as evidence, not a conclusion: an unreadable part is recorded as unreadable, never as missing",
      "A laptop is recognised by its serial number, else its system UUID, else its mainboard serial, never by a MAC address alone",
      "The only thing another system can ask a laptop to do is a hardware scan; there is no way to run a command on it",
      "The Hub holds three reference numbers per laptop (asset, sale, warranty) and no customer data",
    ],
    workflow: [
      "Laptop Tool inspects a laptop from a registered USB drive",
      "Sealed inspection syncs to the Hub",
      "Hub compares the scan with the previous one",
      "Changes listed for a person to review",
      "ITMS reads the history, requests scans and opens returns",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "Refurbished laptops change between visits: a drive is swapped, memory is added, a battery wears out. The Inspection Hub is the place where every inspection of a laptop is kept, so those changes are visible instead of being discovered by a customer.",
          "It is the server side of my BBTech Laptop Tool. The desktop application runs from a registered USB drive and never connects to the database or to ITMS; it syncs its sealed inspection records to the Hub, and the Hub is the only place where the platform is administered: USB drives and their activation, employees and departments, checklists and test definitions, Wi-Fi and remote configuration, updates, audit history and system health.",
        ],
        note: "The Hub is internal company software. This page describes its design and behaviour; addresses, credentials and data are not shown.",
      },
      {
        heading: "Hardware history",
        body: [
          "Each inspection stores a snapshot of the laptop's hardware. A snapshot is never changed or deleted. The Hub compares each new one with the one before and lists what differs: a part replaced, added or removed, battery health or drive life down by ten points or more, a value that could not be read this time, or a BIOS change that lowers the certainty of everything else.",
          "A difference is evidence, not a conclusion. It does not say who changed a part and does not decide a warranty case. A value the laptop does not report is stored with the reason and never shown as a fault, because many batteries report no serial number or cycle count.",
        ],
      },
      {
        heading: "Remote scans and returns",
        body: [
          "Staff can ask for a fresh hardware scan of a specific laptop. The request waits up to seven days until the Laptop Tool is open on that laptop with a registered USB drive and online, and the person at the laptop is told. A hardware scan is the only thing that can be requested; there is no way to run a command on a laptop.",
          "For a customer return, the Hub keeps the hardware evidence and findings. The return or claim itself, with the customer, sale and price, stays in ITMS.",
        ],
      },
      {
        heading: "The API for ITMS",
        body: [
          "ITMS reads from the Hub through a key-protected API: laptops found by serial, asset number, model or part serial, a laptop's references and latest scan, its online state, every scan and every change, and the scan requests and returns it opened. The ownership line is explicit: hardware, scans, inspections and test results belong to the Hub; stock, sale, customer, price and the warranty decision belong to ITMS.",
          "The Hub keeps only three reference numbers per laptop, the asset, sale and warranty numbers, and no customer data.",
        ],
      },
      {
        heading: "Running it",
        body: [
          "The Hub runs on a self-hosted Ubuntu server as its own account and hardened systemd service, listening only on a loopback port behind nginx and a Cloudflare Tunnel that provides TLS. It is shipped as a self-contained build, so the server needs no .NET runtime, and its database migrations are embedded, additive and applied at start.",
          "Backups run nightly: a database dump and the release store, each with a SHA-256 checksum, keeping fourteen. Restores are checksum-verified into an empty database. Each release has its own deployment record and release notes; the live Hub runs release 2.18.2 of 23 December 2026, and each update is checked by comparing every existing table before and after it.",
        ],
      },
      {
        heading: "From 2.11.0 to 2.18.2",
        body: [
          "Between 20 and 23 December 2026 the Hub went from 2.10.0 to 2.18.2. Every attempt of every test now reaches the Hub, not only the last result in a sealed inspection: who ran it and when, repair notes, the selected tests and the decisions. Together with snapshots of what ITMS reports, that gives each laptop a full history and each employee an activity record. The administration side gained USB editing and bulk actions, protection against duplicate registrations, lifecycle counts and a submission history with retry.",
          "Access became role-based: a Super Admin decides per role whether it may open the Hub, make changes or download the Laptop Tool, the server checks it on every page and form, and every change is written to the activity history. Downloads of the Laptop Tool moved behind sign-in and are recorded. A Help & Support area lets everyone who can sign in report a problem with up to five images, follow it and reopen it, while the people who handle reports answer, assign and prioritise them and are told by email. Employees can be deleted for good without losing their past inspections or the audit trail.",
        ],
        note: "Email delivery to a real mailbox has not been exercised yet, because the live Hub has no SMTP settings.",
      },
    ],
    status: [
      {
        label: "Inspection Hub server",
        state: "implemented",
        detail: "In production since 5 December 2026; live on release 2.18.2 (23 December 2026), as recorded in its release notes.",
      },
      {
        label: "Hardware history and change detection",
        state: "implemented",
        detail: "Released in 2.3.0 (13 December 2026) with remote scan requests and returns.",
      },
      {
        label: "ITMS reading the Hub",
        state: "available",
        detail: "The Hub's API is live; the ITMS side is built on its development branch and not yet released.",
      },
      {
        label: "Automated tests",
        state: "implemented",
        detail: "385 Hub tests run on every change, as recorded in the release notes of 2.18.2.",
      },
      {
        label: "Role-based access and Help & Support",
        state: "implemented",
        detail: "Released in 2.17.0 and 2.18.0 to 2.18.2 (22 and 23 December 2026). Email notification works through the Hub's SMTP settings, which the live Hub does not have yet.",
      },
    ],
    facts: [
      { value: "385", label: "automated Hub tests" },
      { value: "5 Dec 2026", label: "in production since" },
    ],
    limitations: [
      "Internal company software: no public address, screenshot or data.",
      "Acceptance on real laptops and USB drives, and a real submission into ITMS, are still to be done.",
    ],
    confidentialNotice:
      "Built for BBTech's refurbishment operation. The design, behaviour and deployment approach are described; hosts, credentials, employees and data are omitted.",
    roadmap: [
      "Connect ITMS to the Hub in production.",
      "Complete acceptance on real laptops and USB drives.",
    ],
    links: [
      { label: "BBTech Laptop Tool case study", href: "/work/bbtech-laptop-tool" },
      { label: "ITMS case study", href: "/work/itms" },
    ],
  },

  {
    slug: "infrastructure-operations-center",
    seoTitle: "Infrastructure Operations Center: Self-Hosted Server Monitoring",
    seoDescription: "A self-hosted operations center for servers, websites and backups: live map, to-do list per server, incidents with causes, browser terminal and role-based access.",
    published: "2026-12-24",
    updated: "2026-12-24",
    name: "Infrastructure Operations Center",
    fullName: "Infrastructure Operations Center: self-hosted monitoring, incidents and server operations",
    tagline: "One screen to watch the company's servers, websites and backups, see what needs doing, and do it.",
    summary:
      "A self-hosted network and infrastructure operations center I built for my employer in December 2026. It shows every server on a live map with its connections and fallbacks, keeps a to-do list per server (updates, restarts, failed services, filling disks, certificates), opens incidents that say why something failed, and lets an operator update a server or open a terminal from the browser, within the rights their role allows. A Node.js and React application on PostgreSQL, with Prometheus, Alertmanager, Blackbox Exporter and Grafana behind its own sign-in, run with Docker Compose. Released as 1.0.0 on 24 December 2026 and watching three real servers.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software", "Systems / ERP / WMS"],
    hrOverview: {
      valueProposition:
        "A self-hosted operations center that monitors servers, websites and backups, explains failures and lets operators act from the browser with per-server rights.",
      role: "Sole Developer",
      roleScope: "Architecture, Fastify API and status engine, React operator UI, PostgreSQL schema, Prometheus and Alertmanager configuration, server agent, Docker Compose deployment, security and documentation",
      context: "Blue Bee Technologies, Cyberjaya. Internal operations tooling for the company's servers.",
      highlights: [
        "Built and released version 1.0.0 in two days (23 and 24 December 2026), in production on three real servers",
        "Every API and Grafana request passes the application's own sign-in; Grafana has no login form of its own",
        "Incidents record the evidence behind them: the PromQL, the sample time and the figures just before the failure",
        "67 of 67 acceptance and failure-simulation checks passed, including a simulated HTTP 500 detected in 28 seconds",
        "No passwords, keys, servers or addresses in the repository: an installer generates them on the machine",
      ],
      technologies: ["Node.js", "Fastify", "React", "Vite", "PostgreSQL", "Prometheus", "Alertmanager", "Grafana", "Docker Compose"],
    },
    role: "Sole Developer",
    roleScope: "Architecture, Fastify API and status engine, React operator UI, PostgreSQL schema, Prometheus and Alertmanager configuration, server agent, Docker Compose deployment, security and documentation",
    period: "December 2026 – present (1.0.0 released 24 December 2026)",
    affiliation: "Blue Bee Technologies Sdn. Bhd.",
    confidential: true,
    kind: "professional",
    tier: "secondary",
    home: {
      line: "A self-hosted operations center: live server map, to-do list per server, incidents with causes and a browser terminal.",
      points: [
        "Node.js, React and PostgreSQL with Prometheus, Alertmanager and Grafana behind one sign-in",
        "To-do list per server: updates, restarts, failed services, disks and certificates",
        "Incidents that record why something failed, with the figures just before",
        "67 of 67 acceptance checks passed; 1.0.0 released 24 December 2026",
      ],
    },
    tech: ["Node.js", "Fastify", "React", "Vite", "PostgreSQL", "Prometheus", "Alertmanager", "Blackbox Exporter", "Grafana", "Docker Compose", "Cloudflare Tunnel"],
    techGroups: [
      { label: "Application", items: ["Node.js 22", "Fastify 5", "React with Vite", "WebSocket terminal over SSH"] },
      { label: "Monitoring", items: ["Prometheus", "Alertmanager", "Blackbox Exporter (HTTP, TCP, ICMP, DNS)", "node and PostgreSQL exporters", "Grafana behind an auth proxy"] },
      { label: "Data", items: ["PostgreSQL 17", "Inventory, incidents and audit log", "Checked daily backups"] },
      { label: "Operations", items: ["Docker Compose with internal networks", "Cloudflare Tunnel, no inbound port", "Server agent for Debian and Ubuntu"] },
    ],
    highlights: [
      "A capability that is not configured for a server is shown as not monitored; it never counts as healthy",
      "Incidents open by themselves, group by dependency, and cannot be resolved while the check still fails",
      "The Update button updates one server or all, one after another, and never restarts a server",
      "Restart reasons are reported: a person, a power cut, memory, disk or network, with the figures just before",
      "Access per server: look only, helper, operator, admin, or exactly the rights ticked",
    ],
    workflow: [
      "A server is added and its agent installed",
      "Prometheus and probes collect its figures",
      "The status engine turns them into a state with evidence",
      "Failures open incidents and alerts; work appears on the to-do list",
      "An operator acts from the browser: update, terminal, acknowledge, resolve",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "The company runs several servers that carry its business systems, websites and backups. Before this project, finding out that something was wrong meant someone noticing it. The operations center puts all of it on one screen: a live map of the servers with their connections and fallback servers, a to-do list per server, incidents, performance graphs and backup checks, sized for a 24 to 35 inch wall display.",
          "It is installed on a Linux machine with Docker and the Compose plugin. A new installation knows only the machine it runs on; every server, website, network device and backup job is added by a person, and nothing is sample data.",
        ],
        note: "Internal company software. This page describes its design and behaviour; hosts, addresses, credentials and data are not shown.",
      },
      {
        heading: "Architecture",
        body: [
          "The application is a Fastify API with a status engine and a React operator interface. It stores inventory, incidents and the audit log in PostgreSQL, asks Prometheus for figures in PromQL, and writes the targets Prometheus and the Blackbox Exporter read. Alertmanager sends alerts back to the application through an authenticated webhook.",
          "The containers sit on internal Docker networks with no published ports except the application's, which listens on the loopback address behind a Cloudflare Tunnel. Grafana is reached only through the application, which passes the signed-in user, so every API and dashboard request passes the same sign-in. Container figures come from the application's own read-only exporter through a socket proxy that allows only reads.",
        ],
      },
      {
        heading: "Status, incidents and the to-do list",
        body: [
          "A server's state is derived from evidence, and the evidence is shown: the query, the time of the sample and the target's state. A capability that is not configured is shown as not monitored instead of healthy. When a check fails, an incident opens by itself, is grouped with the failures it depends on, and stays open while the check fails; recovery marks it mitigated, and a person resolves it with a root cause.",
          "The to-do list per server is fed by an agent that reports pending updates, needed restarts, failed services, filling disks and expiring certificates, each with the command that helps. Restart reasons say who restarted a server, or whether it was a power cut, memory, disk or network, with the figures just before.",
        ],
      },
      {
        heading: "Acting from the browser",
        body: [
          "An operator can update one server or all of them, one after another; an update never restarts a server. A terminal in the browser opens tabs and splits on several servers at once. What each person may do is set per server: look only, helper, operator, admin, or exactly the rights ticked, and every action is written to the audit log.",
          "Sign-in is by password or Google. Notifications go by email or Telegram once configured, alongside sounds on the wall display, maintenance windows that show a server as under maintenance rather than down, and an API.",
        ],
      },
      {
        heading: "Testing and release",
        body: [
          "An acceptance and failure-simulation suite covers access control, onboarding, live telemetry, incidents, alerts and maintenance. On the final run 67 of 67 checks passed: a simulated HTTP 500 turned the target critical in 28 seconds, a stopped exporter was detected, and an incident could not be resolved while its check still failed. Everything the suite creates is marked as test data and removed at the end.",
          "Version 1.0.0 was released on 24 December 2026. The repository holds no passwords, keys, servers or addresses: the installer generates the passwords on the machine and shows the first sign-in once, and site values live in files git ignores. The operations center backs itself up every night and verifies a restore every week.",
        ],
      },
    ],
    status: [
      {
        label: "Operations center 1.0.0",
        state: "implemented",
        detail: "Released 24 December 2026 and watching three real servers with the agent installed.",
      },
      {
        label: "Acceptance and failure simulation",
        state: "implemented",
        detail: "67 of 67 checks passed on the final run.",
      },
      {
        label: "Business systems and websites",
        state: "not-connected",
        detail: "The company's business systems and websites are not in the inventory yet; their endpoints have not been supplied.",
      },
      {
        label: "Email and Telegram notifications",
        state: "available",
        detail: "Built and tested; off until the company's mail and Telegram settings are entered.",
      },
    ],
    facts: [
      { value: "67/67", label: "acceptance checks passed" },
      { value: "3", label: "real servers monitored" },
    ],
    limitations: [
      "Internal company software: no public address, screenshot or data.",
      "All probes start from the operations center's own host, and it cannot report its own outage; an external uptime check is recommended.",
      "A single instance, without high availability; backups stay on its host until an off-site copy is set up.",
      "Server updates cover Debian and Ubuntu; SNMP network devices, Windows exporters and logs are prepared but not yet in use.",
    ],
    confidentialNotice:
      "Built for the company's own infrastructure. The design, behaviour and test results are described; servers, addresses, credentials and data are omitted.",
    roadmap: [
      "Add the business systems and websites to the inventory.",
      "Turn on email and Telegram notifications and an off-site backup copy.",
      "Bring SNMP network devices and logs into use.",
    ],
    links: [
      { label: "Neks Cloud case study", href: "/work/neks-cloud" },
    ],
  },

  {
    slug: "bbtech-laptop-tool",
    seoTitle: "BBTech Laptop Tool: Identity, QC & Traceability",
    seoDescription: "A portable Windows platform for refurbished laptops: SMBIOS hardware identity, diagnostics, SSD and battery health, QC and traceability, feeding ITMS.",
    published: "2026-10-20",
    updated: "2026-12-24",
    name: "BBTech Laptop Tool",
    fullName: "BBTech Laptop Tool and Inspection Hub: Portable Hardware QC, SMBIOS Identity and Laptop Traceability",
    tagline: "A portable Windows platform, run from a USB drive, that identifies, tests and traces every refurbished laptop, with its own production server.",
    summary:
      "A portable Windows utility built with C# and WPF on .NET Framework 4.7.2 for refurbishment technicians. Replaces error-prone manual spec typing with direct Win32 WMI and SMBIOS extraction for motherboard serials, UUIDs, CPU, RAM, battery health, and drive SMART metrics. Maintains an encrypted on-device inspection journal in ProgramData, generates standardized QC passes, and bridges physical hardware to the ITMS inventory web application. Since v1.4.0 it is paired with a central server, now the Inspection Hub: an ASP.NET Core API with PostgreSQL that has run in production since 5 December 2026 and keeps each laptop's hardware history, scans, QC decisions and returns, and passes laptops on to ITMS. Since 2.15.0 it also runs Final Testing before delivery and marks laptops as shipped in ITMS. Release 2.18.2 (23 December 2026) runs 385 Hub tests and the Laptop Tool's Windows unit tests on every change.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS"],
    hrOverview: {
      valueProposition:
        "Zero-install .NET Framework desktop utility extracting immutable SMBIOS hardware serials, battery health, and encrypted QC audit logs.",
      role: "Sole Developer",
      roleScope:
        "Architecture, WMI/SMBIOS hardware abstraction, WPF MVVM UI, encrypted local journaling, and test engineering (the v1.6.0 release notes record 771 client tests and 23 server tests).",
      context: "Blue Bee Technologies refurbishment production line.",
      highlights: [
        "Eliminated manual spec-entry errors by extracting immutable hardware identity directly from BIOS/SMBIOS",
        "Architected encrypted on-device JSON audit journal to detect recurrent returns and prevent tampering",
        "The v1.6.0 release notes record 771 client tests and 23 server tests passing on 25 November 2026, validating hardware parsing, validation rules, and crypto storage",
        "Took the Inspection Hub to production on 5 December 2026 and released versions 2.3.0 to 2.18.2 in December: hardware history, remote scans, returns, QC approvers, ITMS submission, Final Testing before delivery and role-based access",
      ],
      technologies: ["C#", ".NET Framework 4.7.2", "WPF", "Win32 WMI / SMBIOS", "xUnit", "AES Encryption"],
    },
    role: "Sole Developer",
    period: "2026",
    affiliation: "Blue Bee Technologies Sdn. Bhd.",
    confidential: true,
    confidentialNotice:
      "Built for Blue Bee Technologies refurbishment operations. System architecture and test metrics are reported; proprietary operational endpoints and technician keys are omitted.",
    kind: "professional",
    tier: "connected",
    image: {
      src: "/images/laptop-qc-tool-mark.png",
      alt: "BBTech Laptop Tool mark",
      variant: "mark",
    },
    home: {
      line: "A portable Windows application, run from a USB drive, that identifies, tests and traces every refurbished laptop.",
      points: [
        "Hardware identity from SMBIOS: serial number, system UUID and mainboard serial",
        "Hardware diagnostics, battery health and SSD health in one inspection",
        "QC gate, sealed inspection records and team performance reporting",
        "Final Testing before delivery and Mark as Shipped, checked against ITMS",
        "Release 2.18.2 in December 2026, tested on every change"
      ]
    },
    facts: [
      { value: "771", label: "Client tests recorded in the v1.6.0 release notes" },
      { value: "0", label: "Installers required (portable USB executable)" },
      { value: "100%", label: "SMBIOS hardware identity extraction" },
    ],
    tech: ["C#", ".NET Framework 4.7.2", "WPF", "Win32 APIs", "WMI / SMBIOS", "ASP.NET Core 8", "PostgreSQL", "xUnit"],
    techGroups: [
      { label: "Application & UI", items: ["C#", ".NET Framework 4.7.2", "WPF", "MVVM Pattern"] },
      { label: "Hardware Abstraction", items: ["Win32_BaseBoard", "Win32_BIOS", "Win32_DiskDrive", "Win32_Battery", "SMBIOS UUID"] },
      { label: "Security & Storage", items: ["Protected on-device JSON journal", "DPAPI / AES encryption", "System.Text.Json"] },
      { label: "Inspection Hub", items: ["ASP.NET Core 8 API", "PostgreSQL", "Docker Compose", "Hardware history API for ITMS"] },
      { label: "Testing & Quality", items: ["xUnit", "771 client and 23 server tests recorded in the v1.6.0 release notes"] },
    ],
    highlights: [
      "Binds refurbishment records to immutable motherboard and BIOS serial numbers rather than transient OS names",
      "Automates full hardware inventory: CPU cores, RAM modules, battery design vs full capacity wear, and NVMe health",
      "Maintains append-only encrypted audit journal in ProgramData to identify machines returning for warranty or repair",
      "Automated tests cover hardware parsing fallbacks, edge cases, and cryptographic integrity; the v1.6.0 release notes record 771 client tests and 23 server tests passing on 25 November 2026",
    ],
    workflow: [
      "Plug USB on incoming refurbished laptop and launch single self-contained executable",
      "Utility queries Win32 WMI and SMBIOS to retrieve BIOS serial, motherboard UUID, CPU, memory, and drive health",
      "Technician exercises interactive QC checklist: display test, keyboard matrix, webcam, audio, ports, and battery test",
      "Generates verified QC report, signs encrypted local log, and formats payload for ITMS inventory ingestion",
    ],
    sections: [
      {
        heading: "The Refurbishment Challenge",
        body: [
          "Refurbishment technicians previously had to manually transcribe processor tiers, memory capacities, battery wear percentages, and serial numbers into inventory forms. Human error led to mismatched stock codes, mislabeled specifications, and an inability to detect when an identical physical laptop returned to the facility after a warranty claim.",
          "Furthermore, standard Windows settings screens frequently mask critical hardware limitations: dynamic turbo clocks disguise baseline frequencies, and software-level asset tags are wiped clean whenever a drive is reformatted.",
          "BBTech Laptop Tool was engineered as a zero-install, single-file Windows executable (WPF on .NET Framework 4.7.2, preinstalled on Windows 10 and 11) run directly from a technician's USB drive to automate hardware profiling and enforce an immutable quality-control audit trail.",
        ],
      },
      {
        heading: "Hardware Identity Engineering",
        body: [
          "Rather than trusting user-editable Windows machine names or generated asset tags, the tool queries low-level Win32 WMI providers and raw SMBIOS tables to retrieve the manufacturer's immutable hardware identity: BIOS serial number (Win32_BIOS.SerialNumber), baseboard serial number (Win32_BaseBoard.SerialNumber), and system UUID (Win32_ComputerSystemProduct.UUID).",
          "If a motherboard manufacturer populated generic placeholder strings (such as 'Default string', 'None', or 'To be filled by O.E.M.'), the engine activates heuristic fallback trees incorporating network adapter permanent MAC addresses (Win32_NetworkAdapter.MACAddress) and storage controller device IDs to guarantee deterministic machine identification across refurb cycles.",
        ],
      },
      {
        heading: "Interactive QC Testing Workflow",
        body: [
          "Beyond passive hardware inspection, the tool guides technicians through an interactive quality-control sequence before approving a unit for packaging:",
          "1. Display Matrix: Cycles full-screen RGB and white/black solid fills to expose stuck pixels, backlight bleeding, and IPS pressure marks.",
          "2. Keyboard Matrix: Uses raw Win32 input hooks to track individual key depress and release cycles in an interactive visual layout, identifying dead keys and ghosting.",
          "3. Battery Health & Degradation: Queries Win32_Battery to compare DesignCapacity against FullChargeCapacity, calculating wear percentages and alerting if health falls below the refurbishment threshold (typically 80%).",
          "4. Audio & Ports: Executes loopback audio tone verification and active USB port enumeration.",
        ],
      },
      {
        heading: "Encrypted On-Device Journal",
        body: [
          "To provide tamper-evident records independent of live network availability, each machine writes an append-only cryptographic JSON journal stored in C:\\ProgramData\\BBTech\\LaptopTool\\. Payloads are protected using Windows DPAPI (ProtectedData.Protect scoped to DataProtectionScope.LocalMachine).",
          "When a machine is re-scanned months later, the tool immediately detects previous refurbishment cycles, battery degradation rates, and historical technician sign-offs, preventing fraudulent warranty claims or repeated unresolved defects.",
        ],
      },
      {
        heading: "Lifecycle, Central Server and Traceability",
        body: [
          "Versions 1.3.0 to 1.6.0, dated 25 November 2026 in the changelog and published as release v1.6.0 on 27 November 2026, turn the inspection tool into a laptop lifecycle record. Each laptop moves from received through hardware, software and QC to ready for delivery, with rework loops: a failed test is repaired and retested, and QC can return a laptop to hardware or software. QC is the gate: a pass is possible only when every required hardware, software and checklist item has passed, and a hardware change detected after a QC pass cancels that pass until QC verifies again.",
          "Since v1.4.0 the tool is paired with a central server: an ASP.NET Core 8 API with PostgreSQL, run with Docker Compose, which re-checks every uploaded record against its own data. The ITMS payload now carries a traceability record with a SHA-256 hash that the tool checks against the receipt ITMS returns; a mismatch counts as not delivered.",
        ],
      },
      {
        heading: "The Inspection Hub in production",
        body: [
          "In December 2026 the server became the bbtech Inspection Hub and went to production on 5 December. Version 2.2.0 redesigned the platform around sealed records on the USB drive, a second sync API, enrollment codes and a relay to ITMS. Versions 2.3.0 to 2.10.0, released between 13 and 19 December, added hardware history with change detection, remote scan requests and customer returns, QC approvers and a final QC step, per-USB permission to send laptops straight to ITMS, a guided Connections page, two-step sign-in and a code-signing pipeline.",
          "ITMS reads the Hub's hardware history through its own API and never lets Hub data create or change a device; that side is described on the ITMS case study. Release 2.10.0 runs 312 Hub tests and 1,300 Laptop Tool tests on every change.",
        ],
        note: "The Windows tool is not code-signed yet, so every release since 2.10.0 ships as an unsigned preview and the stable update channel still offers 2.2.0. Acceptance on real laptops and USB drives, and a real ITMS submission, are still to be done.",
      },
      {
        heading: "Final Testing before delivery",
        body: [
          "Releases 2.11.0 to 2.18.2, between 20 and 23 December 2026, added a second workflow for the end of a laptop's journey. Final Testing is opened from Home, TEST or DETECT and always shows its steps: Final Testing, Approval, Ready for Shipment, Shipped. The laptop is found in ITMS by its ITMS ID, Stock ID or hardware serial, never by model name, and the person at the bench confirms that the record is the laptop in front of them; a different hardware serial stops the work.",
          "The checklist comes from ITMS, with Pass, Fail, Not tested and N/A, and the tool's usual test screens can run inside it to fill in an item. The tester is chosen by name from the Hub's employee list; outside the E-Commerce team a person types their full name to confirm. Approval waits for a different person in ITMS, and Mark as Shipped sends one shipment event per laptop round, so a retry never ships twice. Everything is saved on the USB drive before it is sent. The Final Testing client was checked against the ITMS test website in 45 checks, all passing.",
          "The same releases brought back the coloured QC design, a simple touchpad test with an optional advanced one, a sales channel chosen by QC and sent to ITMS, and full memory and drive details in what ITMS receives.",
        ],
        note: "Final Testing needs an ITMS with its matching update; with an older ITMS the tool says so and sends nothing. It has not yet been run on a physical laptop against the live ITMS.",
      },
      {
        heading: "Testing and Verification",
        body: [
          "The v1.6.0 release notes record 771 client tests and 23 server tests against PostgreSQL, all passing on 25 November 2026; no CI run confirms that figure. The last figure from CI is 596 xUnit tests on 29 October 2026. The tests validate WMI fallback parsers, display aspect ratio calculations, keyboard matrix hit testing, battery wear calculations, and cryptographic payload serialization.",
          "Automated tests verify that every known OEM placeholder string properly triggers the UUID and MAC fallback hierarchy, keeping device fingerprinting deterministic even on stripped or customized firmware.",
        ],
      },
    ],
    status: [
      {
        label: "Hardware extraction engine (BIOS, Motherboard, RAM, Battery)",
        state: "implemented",
        detail: "Direct WMI query layer with fallback heuristics for OEM-specific tables.",
      },
      {
        label: "WPF GUI & Technician QC Workflow",
        state: "implemented",
        detail: "Interactive testing screens for display, keyboard, audio, and battery wear.",
      },
      {
        label: "Encrypted on-device audit journal",
        state: "implemented",
        detail: "Append-only encrypted local storage preserving full refurbishment history.",
      },
      {
        label: "Automated xUnit test suite",
        state: "implemented",
        detail: "596 tests passing in CI on 29 October 2026, validating hardware models, validators, and crypto storage. The v1.6.0 release notes record 771 client tests and 23 server tests passing on 25 November 2026, which no CI run confirms.",
      },
      {
        label: "Direct ITMS API transport connector",
        state: "implemented",
        detail: "Released in v1.1.0 (29 October 2026), posting to the ITMS requests API with key authentication; the ITMS side has been in production since 8 November 2026.",
      },
      {
        label: "UTF-8 JSON QR intake and SSD health (v1.2.0)",
        state: "implemented",
        detail: "Released 6 November 2026: one uncompressed UTF-8 JSON QR format sized for fast on-screen scanning, and SSD wear and health for NVMe, SATA and eMMC drives.",
      },
      {
        label: "Lifecycle, QC gate and traceability payload (v1.3.0 to v1.6.0)",
        state: "available",
        detail: "Published as release v1.6.0 on 27 November 2026. The release notes record it as implemented end to end and verified by automated tests and a live client to server to PostgreSQL run, with hands-on acceptance on real laptops still to be done.",
      },
      {
        label: "Inspection Hub (ASP.NET Core 8 API with PostgreSQL)",
        state: "implemented",
        detail: "In production since 5 December 2026; deployment records in the repository up to release 2.10.0 (19 December 2026).",
      },
      {
        label: "Laptop Tool 2.18.2 for Windows",
        state: "available",
        detail: "Released 23 December 2026 as an unsigned preview; the stable update channel offers 2.2.0 until the tool is code-signed. Downloads are inside the Hub, for signed-in people whose role allows it.",
      },
      {
        label: "Final Testing before delivery and Mark as Shipped",
        state: "available",
        detail: "Released in 2.15.0 and reworked in 2.16.0 (22 December 2026); checked against the ITMS test website, not yet on a physical laptop with the live ITMS.",
      },
    ],
    limitations: [
      "Designed specifically for Windows 10/11 x64 systems; does not run on Linux or macOS.",
      "Certain white-label generic motherboards report placeholder serials ('To be filled by O.E.M.'), triggering MAC/UUID fallback.",
      "Direct ITMS cloud sync requires floor network connectivity or falls back to local encrypted journal.",
      "The test figures come from the release notes and README; acceptance on real laptops and USB drives, and a real ITMS submission, are still to be done.",
    ],
    roadmap: [
      "Automated barcode label print generation via RPOMS Print Engine relay",
      "Direct ITMS OAuth2 automated upload connector",
      "Integrated battery discharge load curve benchmark",
    ],
    links: [
      {
        label: "Inspection Hub case study",
        href: "/work/inspection-hub",
      },
      {
        label: "ITMS Case Study",
        href: "/work/itms",
      },
      { label: "Driver Inspection Tool case study", href: "/work/bbtech-laptop-inspection-tool" },
    ],
  },

  {
    slug: "router-diagnostic",
    published: "2026-10-20",
    updated: "2026-10-20",
    name: "WiFi Router Diagnostic Tool",
    fullName: "WiFi Router Diagnostic Tool: Multi-Vendor Telco Recovery & LAN Serial Extraction",
    tagline: "Automated diagnostic utility recovering bricked routers and extracting LAN serials across Kaon, Huawei, and TP-Link.",
    summary:
      "A bench diagnostic and recovery utility for high-throughput router refurbishment. Built by Bijoy Shariar with conceptual framework by Tanvir Islam Riyad, and heavily bench-tested and operationally contributed to by Rukon. Solves the bottleneck of identifying unlabelled, misconfigured, or IP-scrambled customer premise equipment (CPE) without physical disassembly. Probes LAN interfaces via ARP, SSDP multicast, and temporary APIPA (169.254.x.x) network bridging. Version 2.6.0 introduces automated multi-vendor LAN serial extraction across Kaon (UPnP/CSTECGI), Huawei (unauthenticated ASP endpoints), and TP-Link (WANIPConnection/SNMP MIBs), backed by 84 automated assertions.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS"],
    hrOverview: {
      valueProposition:
        "Automated network recovery and multi-vendor LAN serial extraction tool for router refurbishment lines.",
      role: "Operational Contributor & Bench Tester",
      roleScope:
        "Bench testing, multi-vendor device validation, diagnostic edge-case discovery, and test verification (84 assertions). Primary application development by Bijoy Shariar.",
      context: "Blue Bee Technologies router refurbishment and testing floor.",
      highlights: [
        "Validated zero-config recovery of routers with scrambled subnets using temporary APIPA subnet bridging",
        "Exercised automated serial extraction over LAN across Kaon AR2140, Huawei EchoLife, and TP-Link devices",
        "Reconciled test harness reporting 84 automated assertions on v2.6.0 release suite",
      ],
      technologies: ["PowerShell 5.1", "WPF", "PS2EXE", "NetTCPIP", "UPnP SSDP", "LocalArp.cs", "SNMP v2c"],
    },
    role: "Operational Contributor & Bench Tester",
    roleScope:
      "Bench validation, physical hardware testing, diagnostic test verification; core tool authored by Bijoy Shariar.",
    period: "2025 - 2026",
    affiliation: "Blue Bee Technologies Sdn. Bhd.",
    confidential: true,
    confidentialNotice:
      "Operational utility utilized on the refurbishment floor. Internal router firmware exploit vectors and proprietary telco credentials are not published.",
    kind: "professional",
    tier: "secondary",
    hidden: true,
    facts: [
      { value: "84", label: "Automated test assertions (v2.6.0)" },
      { value: "3", label: "Major telco router vendors supported" },
      { value: "v2.6.0", label: "Production portable release" },
    ],
    tech: ["PowerShell 5.1", "WPF", "PS2EXE", "NetTCPIP", "UPnP SSDP", "LocalArp.cs"],
    techGroups: [
      { label: "Diagnostic Engine", items: ["PowerShell 5.1", "LocalArp.cs (Win32 P/Invoke)", "NetTCPIP cmdlets", "APIPA multi-homing"] },
      { label: "Vendor Protocols", items: ["Kaon CSTECGI HTTP RPC", "Huawei EchoLife HTTP status pages", "TP-Link UPnP WANIPConnection", "SNMP v2c MIB queries"] },
      { label: "UI & Packaging", items: ["WPF XAML", "PS2EXE Compiler", "Single-binary executable"] },
    ],
    highlights: [
      "Recovers communications with routers set to arbitrary static subnets without requiring manual technician network adapter reconfiguration",
      "Automates LAN serial number extraction without logging into authenticated administrative accounts",
      "Performs real-time Ethernet PHY link-state monitoring to guide technicians through physical cable seating",
      "Reconciled and verified 84 automated test assertions across network discovery, XML parsing, and vendor heuristics",
    ],
    workflow: [
      "Technician connects refurbished router to workstation Ethernet port via unmanaged test switch",
      "Utility detects Ethernet link-state change and begins passive ARP listening and UPnP SSDP multicast discovery",
      "If device is in non-standard subnet, utility temporarily bridges an APIPA IP address to establish IP connectivity",
      "Queries vendor-specific endpoints (Kaon XML, Huawei status, TP-Link MIB) to extract hardware serial and MAC",
      "Displays router specifications and serial number ready for RPOMS barcode label generation",
    ],
    sections: [
      {
        heading: "Refurbishment Intake & Authorship Context",
        body: [
          "Refurbishment intake frequently receives routers in undefined network states: non-standard subnets (such as 10.x.x.x, 172.16.x.x, or disabled DHCP servers), corrupted customer firmware configurations, or customer-modified static gateway bindings.",
          "The core diagnostic utility was authored by Bijoy Shariar with conceptual framework by Tanvir Islam Riyad. Rukon's role focused on intensive floor bench testing, discovering edge cases across worn physical hardware, contributing diagnostic recovery heuristics, and validating automated test assertions.",
        ],
      },
      {
        heading: "Network Recovery Under Fault Conditions",
        body: [
          "To recover communication without requiring technicians to manually edit Windows adapter IPv4 properties dozens of times per shift, the utility automates discovery through low-level ARP scanning (LocalArp.cs using Win32 SendARP P/Invoke) and UPnP SSDP multicast listener threads.",
          "If the discovered router gateway sits in a different subnet than the bench workstation, the utility dynamically multi-homes the network adapter with a secondary temporary APIPA (169.254.x.x) or matching class IP address, establishing HTTP and SNMP connectivity within seconds.",
        ],
      },
      {
        heading: "Multi-Vendor LAN Serial Extraction",
        body: [
          "Prior to version 2.6.0, technicians had to physically scrape barcodes or peel cases on worn units to identify serial numbers. The v2.6.0 diagnostic engine queries network-accessible management interfaces over LAN:",
          "1. Kaon AR2140: Probes UPnP Device Description XML on port 1900 and queries unauthenticated CSTECGI HTTP RPC endpoints to extract hardware serial and MAC address.",
          "2. Huawei EchoLife ONT: Queries unauthenticated internal status pages (ont_info.asp) to scrape GPON serials and optical power levels.",
          "3. TP-Link: Queries UPnP WANIPConnection services and standard SNMP v2c MIB trees (1.3.6.1.2.1.1.1.0) using pre-configured public communities.",
        ],
      },
      {
        heading: "Operational Validation and Test Reconciliation",
        body: [
          "In operational bench testing, the utility was validated across hundreds of incoming telco units on the refurbishment line. The automated test suite executes 84 verified assertions testing adapter state transitions, XML response schemas, and vendor regex extraction routines.",
          "This 84-assertion figure supersedes an earlier unversioned development script that reported 109 assertions, reflecting the clean, standardized test harness of the v2.6.0 production release.",
        ],
      },
    ],
    status: [
      {
        label: "Ethernet link-state detection & ARP discovery",
        state: "implemented",
        detail: "Fast Win32 P/Invoke LocalArp implementation detecting active gateway MACs.",
      },
      {
        label: "APIPA network recovery bridge",
        state: "implemented",
        detail: "Temporarily multi-homes network adapter to establish communication with misconfigured subnets.",
      },
      {
        label: "Kaon AR2140 LAN serial extraction",
        state: "implemented",
        detail: "UPnP Device Description XML and CSTECGI HTTP RPC parsing.",
      },
      {
        label: "Huawei EchoLife LAN serial extraction",
        state: "implemented",
        detail: "Scrapes unauthenticated ont_info.asp status payload.",
      },
      {
        label: "TP-Link WANIPConnection & SNMP extraction",
        state: "implemented",
        detail: "UPnP WANIPConnection and SNMP v2c MIB queries.",
      },
      {
        label: "Automated test harness",
        state: "implemented",
        detail: "84 assertions verified in v2.6.0 test run.",
      },
    ],
    limitations: [
      "Primary codebase and architecture authored by Bijoy Shariar; concept by Tanvir Islam Riyad; Rukon's role is operational testing and diagnostic contributions.",
      "Requires local Windows administrative privileges to manipulate network adapter IP addresses and ARP caches.",
      "Serial extraction depends on vendor UPnP or HTTP endpoints remaining open in stock or telco firmware.",
    ],
    roadmap: [
      "Direct REST integration with RPOMS barcode generation API",
      "Batch scanning mode for multiple concurrent router ports",
    ],
    links: [
      {
        label: "RPOMS Case Study",
        href: "/work/rpoms",
      },
    ],
  },

  {
    slug: "erth-router-distribution",
    seoTitle: "Router Retest & Distribution Operations System",
    published: "2026-10-20",
    updated: "2026-11-27",
    name: "ERTH Router Retest & Distribution",
    fullName: "ERTH Router Retest & Cleaning Operations Management System",
    tagline: "Floor operations platform for router distribution, cleaner productivity points, and daily target tracking.",
    summary:
      "An independent floor operations web application built for the ERTH router retest and cleaning facility. Solves the challenge of managing multi-tier router cleaning operations across floor staff with weighted productivity targets (L1 = 2 pts, L2 = 4 pts, L3 = 6 pts, L4 = 10 pts, with a 350-point daily goal). Provides supervisor bulk distribution without serial scanning, a dedicated Return & Sort station with hardware barcode scanner and camera support, and live daily achievement analytics. Architected as an independent Next.js 15 application with its own dedicated PostgreSQL database and Google OIDC PKCE authentication, keeping operational data cleanly decoupled from RPOMS.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS"],
    hrOverview: {
      valueProposition:
        "Production floor management web app tracking router cleaning quotas, tiered productivity points, and daily achievement reporting.",
      role: "Sole Developer",
      roleScope:
        "Complete full-stack implementation: Next.js 15 App Router, PostgreSQL schema design, Google OIDC PKCE authentication, and floor workstation UI.",
      context: "ERTH router refurbishment operations.",
      highlights: [
        "Digitized manual router distribution with weighted point calculations across 4 cleaning difficulty levels",
        "Implemented high-speed Return & Sort workstation supporting both physical USB 2D scanners and webcams",
        "Designed fully independent architecture with dedicated PostgreSQL instance and zero coupling to RPOMS",
      ],
      technologies: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Google OIDC PKCE", "Tailwind CSS"],
    },
    role: "Sole Developer",
    period: "2025 - 2026",
    affiliation: "ERTH / Blue Bee Technologies",
    confidential: true,
    confidentialNotice:
      "Built for ERTH operations. Operational metrics and architectural patterns are documented; internal staff names and customer identification are protected.",
    kind: "professional",
    tier: "secondary",
    image: {
      src: "/images/router-retest-distribution-mark.svg",
      alt: "ERTH Router Retest & Distribution mark",
      variant: "mark",
    },
    facts: [
      { value: "4", label: "Weighted cleaning tiers (L1–L4)" },
      { value: "350", label: "Daily points benchmark per cleaner" },
      { value: "100%", label: "Decoupled from RPOMS database" },
    ],
    ecosystem: {
      label: "RPOMS ecosystem",
      systems: [
        {
          name: "RPOMS",
          relation: "Flagship system, same programme",
          summary:
            "The router refurbishment operations platform: acceptance, packing, delivery and daily reporting. This app runs beside it on its own database and never connects to it.",
          slug: "rpoms",
        },
      ],
    },
    tech: ["Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Google OIDC", "Tailwind CSS"],
    techGroups: [
      { label: "Frontend & UI", items: ["Next.js 15 App Router", "React 19", "Tailwind CSS", "Lucide React", "HTML5 Barcode Detection API"] },
      { label: "Backend & Database", items: ["Node.js", "PostgreSQL", "Prisma / pg client", "Transactional point ledgers"] },
      { label: "Auth & Security", items: ["Google OIDC with PKCE", "Session cookies", "Role-based access (Supervisor vs Cleaner)"] },
    ],
    highlights: [
      "Automates productivity point scoring based on router model difficulty (L1 easy clean to L4 heavy adhesive refurb)",
      "Allows supervisors to bulk-assign 50+ units in seconds without bottlenecking on individual serial scans",
      "High-speed Return & Sort station validates cleaned units, updates daily progress bars in real-time, and flags rejects",
      "Daily achievement board reports individual output against 350-point target, driving floor motivation",
    ],
    workflow: [
      "Supervisor logs in via Google OIDC and selects staff member to assign a batch of incoming routers",
      "System increments cleaner's open allocation count and records timestamped distribution event",
      "Cleaner completes physical cleaning, adhesive removal, and sanitization at their workstation",
      "Cleaner returns batch to Return & Sort station; supervisor or lead scans serials via USB barcode scanner or camera",
      "System matches router model to point level (L1=2 to L4=10), credits points to cleaner's daily tally, and updates production scoreboard",
    ],
    sections: [
      {
        heading: "The Operational Challenge",
        body: [
          "In the router retest and cleaning facility, routers arrive in vastly different physical conditions: some require only dust removal and wiping (Level 1: 2 points), while others arrive coated in stubborn adhesive, damaged stickers, or grime requiring solvent baths and scraping (Level 4: 10 points).",
          "Without a tiered points system, staff were incentivized to cherry-pick easy routers and avoid difficult units. Tracking this on paper work logs led to disputes, lost tallies, and delayed end-of-shift reporting.",
        ],
      },
      {
        heading: "Architecture & Independence",
        body: [
          "Rather than overloading RPOMS with fine-grained cleaning sub-tasks, ERTH Router Distribution was architected as a fully independent Next.js 15 application. It operates with its own dedicated PostgreSQL database and Google OIDC PKCE authentication.",
          "This architectural isolation ensures that high-volume floor workstation polling and real-time scanning do not impact RPOMS core inventory locks or Supabase connection pools.",
        ],
      },
      {
        heading: "Workstation Ergonomics: Dual-Mode Scanning",
        body: [
          "The Return & Sort station was engineered for maximum technician throughput. It supports both standard USB keyboard-wedge 2D barcode scanners and browser-based webcam optical scanning via the HTML5 Barcode Detection API.",
          "As units are scanned, audio cues confirm successful registration and update the cleaner's live points progress bar against their 350-point target without requiring mouse or keyboard interaction.",
        ],
      },
    ],
    status: [
      {
        label: "Supervisor distribution module",
        state: "implemented",
        detail: "Fast bulk assignment without serial bottlenecking.",
      },
      {
        label: "Return & Sort inspection station",
        state: "implemented",
        detail: "Dual hardware scanner and camera barcode detection with instant point attribution.",
      },
      {
        label: "Weighted productivity point engine (L1–L4)",
        state: "implemented",
        detail: "Transactional point ledger tracking daily benchmarks against 350-point quota.",
      },
      {
        label: "Google OIDC PKCE authentication",
        state: "implemented",
        detail: "Role-based authentication isolating supervisor actions from cleaner views.",
      },
      {
        label: "Production deployment handoff",
        state: "implemented",
        detail: "Production container configuration and dedicated PostgreSQL migration prepared.",
      },
    ],
    limitations: [
      "Requires stable network connection to the local floor PostgreSQL server.",
      "Camera-based barcode scanning requires adequate workstation lighting; USB hardware scanners are recommended for high volume.",
      "6 modified files currently uncommitted in local working tree.",
    ],
    roadmap: [
      "Automated daily summary report export to Excel/PDF",
      "Integration with floor overhead display monitor for live productivity rankings",
    ],
    links: [
      {
        label: "RPOMS Case Study",
        href: "/work/rpoms",
      },
    ],
  },

  {
    slug: "startup-research-hub",
    seoTitle: "Startup Research Hub Malaysia: YC Models & AI Watchlist",
    published: "2026-10-20",
    updated: "2026-10-20",
    name: "Startup Research Hub",
    fullName: "Startup Research Hub Malaysia: YC Model Taxonomy & AI Financial Watchlist",
    tagline: "Zero-dependency single-file market intelligence platform featuring 100 YC business models and 50 AI companies.",
    summary:
      "A standalone, zero-dependency interactive market intelligence platform built into a self-contained 238 KB single-file application. Synthesizes research on 100 Malaysian market opportunities mapped against Y Combinator startup business models, alongside a 50-company AI financial watchlist tracking burn rates, funding stages, and unit economics. Requires zero server-side infrastructure, databases, or bundlers, offering instant multi-attribute filtering, sector cross-tabulation, and dynamic CSV export entirely in-browser.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "Zero-dependency single-file market intelligence platform analyzing 100 YC business models and 50 AI financial metrics.",
      role: "Sole Developer & Researcher",
      roleScope:
        "Complete development and market analysis: architecture, embedded relational JSON engine, responsive UI, and financial research.",
      context: "Independent venture research and market analysis.",
      highlights: [
        "Engineered zero-dependency 238 KB single-file architecture running 100% client-side with zero hosting cost",
        "Structured taxonomy of 100 Malaysian market archetypes mapped to Y Combinator venture playbooks",
        "Built responsive multi-attribute filtering engine with instant search and dynamic client-side CSV export",
      ],
      technologies: ["HTML5", "CSS3", "Vanilla JavaScript", "Embedded JSON", "Client-Side CSV Engine"],
    },
    role: "Sole Developer & Researcher",
    period: "2024 - 2026",
    affiliation: "Independent Project",
    confidential: false,
    kind: "personal-project",
    tier: "secondary",
    facts: [
      { value: "100", label: "YC business model blueprints" },
      { value: "50", label: "AI company financial profiles" },
      { value: "238 KB", label: "Self-contained single file size" },
      { value: "0", label: "External dependencies or build tools" },
    ],
    tech: ["HTML5", "CSS3", "Vanilla JavaScript", "Embedded Data Store"],
    techGroups: [
      { label: "Platform Architecture", items: ["Single-file HTML5/CSS3/ES6", "Zero-build pipeline", "Embedded JSON database", "Zero external network calls"] },
      { label: "Interactive Features", items: ["In-memory multi-filter engine", "Real-time search indexing", "Client-side Blob CSV export", "Responsive grid layout"] },
      { label: "Research Domain", items: ["Y Combinator business models", "Southeast Asian tech taxonomy", "Unit economics analysis", "AI financial burn modeling"] },
    ],
    highlights: [
      "Completely portable 238 KB single-file application requiring zero npm installs, build steps, or server hosting",
      "Comprehensive dataset of 100 localized Malaysian startup opportunities mapped to proven YC archetypes",
      "Curated financial watchlist of 50 AI ventures detailing capitalization, monetization models, and margin structures",
      "Zero-latency search and multi-tag filtering executing synchronously on client memory",
    ],
    workflow: [
      "Open single HTML file in any modern web browser — runs instantly offline or online",
      "Browse or search across 100 YC model profiles categorized by B2B, Fintech, Logistics, EdTech, and Health",
      "Filter by market readiness, regulatory moat, initial capital requirement, or TAM",
      "Switch to AI Financial Watchlist to evaluate gross margin, inference compute cost, and ARR multiples",
      "Export filtered selections directly to structured CSV for spreadsheet modeling",
    ],
    sections: [
      {
        heading: "Zero-Dependency Single-File Engineering",
        body: [
          "Modern web development often introduces heavy build toolchains, megabytes of node_modules, and complex hosting dependencies for what is fundamentally an information-dense interactive tool.",
          "Startup Research Hub was designed as an exercise in architectural austerity: an entirely self-contained 238 KB single-file application uniting semantic HTML5, clean scoped CSS3, reactive vanilla JavaScript, and an embedded relational JSON dataset. It has zero CDN links, zero tracking pixels, and opens instantly in any browser offline.",
        ],
      },
      {
        heading: "Taxonomy & Research Scope",
        body: [
          "The tool structures two deep research datasets:",
          "1. 100 Malaysian Startup Opportunities: Each entry pairs a proven Y Combinator archetype with local market dynamics, regulatory conditions, viable monetization models, and structural entry barriers.",
          "2. 50-Company AI Financial Watchlist: Analyzes leading applied AI ventures across funding stage, estimated ARR multiples, inference unit economics, gross margin profiles, and compute infrastructure moats.",
        ],
      },
      {
        heading: "Interactive Capabilities & In-Memory Pipeline",
        body: [
          "The client-side engine provides instantaneous multi-column filtering, fuzzy substring matching, and sector grouping without triggering network latency. Filtered views can be exported on the fly to CSV via client-side Blob generation and standard RFC 4180 escaping.",
        ],
      },
    ],
    status: [
      {
        label: "Zero-dependency single-file engine",
        state: "implemented",
        detail: "238 KB self-contained artifact running in any modern browser without external assets.",
      },
      {
        label: "100 YC business model taxonomy",
        state: "implemented",
        detail: "Fully researched database of localized market blueprints with monetization mechanics.",
      },
      {
        label: "50-company AI financial watchlist",
        state: "implemented",
        detail: "Profiles covering burn rates, capital efficiency, and gross margins.",
      },
      {
        label: "Client-side search and multi-filtering",
        state: "implemented",
        detail: "Instant zero-latency in-memory query engine.",
      },
      {
        label: "Dynamic CSV export engine",
        state: "implemented",
        detail: "Client-side Blob generation with proper character escaping.",
      },
    ],
    limitations: [
      "Maintained as a standalone HTML file rather than a hosted multi-user cloud service.",
      "Dataset updates require updating the embedded JSON array within the file.",
    ],
    roadmap: [
      "Publishing online as a static web showcase on rukon.dev",
      "Adding interactive TAM calculator for custom unit economic assumptions",
    ],
    links: [
      {
        label: "ResearchForge Case Study",
        href: "/work/researchforge",
      },
    ],
  },

  {
    slug: "bbtech-laptop-inspection-tool",
    seoTitle: "Automated Laptop Driver Inspection & Repair Tool",
    published: "2026-10-20",
    updated: "2026-11-27",
    name: "BBTech Laptop Inspection Tool",
    fullName: "BBTech Laptop Inspection Tool: driver inspection and official-source repair for refurbished laptops",
    tagline: "Press Start Inspection, see every driver that is missing, generic or outdated, and fix it from the official source only.",
    summary:
      "A Windows 10 and 11 desktop application for BBTech's laptop refurbishment line, written in Python with PySide6. One read-only PowerShell and WMI pass collects the laptop's identity and every device, classifies each into a hardware category, grades its driver as OK, missing, error, disabled, generic or outdated, and resolves the right package from the Lenovo, Dell and HP catalogues or Windows Update. Fix Driver Issues runs find, download, install and verify behind an HTTPS allow-list with hash and Authenticode checks, and reports Installed only when Windows confirms it. Reports export as PDF, TXT, CSV and JSON, history stays in local SQLite, and the tool ships as an installer and as a portable single EXE for the BBTech USB drive. Version 1.0.0 with 98 automated tests.",
    category: "Systems / ERP / WMS",
    categorySlug: "systems",
    categories: ["Systems / ERP / WMS"],
    hrOverview: {
      valueProposition:
        "Desktop inspection tool that finds and repairs driver problems on refurbished laptops from official sources only, with a report per machine.",
      role: "Sole Developer",
      roleScope:
        "Design and implementation: hardware collection and classification, driver resolution adapters, download and install safety, the verification workflow, the Qt interface, packaging and documentation.",
      context: "BBTech laptop refurbishment and testing operation.",
      highlights: [
        "Classified every device of a laptop into hardware categories from one read-only WMI pass, with a real captured ThinkPad scan as the test fixture",
        "Resolved drivers from official sources only, with firmware excluded from automatic installation and unsigned packages blocked",
        "Shipped a 1.0.0 installer and a portable single EXE, with 98 automated tests that never install a driver or change Windows",
      ],
      technologies: ["Python 3", "PySide6 (Qt)", "PowerShell / WMI", "Windows Update Agent", "pnputil", "SQLite", "PyInstaller"],
    },
    role: "Sole Developer",
    period: "2026",
    affiliation: "Blue Bee Technologies (BBTech)",
    confidential: true,
    confidentialNotice:
      "Internal BBTech tooling: the code is not public and no inspection data is shown. The figures on this page come from the repository's documentation and its test suite.",
    kind: "professional",
    tier: "secondary",
    tech: ["Python 3", "PySide6 (Qt Widgets)", "PowerShell / WMI", "Windows Update Agent", "pnputil", "Authenticode", "SQLite", "PyInstaller", "Inno Setup"],
    techGroups: [
      { label: "Application", items: ["Python 3", "PySide6 (Qt Widgets)", "QThreadPool workers", "Lucide SVG icons", "SQLite history"] },
      { label: "Windows integration", items: ["PowerShell / WMI and CIM", "Windows Update Agent COM API", "pnputil", "expand.exe", "Get-AuthenticodeSignature"] },
      { label: "Packaging", items: ["PyInstaller one-folder and portable EXE", "Inno Setup installer", "pytest"] },
    ],
    highlights: [
      "One PowerShell process collects computer, BIOS, OS, CPU, RAM, PnP devices, signed drivers, disks, adapters and audio endpoints in about 6 to 12 seconds, without administrator rights",
      "Devices are classified by PCI and USB class codes, NDIS medium, setup class and name patterns, with virtual devices kept apart",
      "Driver resolution ranks official sources: Lenovo, Dell and HP catalogue parsers, then Windows Update, then official links; firmware is excluded from automatic install",
      "Downloads pass an HTTPS allow-list that rejects spoofed domains, credentials in URLs and unofficial redirects, then hash, size and Authenticode checks",
      "No false success: Installed only when Windows or the installer confirms it, Verified only after a fresh re-query passes every check, and a driver result is never presented as a hardware test",
      "Read-only by design: no formatting, no file deletion, no BIOS flashing, no change to driver signature enforcement; inspection and reports work offline",
    ],
    workflow: [
      "Start inspection",
      "Results by hardware category",
      "Fix driver issues from official sources",
      "Verify and scan again",
      "Finish inspection and report",
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "BBTech refurbishes and tests laptops, and the step that used to depend on a technician's memory was drivers: which device is missing one, which is running on a generic Microsoft driver, where the right package is, and whether the fix actually took. The tool answers all of that from one screen. A technician presses Start Inspection and gets the laptop's identity, every hardware category with a status, each device's hardware ID, driver provider, version, date, INF, signature and Device Manager problem code, and the official source for anything that needs replacing.",
          "It is an inspection tool first. No drivers are bundled; packages are downloaded from the laptop manufacturer, the hardware manufacturer or Microsoft only when needed, and kept in a folder the technician chooses. Physical hardware testing is a separate BBTech process, and the tool never presents a driver result as one.",
        ],
        note: "Internal BBTech software: described here from its repository and documentation, with no screenshots or inspection data.",
      },
      {
        heading: "How an inspection works",
        body: [
          "One PowerShell process, read-only and without administrator rights, returns the computer, BIOS, operating system, CPU, RAM, every PnP entity with its hardware and compatible IDs and problem code, the signed drivers, video, monitors, physical disks, network adapters, audio endpoints and OEM services in about six to twelve seconds. A parser turns that into typed system and device records; a classifier assigns each device a category from its PCI or USB class code, NDIS medium, setup class or name pattern, and separates virtual devices; a status rule grades each driver as OK, missing, error, disabled, generic, warning or unknown.",
          "The engine folds those into one result per category and a final verdict: Ready, Issues Found, Manual Inspection Required or Driver Installation Required. A full inspection with internet access also asks the official sources whether a newer driver exists. Every slow step runs on a worker thread, so the interface never freezes. The classifier's tests run against a real captured ThinkPad scan kept as a fixture, alongside malformed-data cases.",
        ],
      },
      {
        heading: "Fixing drivers safely",
        body: [
          "Fix Driver Issues is a chain: find, download, install, verify, scan again. Resolution adapters parse the Lenovo, Dell and HP catalogues for the exact hardware ID and expected version, fall back to Windows Update, and otherwise offer the official link; firmware is never installed automatically. Downloads go through a URL allow-list that refuses HTTP, spoofed domains, credentials in the URL and redirects off the allow-list, and each file is checked by size, hash and Authenticode signature before anything runs.",
          "Installation refuses unsigned packages, commands outside the package and INF files without a catalogue, maps exit codes (0, 3010 restart pending, failures) honestly, and uses pnputil, the vendor's silent installer, MSI or Windows Update as the package dictates. Verification re-queries the device and reports verified, still broken, wrong version, device gone or restart pending. The rule throughout is no false success: Installed only when Windows confirms it, Verified only after the fresh check passes.",
        ],
      },
      {
        heading: "Testing and packaging",
        body: [
          "98 automated tests cover hardware ID parsing, detection on the captured scan, the inspection engine, catalogue parsers and ranking, the download allow-list and failure modes (hash mismatch, 404, interrupted, truncated, unofficial redirect), installation refusals and exit codes including zip-slip, the end-to-end fix workflow, the download location rules, and reports and history. Every test uses an isolated data folder and none installs a driver or changes Windows. A test mode with six scenarios shows an orange simulated-data banner on every screen and in every report.",
          "The build script produces a one-folder build, an Inno Setup installer with silent flags, and a portable single EXE that keeps its history, logs and settings next to itself on the BBTech USB drive. Reports export as PDF, TXT, CSV and JSON, and the runtime depends on PySide6 and requests only. The user guide, architecture, driver resolution, installation, testing and troubleshooting documents ship with the repository.",
        ],
      },
    ],
    status: [
      {
        label: "Inspection, classification and reports",
        state: "available",
        detail: "Built and covered by the automated suite; version 1.0.0 packaged as an installer and a portable EXE. Use on the line is not recorded in the repository.",
      },
      {
        label: "Official-source driver repair",
        state: "available",
        detail: "Find, download, install and verify implemented with the allow-list and signature checks; the real-laptop checklist in the testing guide is the next validation step.",
      },
    ],
    limitations: [
      "Physical hardware testing is out of scope; BBTech uses a separate process for it.",
      "Automatic installation covers signed packages from official sources only; anything else is offered as a link.",
      "The repository is internal, so there is no public link and no screenshots.",
    ],
    facts: [
      { value: "98", label: "automated tests, none installing a driver" },
      { value: "2", label: "runtime dependencies" },
      { value: "4", label: "report formats" },
    ],
    image: {
      src: "/images/driver-inspection-tool-mark.png",
      srcDark: "/images/driver-inspection-tool-mark-dark.png",
      alt: "Driver inspection tool mark",
      variant: "mark",
    },
    links: [
      {
        label: "BBTech Laptop Tool case study",
        href: "/work/bbtech-laptop-tool",
      },
    ],
  },

  {
    slug: "link-nest",
    seoTitle: "LinkNest: Multi-Tenant Link-in-Bio SaaS",
    published: "2026-10-20",
    updated: "2026-12-03",
    name: "LinkNest",
    fullName: "LinkNest: Multi-Tenant Digital Identity & Privacy-Preserving Contact Hub",
    tagline: "Multi-tenant digital profile SaaS with privacy-preserving contact requests and WhatsApp presets.",
    summary:
      "A multi-tenant digital profile and link management SaaS platform evolved from the single-user rukon-link architecture. Designed to give professionals and creators a unified digital presence without compromising privacy. Features a strict link hierarchy (1 Highlighted Super Link + 5 Standard Links), an administrative approval workflow for extra link quotas (+1 to +3), and a privacy-preserving contact exchange system where phone numbers and emails are never exposed publicly. Visitors submit structured contact requests, which creators can approve and convert into direct WhatsApp conversations using pre-configured international dialing codes (+60 Malaysia, +880 Bangladesh). Built with Next.js 16, React 19, TypeScript, and Supabase PostgreSQL with strict Row Level Security (RLS).",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "Multi-tenant link-in-bio SaaS with privacy-preserving contact requests and Supabase Row Level Security.",
      role: "Sole Developer",
      roleScope:
        "Complete full-stack architecture: Next.js 16 App Router, multi-tenant Supabase schema with RLS, WhatsApp bridge, and quota management.",
      context: "Independent SaaS platform.",
      highlights: [
        "Transformed single-user profile site into multi-tenant SaaS with complete data isolation via Supabase RLS",
        "Contact requests are reviewed before anything is disclosed, so phone numbers and emails never appear on the public page",
        "Built WhatsApp direct messaging bridge supporting preset regional routing (+60 and +880)",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase PostgreSQL with RLS"],
    },
    role: "Sole Developer",
    period: "2026",
    affiliation: "Independent SaaS",
    confidential: false,
    kind: "personal-project",
    tier: "secondary",
    facts: [
      { value: "1 + 5", label: "Structured link hierarchy (Super Link + Standard)" },
      { value: "0", label: "Phone numbers or emails printed on a public profile page" },
      { value: "RLS", label: "Multi-tenant Supabase Row Level Security" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase PostgreSQL", "Supabase Auth"],
    techGroups: [
      { label: "Frontend & UI", items: ["Next.js 16 App Router", "React 19", "Tailwind CSS", "react-icons", "@dnd-kit", "Zod"] },
      { label: "Data & Security", items: ["Supabase PostgreSQL", "Row Level Security (RLS)", "Multi-tenant tenant isolation"] },
      { label: "Integrations & Routing", items: ["WhatsApp Click-to-Chat API", "International country code presets (+60, +880)", "Structured link quota enforcement"] },
    ],
    highlights: [
      "Replaces insecure public contact cards with a secure contact broker where inquiries are vetted before disclosure",
      "Enforces clean visual discipline through a 1 Super Link + 5 Standard Links hierarchy, preventing profile clutter",
      "Tenant isolation enforced in the database through Supabase Row Level Security policies",
      "Integrates pre-filled WhatsApp click-to-chat deep links configured for Southeast Asian and South Asian regions",
    ],
    workflow: [
      "User creates profile and configures 1 Highlighted Super Link and up to 5 Standard Links",
      "Visitor views public profile; contact info is protected behind a structured contact request button",
      "Visitor enters name, organization, and message to request direct communication",
      "Creator receives notification in private dashboard and approves or declines the request",
      "On approval, creator can open an instant WhatsApp chat with pre-filled greeting without exposing their phone number on the web",
    ],
    sections: [
      {
        heading: "From Single-User Utility to Multi-Tenant SaaS",
        body: [
          "rukon-link successfully protected personal contact details from web scrapers, but was hard-coded for a single user with static environment configurations. Other professionals and entrepreneurs needed the same balance of open discoverability and strict contact privacy.",
          "LinkNest re-engineers that premise into a scalable multi-tenant platform. Every user gains an authenticated dashboard to manage their digital persona, review inbound contact requests, and monitor engagement analytics.",
        ],
      },
      {
        heading: "The 1 + 5 Link Hierarchy & Quota Control",
        body: [
          "Most link-in-bio services suffer from link sprawl: endless buttons that degrade visual hierarchy and overwhelm visitors. LinkNest enforces intentional presentation: 1 Highlighted Super Link (e.g., current flagship project, newsletter, or major release) followed by up to 5 Standard Links.",
          "Users requiring additional links submit an in-app quota expansion request (+1 to +3 links) reviewed by administrators, preventing visual bloat and maintaining high engagement quality.",
        ],
      },
      {
        heading: "Privacy-Preserving Contact Broker & WhatsApp Bridge",
        body: [
          "Directly displaying phone numbers and personal emails invites scraping bots, phishing, and spam. LinkNest acts as a confidential contact broker: visitors submit their credentials and message intent.",
          "Once approved by the profile owner, the platform generates a pre-formatted WhatsApp Click-to-Chat URI leveraging preset country codes (+60 for Malaysia, +880 for Bangladesh), facilitating direct professional conversations safely.",
          "On the main branch, accepting a contact request also creates a one-time contact reveal link, valid for 72 hours, which shows the visitor the channels they asked for, once. The changelog lists this under its unreleased changes.",
        ],
      },
      {
        heading: "Row Level Security Architecture",
        body: [
          "Multi-tenancy is enforced natively in Supabase PostgreSQL using Row Level Security (RLS). Every table is keyed by `user_id`, and policies strictly enforce that tenants can only read and mutate their own profile links, analytics events, and contact submissions.",
        ],
      },
    ],
    status: [
      {
        label: "Multi-tenant digital profile pages",
        state: "implemented",
        detail: "Responsive public profiles with custom handles and theme options.",
      },
      {
        label: "Strict 1 Super + 5 Standard link hierarchy",
        state: "implemented",
        detail: "Clean layout constraints preventing link sprawl.",
      },
      {
        label: "Privacy-preserving contact request system",
        state: "implemented",
        detail: "Visitors request contact; creator reviews and approves before disclosure.",
      },
      {
        label: "WhatsApp preset integration (+60, +880)",
        state: "implemented",
        detail: "Deep link generator with regional country code formatting.",
      },
      {
        label: "Supabase Row Level Security isolation",
        state: "implemented",
        detail: "PostgreSQL RLS policies ensuring users can only read/modify their own tenant data.",
      },
      {
        label: "QR code generator with downloadable vector SVG assets",
        state: "available",
        detail: "On the main branch and listed under the unreleased changes in the changelog: QR codes downloadable as vector SVG or a 2000px PNG badge.",
      },
    ],
    limitations: [
      "Currently running on Supabase staging project; custom domain routing pending final DNS cutover.",
      "Analytics charts are on the admin side: daily views and clicks, referrer, browser and device, with CSV or JSON export of platform metrics. The changelog lists them under its unreleased changes.",
    ],
    roadmap: [
      "Custom domain CNAME mapping for creator personal domains",
      "Stripe integration for automated extra link quota purchasing",
    ],
    links: [
      {
        label: "Rukon Link Case Study",
        href: "/work/rukon-link",
      },
    ],
  },
  {
    slug: "neks-cloud",
    seoTitle: "Neks Cloud: Self-Hosted Personal Cloud Drive",
    seoDescription: "A working self-hosted cloud drive: resumable uploads of up to 20 GB, hand-built authentication, hardened Docker deployment and restore-tested backups.",
    published: "2026-12-03",
    updated: "2026-12-03",
    name: "Neks Cloud",
    fullName: "Neks Cloud: Self-Hosted Personal Cloud Drive",
    tagline: "A self-hosted cloud drive with resumable uploads of up to 20 GB and in-browser video playback, running on my own server.",
    summary:
      "A personal cloud drive that runs on my own home server instead of someone else's: folders, resumable chunked uploads, trash, previews, search, per-user quotas and an admin area, with video playback that remuxes or transcodes on demand. It is a Next.js 16 application on PostgreSQL 17, with its own authentication and no third-party storage service, deployed with Docker Compose and reached from outside through a Cloudflare Tunnel. The project record of 1 December 2026 shows 127 of 127 tests passing against a real PostgreSQL. It was built with an AI coding agent and currently has one user: me.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "A working self-hosted cloud drive: resumable uploads of up to 20 GB, hand-built authentication, hardened Docker deployment, backups that were restored and checked.",
      role: "Sole Developer (AI-assisted)",
      roleScope:
        "Requirements, constraints, review and operation: Next.js 16 application, PostgreSQL schema, storage layer, authentication, Docker deployment, tunnel and backups. Built with an AI coding agent.",
      context: "Independent project, self-hosted on my own server.",
      highlights: [
        "Resumable chunked uploads that never buffer a file in memory, with a server-owned offset and a compare-and-set update so retries and concurrent requests cannot corrupt a file",
        "Authentication without an auth library: Argon2id passwords, server-side sessions, CSRF protection, and Google sign-in with PKCE and a linking rule that resists pre-hijacked accounts",
        "Hardened deployment: non-root, read-only containers with all capabilities dropped, and a database on an internal network with no published port",
        "On-demand video: direct play, remux or transcode chosen per browser, seekable from the first second",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL 17", "Drizzle ORM", "Docker Compose", "FFmpeg"],
    },
    role: "Sole Developer (AI-assisted)",
    period: "2026",
    affiliation: "Independent project",
    confidential: false,
    kind: "personal-project",
    tier: "secondary",
    facts: [
      { value: "20 GB", label: "Default file size limit, uploaded in resumable 8 MB chunks" },
      { value: "127", label: "Tests passing against a real PostgreSQL (project record, 1 December 2026)" },
      { value: "0", label: "Database ports published outside the internal Docker network" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL 17", "Drizzle ORM", "Docker", "FFmpeg"],
    techGroups: [
      { label: "Application", items: ["Next.js 16 App Router (standalone output)", "React 19", "TypeScript (strict)", "Tailwind CSS 4", "Radix UI", "TanStack Query", "Zod"] },
      { label: "Data & storage", items: ["PostgreSQL 17", "Drizzle ORM with SQL migrations", "Trigram search index", "Local-disk storage behind a provider interface"] },
      { label: "Authentication", items: ["Argon2id password hashing", "Server-side sessions", "CSRF protection and rate limiting", "Google OpenID Connect with PKCE", "SMTP verification and password reset"] },
      { label: "Media", items: ["FFprobe and FFmpeg", "HLS with hls.js", "VAAPI and Quick Sync hardware encoding, verified by a test encode"] },
      { label: "Deployment & operations", items: ["Docker Compose", "Cloudflare Tunnel", "Backup and restore scripts", "Vitest against a real PostgreSQL"] },
    ],
    highlights: [
      "Files of up to 20 GB upload in 8 MB chunks through a tunnel that refuses request bodies over 100 MB, and resume from where they stopped",
      "Quota checks and duplicate-name resolution are serialised per user with a row lock, so two simultaneous uploads cannot both squeeze under one quota",
      "Files are stored under opaque keys and written to a staging area, flushed, then renamed into place, so rename and move never touch the disk and a reader never sees half a file",
      "A backup, deliberate loss and restore drill is recorded as returning the file byte-identical",
    ],
    workflow: [
      "The first account created on an empty server becomes the administrator; registration is then open or by approval, as the administrator sets it",
      "A user uploads files by drag and drop; each file is sent in chunks and can be cancelled, retried or resumed",
      "On completion the server checksums the file, detects its type from its content and adds it to the folder",
      "Files are previewed in the browser: images, PDF, audio, text, Markdown, CSV, JSON and video",
      "Deleted items go to trash and can be restored or removed for good",
      "An administrator manages accounts, quotas, storage and an audit log of administrator actions",
    ],
    sections: [
      {
        heading: "Why build a cloud drive",
        body: [
          "I wanted my own files on my own hardware, reachable from anywhere, without a subscription and without a storage limit set by someone else. I also wanted a project where the unglamorous parts of running software were mine to get right: authentication, storage, deployment, backup and restore.",
          "Neks Cloud is the result. It runs on a single home server today. Storage sits behind a small provider interface so that it could move to a dedicated storage machine or an S3-compatible service later; only the local-disk provider exists.",
        ],
      },
      {
        heading: "Uploads that survive a bad connection",
        body: [
          "The server is reached through a Cloudflare Tunnel, which refuses any request body over 100 MB, so large files have to arrive in pieces. Uploads are split into 8 MB chunks and streamed straight to disk. The server keeps one number per upload, the bytes it has safely received, and accepts a chunk only at exactly that offset. A lost response, a retry or a duplicate request therefore cannot write the same bytes twice.",
          "When the last chunk arrives the server computes a SHA-256 checksum, detects the file type from the first bytes rather than trusting the file name, and creates the file record in the same transaction that removes the upload session. If that transaction fails, the stored object is deleted so nothing is orphaned. The full design is written up in [resumable uploads with an offset check](/blog/resumable-chunked-uploads-offset-check-compare-and-set).",
        ],
      },
      {
        heading: "Authentication without a library",
        body: [
          "Passwords are hashed with Argon2id and sessions are stored on the server, so signing out or disabling an account takes effect immediately. Session cookies are HttpOnly, Secure and SameSite, and state-changing requests carry a CSRF check. An administrator's role is read from the database on every request.",
          "Google sign-in uses the OpenID Connect code flow with PKCE, a signed state value and a nonce. An existing local account is linked to a Google identity automatically only when the local email is verified and Google is authoritative for that address (a Gmail address, or a Workspace domain that matches). Otherwise the user signs in with their password and connects Google in settings. That rule exists to stop someone registering an address they do not own and waiting for its real owner to sign in with Google.",
        ],
        note: "Google sign-in is switched on: the live sign-in page offers it as of 3 December 2026. Its automated tests run against a simulated provider, and I have no recorded end-to-end verification against Google to point to. Email verification and password reset are implemented but were not configured on the server at the last project record.",
        figures: [
          {
            src: "/images/neks-cloud/sign-in.png",
            alt: "The Neks Cloud sign-in page: the logo above a card with email and password fields, a forgot password link, a Sign in button and a Continue with Google button.",
            width: 1440,
            height: 900,
            caption: "The live sign-in page, captured on 3 December 2026. Screens behind the sign-in hold my own files and are not shown.",
          },
        ],
      },
      {
        heading: "Playing video the browser cannot decode",
        body: [
          "Video opens in a separate player library that Neks Cloud consumes as built packages. For each file the server chooses between serving it as it is, changing only the container, or re-encoding it to H.264, depending on what the browser reports it can play.",
          "A transcode is seekable from the start: the server publishes a complete playlist of six-second segments immediately and encodes each segment when it is first requested, restarting the encoder at the viewer's position after a seek. Hardware encoding is used only if a one-second test encode succeeds on the machine at start-up. That design is described in [seekable on-demand transcoding](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid).",
        ],
      },
      {
        heading: "Deployment and recovery",
        body: [
          "The stack is two containers. The application runs as a non-root user on a read-only filesystem with every Linux capability dropped. PostgreSQL sits on an internal Docker network with no port published to the host. Database migrations run on start under an advisory lock, and a health endpoint reports the state of both the database and the storage.",
          "Scripts back up the database, the files and the configuration, and restore them. The project record describes a drill in which a file was backed up, permanently deleted and restored, and came back byte-identical with the storage consistency check reporting nothing missing.",
        ],
      },
      {
        heading: "How it was built",
        body: [
          "Neks Cloud was built over a few days at the end of November 2026 with an AI coding agent writing most of the code. My part was the requirements and constraints, reviewing the result, and installing and running it on my own server. I say so here because the repository's history says the same, and because the engineering described on this page is in the code whoever typed it.",
        ],
      },
    ],
    status: [
      {
        label: "Drive: folders, uploads, previews, trash, search",
        state: "implemented",
        detail: "Running on my own server behind a Cloudflare Tunnel since 1 December 2026, with one account.",
      },
      {
        label: "Administration: roles, registration modes, quotas, audit log",
        state: "implemented",
        detail: "Part of the running application. Only one account exists, so multi-user behaviour is proven by tests, not by use.",
      },
      {
        label: "Video playback with remux and on-demand transcode",
        state: "implemented",
        detail: "Built into the deployed image. The player is version 0.1.0 and Neks Cloud is its only user.",
      },
      {
        label: "Google sign-in",
        state: "available",
        detail: "Offered on the live sign-in page as of 3 December 2026. Automated tests use a simulated provider; no recorded end-to-end verification against Google.",
      },
      {
        label: "Email verification and password reset",
        state: "available",
        detail: "Implemented and checked against a real SMTP server during development. Not configured on the live server at the project record of 1 December 2026.",
      },
      {
        label: "S3-compatible or remote storage provider",
        state: "not-connected",
        detail: "The provider interface exists; only local disk is implemented.",
      },
    ],
    limitations: [
      "One user. Nothing here has been exercised by a second real person.",
      "No sharing or public links, no two-factor authentication, no folder upload and no folder download as a ZIP.",
      "Rate limiting and the upload guard are in memory, so only a single application instance is supported.",
      "No CI. Lint, typecheck and tests are run by hand; the 127 of 127 figure is from the project's own record of 1 December 2026 and the suite has grown since.",
      "Trash has no automatic retention, and sessions last a fixed 30 days.",
      "The repository is private.",
    ],
    roadmap: [
      "Record an end-to-end verification of Google sign-in and email on the live server",
      "Sharing links",
      "A storage provider for a dedicated storage server",
    ],
    links: [
      { label: "Article: resumable uploads", href: "/blog/resumable-chunked-uploads-offset-check-compare-and-set" },
      { label: "Article: seekable video transcoding", href: "/blog/seekable-on-demand-video-transcoding-fixed-segment-grid" },
      { label: "Infrastructure Operations Center case study", href: "/work/infrastructure-operations-center" },
    ],
  },
  {
    slug: "commerce-operations-hub",
    seoTitle: "Commerce Operations Hub: Retail Back-Office Prototype",
    published: "2026-12-03",
    updated: "2026-12-03",
    name: "Commerce Operations Hub",
    fullName: "Commerce Operations Hub: Front-End Prototype for a Multi-Channel Retail Back Office",
    tagline: "A clickable front-end prototype of a retail operations back office, on synthetic data, with the stock rules written as pure functions.",
    summary:
      "A design-stage prototype for my employer: the admin side of a commerce platform that would bring orders, products, inventory, customers, sales channels and sync health into one place. It is a Next.js 16 application that runs entirely in the browser on seeded synthetic data. There is no backend, database, sign-in or marketplace connection, and the public demonstration is view only. What is real is the domain model and the business rules: one availability formula, committed stock derived from open orders, and bundles that own no stock of their own.",
    category: "Web Apps / Software",
    categorySlug: "web-apps",
    categories: ["Web Apps / Software"],
    hrOverview: {
      valueProposition:
        "A complete, clickable back-office prototype used to show a planned commerce platform before any backend is funded or built.",
      role: "Sole Developer (AI-assisted)",
      roleScope:
        "Domain model, business rules, nine-screen interface and a view-only demonstration build. Front end only, on synthetic data. Built with an AI coding agent.",
      context: "Design-stage prototype for an established Malaysian technology company.",
      highlights: [
        "One availability formula used by every screen, with committed stock derived from open orders instead of stored",
        "Deterministic synthetic data from a seeded generator and a pinned clock, so the demonstration is identical on any day",
        "View-only mode enforced in two layers in the application, so a public demonstration cannot appear to save changes",
        "Data source and sales-channel interfaces defined up front as the seam for a future backend",
      ],
      technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Recharts"],
    },
    role: "Sole Developer (AI-assisted)",
    period: "2026",
    affiliation: "Established Malaysian technology company",
    confidential: true,
    kind: "professional",
    tier: "secondary",
    confidentialNotice:
      "This is a prototype built for my employer. The company, its sales channels and its figures are not named here, and every record the prototype shows is synthetic.",
    facts: [
      { value: "9", label: "Screens, from orders and inventory to sync health" },
      { value: "0", label: "Backend services: it runs in the browser on synthetic data" },
      { value: "1", label: "Availability formula, shared by every screen" },
    ],
    previewFigure: {
      src: "/images/commerce-operations-hub/inventory.png",
      alt: "The inventory screen of the prototype: totals for available to sell, on hand, committed, low stock and out of stock, above a table of items with on hand, committed, unavailable, buffer and available columns and a status for each row.",
      width: 1440,
      height: 900,
      caption: "The inventory screen of the view-only demonstration, on synthetic data. The company name and logo have been removed from the capture; nothing else is altered.",
    },
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Recharts"],
    techGroups: [
      { label: "Application", items: ["Next.js 16 App Router", "React 19", "TypeScript (strict)", "Tailwind CSS 4", "Recharts", "Lucide icons"] },
      { label: "State & data", items: ["React context with a reducer", "Typed domain model", "Seeded pseudo-random data generator", "Session storage for settings and saved views"] },
      { label: "Seams for a backend", items: ["Data source interface", "Sales-channel adapter interface (simulated)"] },
    ],
    highlights: [
      "Available to sell is on hand, less committed, less unavailable, less a safety buffer, never below zero, and it is computed in exactly one function",
      "Committed stock is derived from open orders across all channels, so it cannot drift from the orders that cause it",
      "A bundle has no stock of its own: its availability is the smallest whole number of bundles its components allow",
      "Money is held in whole sen and day boundaries use Malaysian time, to keep rounding and date errors out of reports",
    ],
    workflow: [
      "A viewer opens the overview and sees orders, stock health and channel status for the seeded period",
      "Orders can be searched, filtered and opened, including quotations, returns and abandoned checkouts",
      "Inventory shows on hand, committed, unavailable and available for each item, and flags anything oversold",
      "Sync health shows each simulated channel's state, recent events and alerts",
      "Any control that would change data is disabled and labelled as view only",
    ],
    sections: [
      {
        heading: "What it is for",
        body: [
          "My employer sells through its own online shop and several marketplaces, on a hosted commerce platform. The question on the table was whether to replace that platform with something built in-house, in phases. A decision like that is hard to make from a document, so the first step was a prototype people could click through: the back office as it would look and behave, with realistic data, before any money went into a backend.",
          "This entry is that prototype and nothing more. The replacement platform is a plan. No backend, database, authentication, payment or marketplace integration exists.",
        ],
      },
      {
        heading: "One stock number, computed in one place",
        body: [
          "The rule the whole design rests on is that there is one stock figure for each item and no sales channel owns it. Available to sell is on hand, minus committed, minus unavailable, minus a safety buffer, and never below zero. Every screen calls the same function for it, and a second function classifies the result as healthy, low, reserved or out.",
          "Committed stock is not stored. It is worked out from open orders on every channel, expanded through bundles into their components. An order's status maps to a stock effect (reserved, out, returned or none), and a change of status produces the difference between the two effects. A row is flagged as oversold when more is committed than is physically available, which is the situation the planned platform is meant to prevent.",
        ],
      },
      {
        heading: "Demonstration data that is the same every day",
        body: [
          "A demonstration that changes each time it is opened is hard to discuss and impossible to verify. The data here comes from a small seeded pseudo-random generator and a pinned clock, so about ninety days of orders, their channel mix and their effect on stock are identical on every load and every machine. Open orders only reserve stock that the inventory seed actually holds, apart from one oversell placed deliberately so the warning state can be shown.",
        ],
      },
      {
        heading: "A public demonstration that cannot mislead",
        body: [
          "The demonstration build is view only, and that is enforced twice inside the application. Any button marked as changing data renders disabled, and the store replaces every such action with a blocked result, so a control that slipped through the first layer would still do nothing. A banner says so on every page. Showing a form that appears to save and silently does not would have been worse than showing none.",
        ],
      },
      {
        heading: "How it was built",
        body: [
          "The prototype was built in a day at the end of November 2026 with an AI coding agent writing most of the code, working from the requirements and rules I set and reviewed. It has no automated tests and no CI. I list it because the domain model and the rules above are the part of the planned system I would carry forward unchanged, and they are readable in the code today.",
        ],
      },
    ],
    status: [
      {
        label: "Nine-screen back-office interface",
        state: "implemented",
        detail: "Deployed as a view-only demonstration on synthetic data. Front end only.",
      },
      {
        label: "Stock and order rules",
        state: "implemented",
        detail: "Pure functions used by every screen. Not covered by automated tests.",
      },
      {
        label: "Sales-channel synchronisation",
        state: "not-connected",
        detail: "Simulated with canned results behind an adapter interface. No marketplace is connected.",
      },
      {
        label: "Backend, database and sign-in",
        state: "not-connected",
        detail: "None exist. A data source interface marks where they would attach.",
      },
    ],
    limitations: [
      "Everything is simulated. No order, product, customer or stock figure is real.",
      "No automated tests and no CI.",
      "Built in a single day; it has not been through the iteration a production system gets.",
      "Staff roles are labels only, because there is no authentication.",
      "The repository and the demonstration address are private to my employer.",
    ],
    roadmap: [
      "A backend behind the data source interface, if the phased plan is approved",
      "Real channel adapters, starting with one marketplace",
    ],
    links: [
      { label: "Article: previewing the storefront theme locally", href: "/blog/previewing-a-hosted-storefront-liquid-theme-locally-with-liquidjs" },
    ],
  },
];

/** Public sanitized representation of projects */
export const publicProjects: Project[] = allProjects
  .filter((p) => !p.hidden)
  .map((p) => projectProject(p, false));

/**
 * Every project that is ready to show.
 * By default, returns public sanitized projects so static pre-rendering,
 * sitemaps, and unauthenticated callers receive ONLY sanitized public data.
 */
export const projects: Project[] = publicProjects;

/**
 * Work that has a name but no case study yet.
 *
 * These are listed after the projects with write-ups so the hierarchy is
 * visible now and each one can be promoted to a full `Project` entry later.
 * Nothing here is described beyond its name until there is verified content
 * to describe it with.
 */
export type WorkListItem = {
  name: string;
  summary?: string;
  meta?: string;
  href?: string;
  external?: boolean;
};

export type UpcomingProject = {
  slug: string;
  name: string;
  category: ProjectCategory;
  categorySlug: ProjectCategorySlug;
  categories: ProjectCategory[];
  valueProposition: string;
  role: string;
  context: string;
  highlights: string[];
  technologies: string[];
  status: "In Progress" | "Planned";
};

export const upcomingProjects: UpcomingProject[] = [
];

export const upcomingWork: WorkListItem[] = [
];

/**
 * Experiments and personal tools.
 *
 * Small things built outside the main work: genuinely mine, worth a line, and
 * deliberately not given a case study or a card. Listed under the projects on
 * /work and in /llms-full.txt. Each summary says what the tool does today,
 * from its repository; none of the repositories is public, so none is linked.
 */
export const experiments: WorkListItem[] = [
  {
    name: "Neks Media Player",
    meta: "TypeScript · FFmpeg · 2026",
    summary:
      "The video player and FFmpeg pipeline inside Neks Cloud, kept as its own library. It chooses direct play, remux or transcode for each browser and makes a transcode seekable from the first second. Version 0.1.0, built with an AI coding agent; Neks Cloud is its only user.",
    href: "/blog/seekable-on-demand-video-transcoding-fixed-segment-grid",
  },
  {
    name: "RKN GPM",
    meta: "Python CLI · SQLite · 2026",
    summary:
      "A command-line tool for my own repositories. It tracks commits that have not been pushed, scans outgoing commits for secrets, and pushes fast-forward only on a schedule, sending exactly the commit it scanned. Results go into SQLite. Its tests run against temporary real Git repositories. Built with an AI coding agent.",
  },
  {
    name: "ChatVault",
    meta: "React · TypeScript · 2026",
    summary:
      "An offline viewer for exported WhatsApp chats. It reads both the iOS and Android export formats, works out an ambiguous day and month order from the file itself, and adds a media gallery, voice-note playback and search. It runs on the local machine only, and archives are size-limited and checked for path escapes before they are unpacked.",
  },
  {
    name: "WorkAreaGuard",
    meta: "C# · Windows · 2026",
    summary:
      "A small Windows utility that reserves a damaged strip of a monitor so windows never open on it. It registers as an app bar instead of overriding the work area, and reapplies itself after display changes, sleep and an Explorer restart.",
  },
];

export { projectCategories, type ProjectCategoryInfo } from "./project-categories";

export function getProject(slug: string, isAuthorized = false): Project | undefined {
  const origSlug = getOriginalSlug(slug);
  const found = allProjects.find((p) => !p.hidden && (p.slug === slug || p.slug === origSlug));
  if (!found) return undefined;
  return projectProject(found, isAuthorized);
}

export function getProjectsByTier(tier: ProjectTier, isAuthorized = false): Project[] {
  const list = isAuthorized ? allProjects.filter((p) => !p.hidden) : publicProjects;
  return list.filter((p) => p.tier === tier);
}

export function getOtherProjects(slug: string, isAuthorized = false): Project[] {
  const origSlug = getOriginalSlug(slug);
  const list = isAuthorized ? allProjects.filter((p) => !p.hidden) : publicProjects;
  return list.filter((p) => p.slug !== slug && p.slug !== origSlug);
}

export function getProjectsByCategory(categorySlug: string, isAuthorized = false): Project[] {
  const list = isAuthorized ? allProjects.filter((p) => !p.hidden) : publicProjects;
  if (!categorySlug || categorySlug === "all") return list;
  const cat = projectCategories.find((c) => c.slug === categorySlug);
  if (!cat) return list;
  return list.filter((p) => p.categorySlug === categorySlug || p.categories.includes(cat.name));
}

export function getUpcomingProjectsByCategory(categorySlug: string) {
  if (!categorySlug || categorySlug === "all") return upcomingProjects;
  const cat = projectCategories.find((c) => c.slug === categorySlug);
  if (!cat) return upcomingProjects;
  return upcomingProjects.filter((p) => p.categorySlug === categorySlug || p.categories.includes(cat.name));
}

