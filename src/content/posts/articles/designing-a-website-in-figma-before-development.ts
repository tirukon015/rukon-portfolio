import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "designing-a-website-in-figma-before-development",
    title: "Designing a Website in Figma Before Development",
    description:
      "Why doing the design work in Figma first, rather than designing in the browser, changes how the build goes.",
    date: "2026-07-21",
    updated: "2026-12-08",
    category: "UI/UX & Product",
    tags: ["Figma", "UI/UX", "Design"],
    contentType: "Explainer",
    searchIntent: "informational",
    relatedProjects: ["erth"],
    relatedPosts: ["from-figma-design-to-production-website"],
    sections: [
      {
        heading: "What does designing a website in Figma before development mean?",
        body: [
          "Designing a website in Figma before development means the layout, typography, components, and user flow are all worked out and reviewable before any code is written. This article is about the decision to work that way and what it settles. The build itself is covered in [From Figma Design to Production Website](/blog/from-figma-design-to-production-website).",
        ],
      },
      {
        heading: "Why design a website in Figma before writing code?",
        body: [
          "Designing directly in code tends to lock in early decisions just because they're already built. Working in Figma first keeps everything easy to change, laid out and typography, spacing, entire flows, before any of it is expensive to touch.",
        ],
      },
      {
        heading: "How this worked on a production homepage",
        body: [
          "On ERTH, the design was worked out and approved as a single file before the build started, and my part began with that approved file. Having the page structure, the visual direction and the user flow from choosing a device through to payout settled up front is what made a faithful build possible.",
          "The approved file was specific enough to build against directly, and the build kept its promises measurable: the shipped page cut JavaScript from about 250 kB to 3.7 kB and images from 12.0 MB to 2.7 MB without changing what the client had approved.",
          "That groundwork is what the production build was then made from. The client approved one design file as final, and the site was built from it as static HTML, CSS and vanilla JavaScript. Working through the approved design element by element surfaced four defects the prototype had carried unnoticed, including a wrapper element that closed early and left a heading black on a near-black background. Design-first did not prevent those; it did mean every one of them was found against a reference everyone had already agreed on, rather than argued about.",
        ],
      },
      {
        heading: "What should be settled before the build starts?",
        body: [
          "Five things should be settled before the build starts: the page structure, the visual direction, the user flow, the responsive behavior and the set of components.",
          {
            type: "list",
            items: [
              "Page structure: which sections exist and in what order.",
              "Visual direction: type, spacing and color as a system, not per screen.",
              "The user flow. On ERTH that was the path from choosing a device through to payout.",
              "How the layout changes between desktop and mobile, covered in [Designing for Desktop and Mobile Before Development](/blog/designing-for-desktop-and-mobile-before-development).",
              "Which repeated elements are one component, covered in [Translating Figma Components Into Reusable Code](/blog/translating-figma-components-into-reusable-code).",
            ],
          },
          "Anything left open here is decided later by whoever is building, usually under more time pressure and with less context.",
        ],
      },
      {
        heading: "What does an approved design change about the brief?",
        body: [
          "On ERTH the client's decision was that one design file was final and every earlier revision was superseded. That made the brief unusually precise: not build something like this, but ship exactly this, correctly.",
          "A locked design is a real constraint. Meeting a long list of content, search and accessibility requirements is straightforward if sections can be added. Meeting them inside a design nobody may change is a different problem, and it only exists because the design was agreed first.",
        ],
      },
      {
        heading: "What can a design file not tell you?",
        body: [
          "Whether the page works. Rebuilding the approved ERTH design section by section surfaced four defects the prototype had carried unnoticed: a wrapper that closed early, a dialog that loaded a URL that did not exist, six links that pointed at the section they were already inside, and two grids that forced horizontal scrolling below 400px. A design review does not find these, because they are properties of the markup and not of the picture. Design-first sets the target. It does not replace verifying the build.",
        ],
      },
      {
        heading: "What should a design-first process include?",
        body: [
          "Work through the full user flow in Figma, not just individual screens in isolation.",
          "Decide on type, spacing, and color as a system early, so development isn't guessing at consistency later.",
          "Treat the Figma file as the source of truth during the build, and keep it in sync as decisions change.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "Design-first isn't slower. It moves the expensive decisions earlier, where they're still cheap to change.",
        ],
      },
    ],
    related: [{ label: "ERTH case study", href: "/work/erth" }],
  };
