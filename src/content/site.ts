export const site = {
  name: "Touhidul Islam Rukon",
  shortName: "Rukon",
  initials: "TIR",
  role: "IT Systems & Operations Lead · Web Developer · Software Specialist",
  /**
   * The one job title, for structured data and anywhere a single title is
   * wanted. `role` above is a display line of three; a schema.org jobTitle is
   * one title, and it has to be the same one the hero's "Role" fact, the
   * footer and the experience section give.
   */
  jobTitle: "IT Systems & Operations Lead",
  location: "Cyberjaya, Selangor, Malaysia",
  email: "tirukon015@gmail.com",
  emailHref: "mailto:tirukon015@gmail.com",
  /*
   * The phone number used to live here. It was rendered nowhere, but `site` is
   * imported by client components, so it shipped in the JavaScript bundle and
   * was readable by anyone who looked. That made it public while the CV
   * containing the same number sat behind the access gate. Removed rather than
   * left as a contradiction; it belongs in the CV, which is now gated.
   */
  /** Display form, used in the OG image wordmark. Not a URL. */
  domain: "rukon.dev",
  /**
   * The host production actually serves from.
   *
   * The apex 308-redirects to www, so building canonicals, og:url and the
   * sitemap from the apex pointed every one of them at a URL that redirects.
   * Canonical metadata has to name the URL that answers 200, not the one that
   * bounces, so every absolute URL is built from this.
   */
  canonicalHost: "www.rukon.dev",
  statement:
    "I work across IT systems, operations, web and software: understanding an operational problem, designing the system for it, building and deploying it, then supporting and improving it once people depend on it daily. The Router Production Operations Management System (RPOMS), the operations system running a live router-refurbishment line, is the clearest example; alongside it sit a deployed browser-to-printer label engine, an AI photo-inspection system, a live AI research assistant and native iOS apps.",
  /** Search and share description: the statement, cut to snippet length. */
  metaDescription:
    "Full-stack developer in Cyberjaya, Malaysia: operations systems, Next.js and TypeScript web apps, PostgreSQL and Supabase backends, AI tools and iOS apps.",
  /**
   * The homepage <title>. Separate from `role`, which is also drawn into the
   * share image: this names what a search for the work would use, while the
   * visible role line stays as it is.
   */
  seoTitle: "Touhidul Islam Rukon | Full-Stack Developer, Cyberjaya",
  /**
   * The hero headline. A statement about the work rather than a greeting: the
   * name is already in the header, the title tag and the About section.
   */
  headline: "I build the systems a business runs on.",
  /**
   * Verifiable facts under the hero copy. Each one is backed elsewhere on the
   * site (experience.ts, the RPOMS and ResearchForge status tables, about.ts).
   */
  now: [
    { label: "Role", value: "IT Systems & Operations Lead, Malaysian technology company", href: null },
    { label: "Shipped", value: "RPOMS, an operational system in daily use", href: "/work/rpoms" },
    { label: "Live", value: "ResearchForge, an AI research assistant", href: "/work/researchforge" },
    { label: "Status", value: "Open to opportunities", href: "/#contact" },
  ] as readonly { label: string; value: string; href: string | null }[],
  /** The GitHub login the contribution calendar is fetched for. */
  githubLogin: "tirukon015",
  links: {
    github: "https://github.com/tirukon015",
    linkedin: "https://linkedin.com/in/tirukon015",
    twitter: "https://x.com/myself_rukon",
    /** The QR link hub (the rukon-link project), on its own subdomain. */
    linkHub: "https://link.rukon.dev",
  },
  /**
   * The CV is no longer a static file link.
   *
   * It sits behind an access page: the document itself lives outside `public/`
   * and is served only by an API route that checks a server-issued grant, so
   * there is no URL anywhere that hands it over without going through the form.
   */
  cvHref: "/cv",
  /**
   * Single source of truth for the blog link. Today it's an in-app route;
   * swapping to an external subdomain (e.g. https://blog.rukon.dev) later
   * only requires changing this one value. Nothing else references a URL.
   */
  blogHref: "/blog",
  /** Project index. Same reasoning as blogHref. */
  workHref: "/work",
} as const;

/**
 * Primary navigation.
 *
 * `sectionId` drives the active state on the homepage, where the link is an
 * anchor. `match` drives it on every other route, by pathname prefix, so
 * "Work" lights up on /work/rpoms and "Writing" on /blog/anything.
 */
export type NavItem = {
  /** Names the label in the interface dictionary (`ui.nav`). */
  key: "work" | "about" | "blog" | "resume" | "contact";
  href: string;
  sectionId: string | null;
  match: string | null;
};

export const nav: readonly NavItem[] = [
  { key: "work", href: "/#work", sectionId: "work", match: site.workHref },
  { key: "about", href: "/#about", sectionId: "about", match: null },
  { key: "blog", href: site.blogHref, sectionId: null, match: site.blogHref },
  { key: "resume", href: site.cvHref, sectionId: null, match: site.cvHref },
  { key: "contact", href: "/#contact", sectionId: "contact", match: null },
];

/**
 * The footer.
 *
 * `bio` is the footer's one-paragraph introduction: the name, the role in a
 * sentence, and the hero headline. `projectSlugs` picks which projects the
 * Projects column lists, in homepage order (the flagship, its two subsystems,
 * then the featured work); names and URLs are read from the public project
 * data, so a slug that is hidden or renamed drops out rather than linking to
 * a 404. `aiLinks` are the machine-readable views of this site.
 */
export const footer = {
  bio: `${site.name}. IT Systems & Operations Lead and full-stack developer in Cyberjaya, Malaysia. ${site.headline}`,
  projectSlugs: [
    "rpoms",
    "rpoms-print-engine",
    "rpoms-ai",
    "researchforge",
    "neks-cloud",
    "e-waste-circularity-platform",
    "laptop-lifecycle-platform",
    "itms",
    "inspection-hub",
    "router-retest-distribution",
  ],
  aiLinks: [
    { label: "llms.txt", href: "/llms.txt" },
    { label: "llms-full.txt", href: "/llms-full.txt" },
    { label: "This site as Markdown", href: "/index.md" },
    { label: "RSS", href: "/feed.xml" },
  ],
  social: [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Email", href: site.emailHref },
    { label: "link.rukon.dev", href: site.links.linkHub },
  ],
} as const;
