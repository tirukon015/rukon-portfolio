import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "one-untranslated-entry-made-three-homepages-noindex",
  title: "One Untranslated Entry Made Three Homepages noindex, and CI Was Green",
  description:
    "A postmortem from this site: a fallback rule that was too strict took the German homepage out of Google, while the build tested 235 of 940 pages. What failed, why no check saw it, and what guards it now.",
  date: "2027-01-01",
  category: "Full-Stack Development",
  tags: ["Technical SEO", "Internationalization", "Next.js", "CI", "Google Search Console", "Incident Postmortem"],
  contentType: "Case Study",
  searchIntent: "problem-aware",
  seoTitle: "How One Missing Translation Made Homepages noindex",
  relatedPosts: [
    "testing-a-portfolio-like-a-production-application",
    "canonical-urls-apex-www-308-sitemap-redirects-nextjs",
    "nextjs-opengraph-metadata-replaces-not-merges",
  ],
  sections: [
    {
      heading: "What happened?",
      body: [
        "This site exists in English, German, Malay and Bangla. On 21 December 2026 I changed the English text of several projects, and their new translations were to follow. Until they arrived on 24 December, the German, Malay and Bangla homepages told search engines not to index them.",
        "Google read the German homepage on 22 December and removed it from the index. The Malay and Bangla homepages had not been indexed before, so they had nothing to lose. No error appeared anywhere. I found it in Search Console on 1 January 2027.",
        {
          type: "callout",
          label: "The short answer",
          text: "A page with missing translations was treated as an English page, which is right for an article and wrong for a homepage that lists many projects. The automated checks missed it for two reasons: they trusted the sitemap, and in CI they only saw the English site.",
        },
      ],
    },
    {
      heading: "Why does a missing translation lead to noindex?",
      body: [
        "If an article has no German version, the German address shows the English text. Indexing that would put the same English article in Google twice. So such a page is marked noindex, names the English page as canonical, and is left out of the sitemap and the hreflang tags. For a single article this is correct, and it still works that way.",
        "The same function also judged pages that list other things. The homepage and the project list counted as translated only if every project on them was. With one project waiting, the answer was no, and the whole page was handled as an English copy.",
        {
          type: "code",
          lang: "ts",
          code: "/** A page that lists many things is in its language when most of them are. */\nfunction mostly<T>(items: readonly T[], done: (item: T) => boolean): boolean {\n  return items.filter(done).length * 2 > items.length;\n}",
          caption: "The rule for list pages now. The homepage checks its own text and the main projects.",
        },
        "One entry shown in English on a German page is a small flaw. A homepage missing from search is not small.",
      ],
    },
    {
      heading: "Why did the tests not catch it?",
      body: [
        "The site check opens every address in the sitemap of a production build and compares canonical, hreflang and robots tags. Two things kept it quiet.",
        {
          type: "list",
          items: [
            "It trusted the sitemap. The three homepages had been removed from the sitemap by the same rule that marked them noindex, so the two agreed with each other and the check passed.",
            "In CI, it never saw the other languages. The database tests run first, and they end with German, Malay and Bangla switched off. The build that followed read that setting and produced the English site only: 235 pages of 940.",
          ],
        },
        "The second fault was hidden by its own success. The log said that all pages passed, and it did not say how many pages there should have been. It came to light when I added a minimum number of pages per language and the next CI run failed.",
      ],
    },
    {
      heading: "What changed?",
      body: [
        {
          type: "table",
          head: ["Fault", "Guard"],
          rows: [
            ["One late entry changes a whole page", "List pages follow the majority of their entries"],
            ["Sitemap and page wrong in the same way", "Each language's homepage must be indexable, whatever the sitemap says"],
            ["Fewer pages tested than exist", "A recorded minimum per language; below it, the build fails"],
            ["Tests leave their settings behind", "CI starts the build from a fresh database with every language on"],
            ["Live site differs from the tested build", "The same check runs against production after each release"],
          ],
          caption: "Each guard answers one of the faults.",
        },
        "After the fix I asked Google to index the German homepage again. That is a request, not a result: a page is back when Search Console says it is.",
      ],
    },
    {
      heading: "What can you check on your own site?",
      body: [
        {
          type: "list",
          items: [
            "Write down the addresses that must always be indexable, and test them by name. A rule that reads the sitemap cannot notice what the sitemap has lost.",
            "Make the check print how many pages it tested, and fail when the number drops.",
            "Ask what state your database is in when the build starts. Test suites leave things behind.",
            "Open the page source of each language's homepage and search for noindex. It takes a minute, and nothing on the page itself will tell you.",
          ],
        },
        "How the checks themselves work is described in [Testing a Portfolio Like a Production Application](/blog/testing-a-portfolio-like-a-production-application).",
      ],
    },
  ],
  related: [
    { label: "All projects", href: "/work" },
  ],
};
