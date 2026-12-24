/**
 * How public repositories are presented in the GitHub directory.
 *
 * Some public repositories are company work whose names this site does not
 * publish (see lib/confidentiality). They are listed under a neutral title,
 * with their own description, and without their GitHub name or address; when
 * the work has a case study, the entry links there instead. Keyed by the
 * repository's name on GitHub, compared without regard to case.
 */
export type RepositoryOverride = {
  title: string;
  description: string;
  /** Original project slug of the case study, if there is one. */
  projectSlug?: string;
  /** Leave out the GitHub name and address. */
  withhold: boolean;
};

export const repositoryOverrides: Record<string, RepositoryOverride> = {
  "bbtech-laptop-tool": {
    title: "Laptop Lifecycle Platform",
    description:
      "Portable Windows application for identifying, inspecting and tracing refurbished laptops, with its inspection server (C#, ASP.NET Core, PostgreSQL).",
    projectSlug: "bbtech-laptop-tool",
    withhold: true,
  },
  "bbtech-ssd-tool": {
    title: "Portable SSD Diagnostics Tool",
    description: "Portable Windows storage diagnostics: drive health monitoring and formatting, run without installation.",
    withhold: true,
  },
  bbcare: {
    title: "Customer Support Platform",
    description: "Customer support platform for an online store (TypeScript).",
    withhold: true,
  },
  "erth-homepage": {
    title: "E-Waste Circularity Platform: website",
    description:
      "Production homepage of a Malaysian e-waste recycling platform, built from my design as static HTML, CSS and 3.7 kB of JavaScript.",
    projectSlug: "erth",
    withhold: true,
  },
  "network-infrastructure-operations": {
    title: "Infrastructure Operations Center",
    description:
      "Self-hosted monitoring and operations for servers, websites and backups (Node.js, React, PostgreSQL, Prometheus, Grafana).",
    projectSlug: "infrastructure-operations-center",
    withhold: true,
  },
  tirukon015: {
    title: "GitHub profile",
    description: "The README shown on my GitHub profile.",
    withhold: false,
  },
  "rukon-portfolio": {
    title: "rukon.dev",
    description: "This portfolio and blog: Next.js 16, React 19, TypeScript and Tailwind CSS v4.",
    projectSlug: undefined,
    withhold: false,
  },
};

/**
 * A repository name or description that names a company this site keeps
 * anonymous. A public repository matching this without an override is listed
 * as withheld, so a new repository can never publish a name by accident.
 */
export const COMPANY_PATTERN = /bb\s*tech|blue\s*bee|\berth\b|maxis/i;

/** Public repositories shown first on the homepage, in this order, when public. */
export const homepageRepositories = ["researchforge", "SpenDrop", "rukon-portfolio"];
