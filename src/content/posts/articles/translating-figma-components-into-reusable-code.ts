import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "translating-figma-components-into-reusable-code",
    title: "Translating Figma Components Into Reusable Code",
    description:
      "How design components in Figma map to reusable UI components in code, and where that mapping gets harder than it looks.",
    date: "2026-08-04",
    updated: "2026-12-08",
    category: "UI/UX & Product",
    tags: ["Figma", "Web Development", "Components"],
    contentType: "Technical Guide",
    searchIntent: "informational",
    relatedProjects: ["erth"],
    relatedPosts: ["from-figma-design-to-production-website"],
    sections: [
      {
        heading: "What does translating Figma components into reusable code involve?",
        body: [
          "Translating Figma components into reusable code means deciding which repeated pieces of a design (a button, a card, a form field) become one code component with variants, and which only look alike. The two kinds of component look similar on the surface, but turning one into the other cleanly takes real decisions about variants, states, and structure.",
        ],
      },
      {
        heading: "Why translate design components into code components deliberately?",
        body: [
          "A one-to-one, screen-by-screen build produces duplicated, inconsistent code. Recognizing which pieces are genuinely the same component in different states, versus which only look similar, is what keeps a codebase maintainable as a site grows.",
        ],
      },
      {
        heading: "How this worked on a production homepage",
        body: [
          "On ERTH the design came as an approved file, so the intent behind each component had to be read from the file itself before deciding what should be one reusable component with variants versus two genuinely different ones. That is the practical argument for keeping design and build close, whoever holds the pen in Figma: the person translating a component into code should know why it looks the way it does.",
          "On ERTH the translation was unusual, because the approved design shipped with its own inline styles as the specification. Rather than rewrite a thousand style attributes into a class system and risk drift, the markup was preserved and only what a static page cannot express moved into CSS: hover states, open and closed state, and the desktop and mobile split. The component thinking still applied. It decided which repeated patterns got one rule and which only looked alike.",
        ],
      },
      {
        heading: "Where do design components and code components differ most?",
        body: [
          "State. A design tool shows a component in each state as a separate picture. In code, state is behavior, and it has to live somewhere a browser understands. Three translations on ERTH show the pattern.",
          {
            type: "table",
            head: ["In the prototype", "In the production page"],
            rows: [
              ["Hover attributes interpreted by the prototype's runtime", "Real CSS hover rules"],
              ["Open and closed state expressed by rewriting inline display", "The hidden attribute, aria-expanded and a class, with CSS deciding appearance"],
              ["Desktop or mobile computed from the window width in JavaScript", "A media query at the same breakpoint"],
            ],
          },
          "In each case the look stayed the same and the mechanism changed to one that works without a script running first, and that assistive technology can read.",
        ],
      },
      {
        heading: "What changes when the same design moves to a component framework?",
        body: [
          "After the static build, I rebuilt the ERTH page as a typed Next.js application: 21 section components and a booking dialog with focus management. That rebuild is not yet deployed. The component boundaries follow the page's sections.",
          "The static build and the framework build answer the question differently on purpose. In the static page, shared appearance became shared CSS rules. In the framework version it became shared components. The design did not change between them. How to keep it from changing is covered in [Porting a Static Page to Next.js Without Visual Drift](/blog/porting-a-static-page-to-nextjs-without-visual-drift).",
        ],
      },
      {
        heading: "How do you decide what becomes a component?",
        body: [
          "Look for repeated patterns across screens before building each screen separately.",
          "Keep a component's states (default, hover, disabled, error) as variants of one thing, not separate one-off elements.",
          "Name components consistently between the design file and the codebase, so the two stay easy to cross-reference.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "The goal isn't matching Figma pixel for pixel. It's building a component system that holds together as the site grows past its first version.",
        ],
      },
    ],
    related: [{ label: "ERTH case study", href: "/work/erth" }],
  };
