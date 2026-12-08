import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "from-figma-design-to-production-website",
    title: "From Figma Design to Production Website",
    description:
      "The steps between a finished Figma design and a deployed website: choosing the stack, carrying the design over, assets, metadata, accessibility and verification.",
    date: "2026-07-28",
    category: "UI/UX & Product",
    tags: ["Figma", "Web Development", "Frontend"],
    contentType: "Technical Guide",
    searchIntent: "informational",
    relatedProjects: ["erth"],
    relatedPosts: ["translating-figma-components-into-reusable-code", "designing-for-desktop-and-mobile-before-development", "designing-a-website-in-figma-before-development"],
    updated: "2026-12-08",
    sections: [
      {
        heading: "What is the path from a Figma design to a production website?",
        body: [
          "Going from a Figma design to a production website is the process of turning a completed design file into real markup, styling and behavior in a browser, and then into a deployed site that is fast, accessible and findable. This article walks through the steps in order, using one build as the example.",
        ],
      },
      {
        heading: "Why does the handover from design to production matter?",
        body: [
          "A design file isn't a website. Responsive behavior, real content lengths, interactive states, and performance all have to be built and decided during development, and a design that looks finished can still be a long way from a finished site.",
        ],
      },
      {
        heading: "How this worked on a production homepage",
        body: [
          "On ERTH I did the second half of this path. The client approved a design file as final, and I built the production website from it: static HTML, CSS and vanilla JavaScript bundled by Vite. That build is finished and deployed on Vercel.",
          "The result was a static page of semantic HTML, CSS and vanilla JavaScript: about 3.7 kB of JavaScript where the design bundle carried roughly 250 kB, and 2.7 MB of images where the source assets were 12.0 MB.",
          "The gap between the two was larger than the design suggested. Rebuilding element by element surfaced four defects nobody had noticed in the prototype, including a wrapper that closed early and left one heading rendering black on a near-black background. A design file can look complete and still be some distance from a page a browser handles correctly.",
        ],
      },
      {
        heading: "What are the steps from a design file to a deployed site?",
        body: [
          "There are nine steps: understand what the file is, choose the stack, carry the design over, move behavior into CSS, fix defects, optimize assets, add metadata, make it accessible, then verify and deploy. This is the order the ERTH homepage build followed.",
          {
            type: "list",
            ordered: true,
            items: [
              "Find out what the design file actually is. The approved design arrived as a self-extracting design-tool bundle, with fonts, images and markup unpacked in the browser at runtime and React pulled from a CDN. It demonstrated the design. It was not something to ship.",
              "Choose the stack by removing, not adding. A single static page does not need a framework or a render pass before first paint, so the build is static HTML, CSS and vanilla JavaScript bundled by Vite.",
              "Carry the specification over unchanged. The inline styles in the approved file were the design specification, so the markup was preserved.",
              "Move only what a static file cannot express: hover rules, open and closed state, and the desktop and mobile split, which became a media query so the correct layout paints on the first frame.",
              "Fix what the rebuild exposes. Four real defects came out of working through the file section by section.",
              "Optimize the assets. Images were re-encoded to WebP with srcset variants for the largest, taking the payload from 12.0 MB to 2.7 MB, each with an intrinsic width and height so nothing shifts as it loads.",
              "Add what a design never contains: the title and meta description, a canonical URL, Open Graph tags, structured data, robots.txt and a sitemap.",
              "Make it accessible: landmarks, visible focus, keyboard-operable menus and dialogs.",
              "Verify, then deploy. A post-build script fails the build on a missing asset, a broken in-page link or a missing head tag.",
            ],
          },
          "The same build is told as a case study in [Rebuilding a Design-Tool Prototype as a Production Website](/blog/rebuilding-a-design-prototype-as-a-production-website).",
        ],
      },
      {
        heading: "What does a design file never contain?",
        body: [
          "Everything a visitor does not see. The head block on ERTH was built out from nothing: metadata, a canonical URL, a full Open Graph set and three blocks of structured data. None of it is visible in a design, all of it decides whether the page is found and how it appears when shared.",
          "The same is true of verification. A hand-built static page has no type checker, so the guarantees have to be written as checks that run on every build, which is the subject of [Verifying a Static Site You Built by Hand](/blog/verifying-a-static-site-you-built-by-hand).",
        ],
      },
      {
        heading: "What comes after the first production build?",
        body: [
          "On ERTH the static page was later rebuilt as a typed Next.js application. That rebuild exists and is not yet deployed. Moving a finished page onto a framework without changing how it looks is its own task, described in [Porting a Static Page to Next.js Without Visual Drift](/blog/porting-a-static-page-to-nextjs-without-visual-drift).",
        ],
      },
      {
        heading: "What should you plan for in the handover?",
        body: [
          "Build against real content where possible, not lorem ipsum, since real text and images are what actually break a layout.",
          "Treat responsive breakpoints as design decisions, not an afterthought handled purely in code.",
          "Expect iteration. The first build rarely matches the design exactly, and that gap is where the real refinement happens.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "Going from Figma to production is its own skill, separate from designing and separate from writing code. It's where the two have to agree.",
        ],
      },
    ],
    related: [{ label: "ERTH case study", href: "/work/erth" }],
  };
