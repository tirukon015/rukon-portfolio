import "server-only";
import { projectExperience } from "@/lib/confidentiality/projector";

export type ExperienceEntry = {
  role: string;
  org: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  primary?: boolean;
  /** Project slugs this role produced. Rendered as links to the case studies. */
  projects?: string[];
};

export const masterExperience: ExperienceEntry[] = [
  {
    role: "IT Systems & Operations Lead · Web Developer · Software Specialist",
    org: "Blue Bee Technologies Sdn. Bhd.",
    location: "Cyberjaya, Malaysia",
    period: "2024 - Present",
    summary:
      "One role covering the whole chain: operational requirement, system design, web and software implementation, deployment, daily support, and ongoing maintenance. Lead for RPOMS, the ERP-style operational system running the company's router-refurbishment programme.",
    primary: true,
    projects: ["rpoms", "itms", "rpoms-print-engine", "rpoms-ai", "erth", "bbtech-laptop-tool", "bbtech-laptop-inspection-tool", "router-diagnostic", "erth-router-distribution"],
    bullets: [
      "Lead RPOMS end to end: gathered requirements from the production floor, architected the data model and role- and grant-based access control, engineered about 173,000 lines of TypeScript with 3,692 automated tests, took it to production on Vercel and Supabase, and remain its maintainer and release owner.",
      "Built RPOMS as a full enterprise operations platform: serial-level asset tracking, real-time audio-guided scanning, packing, delivery tracking with customer QR portal, mobile electronic proof of delivery (ePOD), and a staged Control Center with an append-only production ledger using atomic folded CTEs.",
      "Built the RPOMS Print Engine, a Web Bluetooth label-printing workstation for the line, and deployed it with its Node.js and PostgreSQL backend on a self-hosted Ubuntu server behind nginx; it is my own independent project.",
      "Develop ITMS, BBTech's inventory management and B2B operations platform (Next.js, Supabase): built the foundational BBTech Stock Tracker Excel workbook's formula and VBA automation; after another developer built the first web version, shipped Laptop Tool hardware intake with a review queue, Print Engine label printing, a customizable dashboard and warranty claims to production, and built a B2B module for quotations, invoices, delivery and purchase orders with RPOMS delivery-order sync and Inspection Hub hardware history, with 539 automated tests passing in CI.",
      "Built BBTech Laptop Tool, a portable WPF utility on .NET Framework 4.7.2 extracting immutable SMBIOS hardware serials, battery health, SSD health and encrypted on-device QC histories, with 596 automated tests passing in CI.",
      "Built BBTech Laptop Inspection Tool, a Python and PySide6 desktop utility that inspects every driver on a refurbished laptop and repairs missing or outdated ones from official sources only, packaged as an installer and a portable EXE with 98 automated tests.",
      "Built ERTH Router Retest & Cleaning Operations (Next.js 15, PostgreSQL, Google OIDC PKCE), tracking multi-tiered productivity points (L1–L4) and daily target achievements across cleaning teams.",
      "Bench-tested and contributed diagnostic workflows to the WiFi Router Diagnostic Tool across Kaon, Huawei, and TP-Link hardware, automating LAN serial extraction and link-state fault recovery across 84 assertions.",
      "Built RPOMS AI, a photo inspection system in which a self-hosted vision model only reports what it sees and a deterministic rule engine applies the client's cosmetic criteria, evaluated against the client's reference photos before any model is trusted.",
      "Work directly with the operation the system serves, the ERTH x Maxis refurbishment line, its stock and the people running it, so the software's rules come from how the floor actually works rather than from an assumed process.",
      "Built the ERTH production homepage from the client-approved design as static HTML, CSS and vanilla JavaScript, with technical SEO, structured data, performance and accessibility delivered in the same pass, and since rebuilt it in Next.js and TypeScript.",
      "Maintain company web properties, including WordPress development, Elementor page design and WooCommerce setup, from requirement through to deployment and ongoing upkeep.",
      "Provide day-to-day IT support and operations: troubleshooting the internal business tracking system and other software, hardware diagnosis and repair, system installation, and maintenance of PCs and IT equipment.",
      "Handle deployment and environment work across Vercel, Supabase, cPanel and a self-hosted Ubuntu server, including configuration, environment and secret management, and resolving production issues as they surface.",
    ],
  },
  {
    role: "Technical Lead",
    org: "University of Cyberjaya IT Society",
    location: "Cyberjaya, Malaysia",
    period: "2024 - Present",
    summary: "Technical planning and on-site support for IT Society events.",
    bullets: [
      "Coordinate technical planning for IT Society events and provide on-site support to keep them running smoothly.",
      "Assist with organizing and managing IT-related events, working across teams to deliver programs.",
    ],
  },
  {
    role: "Developer, ResearchForge (University Project)",
    org: "University of Cyberjaya, BIT4543 Artificial Intelligence",
    location: "Cyberjaya, Malaysia",
    period: "2026",
    summary:
      "A university project developed as part of BIT4543 Artificial Intelligence, taken end to end: initial documentation and planning, system specification and architecture, development, AI integration, database and security engineering, testing, deployment, debugging and ongoing maintenance. The result is a live AI research paper assistant on my own domain and repository.",
    projects: ["researchforge"],
    bullets: [
      "Started with documentation rather than code: the first commit is the project structure, working rules, a project plan with milestones and risks, numbered technical decisions and the environment contract. Milestones and risks were tracked and closed in the repository as the project ran.",
      "Designed the system: two services in one Vercel project behind a single origin, a provider interface keeping vendor SDKs out of the analysis code, the PostgreSQL schema and its migrations, and the API surface with its error semantics.",
      "Built both sides: a Python and FastAPI backend with the analysis pipeline, PDF ingestion, caching and owner configuration, and a Next.js frontend covering the landing page, authentication flows, analysis workspace, research library and cross-paper review.",
      "Moved per-user data isolation out of application code and into PostgreSQL Row Level Security, after finding that a privileged database key had left every correctly written policy inert while all tests still passed.",
      "Constrained model output to a declared schema, validated it on return, and discarded anything that failed rather than repairing it, so the application never renders a partially valid analysis as though it were complete.",
      "Wrote the test suite: 522 backend tests passing with pytest and 16 frontend tests with Vitest, none of which call a paid AI interface, plus live scripts for the isolation guarantee a stubbed test cannot verify.",
      "Deployed and maintained it: production and environment configuration, then debugging real failures, including a CDN that replaced provider error bodies with a generic message and hid the finding behind the whole evaluation, and a schema change that broke every library read until the queries were made to degrade one migration level at a time.",
    ],
  },
];

export const publicExperience: ExperienceEntry[] = projectExperience(masterExperience, false);

/** Default export is publicExperience to ensure all static passes remain sanitized */
export const experience: ExperienceEntry[] = publicExperience;

export function getExperience(isAuthorized = false): ExperienceEntry[] {
  return isAuthorized ? masterExperience : publicExperience;
}
