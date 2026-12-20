/**
 * Interface text added after the translated dictionaries were made.
 *
 * A translated `ui` dictionary must have every key of `en/ui.ts`, and Claude
 * Code may not write translations (CLAUDE_LANGUAGE_POLICY.md). Text for new
 * interface parts therefore starts here, in English for every language, and is
 * listed in docs/translation/TRANSLATION_HANDOVER.md (row T-0007). A translator
 * moves it into `en/ui.ts` and the three translated dictionaries together.
 */
export const pendingUi = {
  work: {
    flagshipLabel: "Flagship system",
    connectedTitle: "Connected operational systems",
    connectedDescription:
      "Separate applications, each with its own code and deployment, connected through APIs and a print relay.",
    featuredTitle: "Also featured",
    moreTitle: "More projects",
    allProjects: "All projects and experiments",
    explore: "Explore the project",
    caseStudy: "Case study",
    connectedTo: "Connected systems",
  },
  github: {
    repositories: "Repositories",
    publicRepositories: "Public",
    privateRepositories: "Private",
    stars: "Stars",
    forks: "Forks",
    selected: "Selected public repositories",
    exploreAll: "Explore all repositories",
    noDescription: "No description on GitHub.",
    archived: "Archived",
    updated: "Updated {date}",
    caseStudy: "Case study",
    onGithub: "View on GitHub",
    linkWithheld: "Company repository: name and link withheld",
  },
  githubPage: {
    title: "GitHub repositories",
    seoTitle: "GitHub Repositories",
    description:
      "Every public repository on my GitHub, searchable and filterable by language, with the private work documented as case studies.",
    crumb: "GitHub",
    homeCrumb: "Home",
    intro:
      "Every public repository on my GitHub account, read from the GitHub API and refreshed every few hours. Most of my professional work lives in private repositories; it is counted here, and the larger systems are written up as case studies instead.",
    search: "Search repositories",
    searchPlaceholder: "Name, description or topic",
    language: "Language",
    allLanguages: "All languages",
    sort: "Sort by",
    sortUpdated: "Recently updated",
    sortStars: "Stars",
    sortName: "Name",
    showing: "{shown} of {total} public repositories",
    none: "No repository matches.",
    privateTitle: "Private work",
    privateBody:
      "{count} repositories are private: company systems and work in progress. Their names are not published. The ones that matter most are documented as case studies:",
    unavailable: "GitHub could not be reached just now, so the list is not shown. The profile is on GitHub.",
    profile: "Profile on GitHub",
  },
} as const;
