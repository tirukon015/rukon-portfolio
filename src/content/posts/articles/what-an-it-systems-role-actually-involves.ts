import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "what-an-it-systems-role-actually-involves",
    title: "What an IT Systems Role Actually Involves",
    description:
      "A grounded look at what IT systems work covers day to day, beyond the narrow idea of fixing computers.",
    date: "2026-08-15",
    updated: "2026-12-08",
    category: "Developer Journey",
    tags: ["IT Systems", "IT Support"],
    contentType: "Career",
    relatedProjects: ["rpoms", "bbtech-laptop-tool", "itms"],
    searchIntent: "informational",
    relatedPosts: ["why-system-maintenance-matters-after-deployment", "why-developers-should-understand-the-physical-process"],
    sections: [
      {
        heading: "What does an IT systems role actually involve?",
        body: [
          "An IT systems role is responsible for the technology a business runs on as a whole: hardware support, software troubleshooting, system configuration, and increasingly, building or maintaining the internal tools the business depends on. The job is to keep those parts working together, not to own just one of them.",
        ],
      },
      {
        heading: "Why does an IT systems role span hardware, software and operations?",
        body: [
          "The role gets flattened in most descriptions to 'fixes computers,' which misses most of what it actually is: understanding how a business's systems, hardware, software, and data fit together, and keeping that whole picture working.",
        ],
      },
      {
        heading: "How this looks in my work",
        body: [
          "My own work covers hardware troubleshooting and installation, website and system maintenance, and designing and building RPOMS, the operational system a production line depends on. Those aren't separate jobs, they're one role covering the full stack of a business's IT needs.",
          "Alongside RPOMS, the role covers the Laptop QC & SMBIOS Tool, a portable .NET Framework utility for refurbishment technicians, and the label-printing integration for an inventory system that another developer built.",
        ],
      },
      {
        heading: "What does IT systems work cover, layer by layer?",
        body: [
          "IT systems work covers six layers, from the devices people use up to the production systems a business depends on. The table lists them with an example from my own work.",
          {
            type: "table",
            head: ["Layer", "What the work is", "Example from my own role"],
            rows: [
              ["Devices and users", "Troubleshooting, installation, getting someone working again", "Hardware troubleshooting and installation"],
              ["Websites and existing systems", "Keeping what is already running correct and current", "Website and system maintenance"],
              ["Operational spreadsheets", "Formulas, validation and documentation in the sheets a team relies on", "An Excel stock tracker with dynamic formulas and logged status changes"],
              ["Small purpose-built tools", "Utilities that remove a repeated manual check", "A portable .NET Framework utility for refurbishment technicians"],
              ["Integrations", "Connecting systems built by different people", "Label printing added to an inventory system another developer built"],
              ["Production systems", "Designing, building and operating the system a line depends on", "RPOMS, the platform a router-refurbishment line runs on"],
            ],
          },
          "The spreadsheet layer is easy to dismiss and often carries the business. Treating it with the same discipline as code is the subject of [Versioning an Operational Spreadsheet Like Software](/blog/versioning-an-operational-spreadsheet-like-software).",
        ],
      },
      {
        heading: "Is an IT systems role the same as IT support or software development?",
        body: [
          "It overlaps both and is neither. IT support restores a working state for one person. Software development builds a product to a specification. IT systems work sits across them: it decides which problems deserve a tool, builds or integrates that tool, and then keeps it running.",
          "That span is useful because the problems connect. A hardware audit can expose a data problem, as when generated stock prefixes hid duplicate refurbishments of the same machine, described in [Why Hardware Identity Matters](/blog/hardware-identity-vs-generated-stock-prefixes-refurbishment). Someone who only sees one layer would not have found it.",
        ],
      },
      {
        heading: "What does owning a production system add to the role?",
        body: [
          "Responsibility after release. Once a line depends on the software, the role includes deployments, a staging environment, backups that have been restored and not just taken, and incident write-ups. Those are covered in [Why System Maintenance Matters After Deployment](/blog/why-system-maintenance-matters-after-deployment).",
        ],
      },
      {
        heading: "What should someone entering IT systems work expect?",
        body: [
          "Hardware and software issues are often connected. Diagnosing one well usually means understanding both.",
          "Building internal tools is IT systems work too, not a separate category from support and maintenance.",
          "Documentation and clear communication matter as much as the technical fix, since most issues involve someone who isn't technical.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "IT systems work is broader and more constructive than its reputation suggests. It's as much about building and maintaining as it is about fixing.",
        ],
      },
    ],
    related: [{ label: "My experience at Blue Bee Technologies", href: "/#experience" }],
  };
