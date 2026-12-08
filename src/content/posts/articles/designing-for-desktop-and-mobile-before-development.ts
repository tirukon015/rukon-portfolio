import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "designing-for-desktop-and-mobile-before-development",
    title: "Designing for Desktop and Mobile Before Development",
    description:
      "Planning responsive behavior as part of the design phase, instead of leaving it as a problem for development to solve alone.",
    date: "2026-08-11",
    updated: "2026-12-08",
    category: "UI/UX & Product",
    tags: ["UI/UX", "Responsive Design"],
    contentType: "Technical Guide",
    searchIntent: "informational",
    relatedProjects: ["erth"],
    relatedPosts: ["from-figma-design-to-production-website", "designing-a-website-in-figma-before-development"],
    sections: [
      {
        heading: "What does designing for desktop and mobile before development involve?",
        body: [
          "Designing for desktop and mobile before development means deciding how a layout, its type scale and its interactions change across screen sizes as part of the design work, instead of reacting to breakpoints once the site is being built.",
        ],
      },
      {
        heading: "Why decide desktop and mobile layouts before development?",
        body: [
          "A design that only exists as a single desktop frame leaves every mobile decision to whoever builds it, under time pressure, without the context the designer had. Planning responsive behavior up front keeps that intent intact.",
        ],
      },
      {
        heading: "How this worked on a production homepage",
        body: [
          "On ERTH the approved design already defined a desktop and a mobile layout, split at 1080px in JavaScript; the build's job was to carry that intent over faithfully, including how the four-step flow collapses on mobile.",
          "It still had to be checked rather than assumed. Rebuilding the approved design found two grid definitions that forced horizontal scrolling below 400px, fixed with a minimum column size and a released column span, and the prototype's desktop-or-mobile decision, which it computed in JavaScript from the window width, became a media query at the same breakpoint so the correct layout paints on the first frame. A responsive plan made at design time is what made both of those quick to resolve; it did not make them disappear.",
        ],
      },
      {
        heading: "What still has to be checked in a browser?",
        body: [
          "A responsive plan describes the widths someone drew. A browser has every width in between and below.",
          {
            type: "list",
            items: [
              "The narrowest realistic screen. On ERTH two grid definitions forced horizontal scrolling below 400px, a width no frame in the design covered.",
              "The first frame. A layout chosen by JavaScript paints the wrong version until the script runs. A media query paints the right one immediately.",
              "Movement while loading. Every image on the ERTH page carries an intrinsic width and height so nothing shifts as it arrives.",
              "Both themes, where there are two. On RPOMS one release passed 32 responsive viewport checks from 320 px to 1280 px across the dark and light themes before it went out.",
            ],
          },
        ],
      },
      {
        heading: "Does planning responsive behavior early remove the need to test?",
        body: [
          "No. It changes what a failure costs. With a plan, a layout that breaks at a width is a defect against an agreed intent and takes minutes to fix. Without one, the same break starts a discussion about what the layout should have been. The related decision of whether to design before building at all is covered in [Designing a Website in Figma Before Development](/blog/designing-a-website-in-figma-before-development).",
        ],
      },
      {
        heading: "What should a responsive plan decide?",
        body: [
          "Decide early which elements are core to the experience at every size, and which are desktop enhancements.",
          "Test type and spacing at the smallest realistic width, not just the most common one.",
          "Keep the core user flow (the actual steps someone takes) identical across sizes, even when the layout around it changes.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "Responsive design done well is invisible: the site simply makes sense at whatever size someone is using.",
        ],
      },
    ],
    related: [{ label: "ERTH case study", href: "/work/erth" }],
  };
