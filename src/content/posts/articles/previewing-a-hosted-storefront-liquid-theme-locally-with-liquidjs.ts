import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "previewing-a-hosted-storefront-liquid-theme-locally-with-liquidjs",
  title: "Previewing a Hosted Storefront's Liquid Theme Locally With LiquidJS",
  description:
    "A hosted shop platform gave me a theme export and an upload button, and nothing in between. How a 330-line Express and LiquidJS server stood in for the platform, what it had to fake, and the bug that was the preview's fault, not the theme's.",
  date: "2026-12-03",
  category: "UI/UX & Product",
  tags: ["Liquid", "LiquidJS", "E-commerce", "Theme Development", "Express", "Frontend"],
  contentType: "Problem/Solution",
  searchIntent: "problem-aware",
  seoTitle: "Preview a Hosted Shop's Liquid Theme Locally With LiquidJS",
  relatedProjects: ["commerce-operations-hub"],
  relatedPosts: [
    "porting-a-static-page-to-nextjs-without-visual-drift",
    "verifying-a-static-site-you-built-by-hand",
    "structured-data-for-a-local-recycling-business",
    "seekable-on-demand-video-transcoding-fixed-segment-grid",
  ],
  sections: [
    {
      heading: "The problem: a theme you can only see after uploading it",
      body: [
        "My employer's online shop runs on a hosted commerce platform. Its themes are written in Liquid, the same template language Shopify uses, but with the platform's own tags, filters and objects. I was asked to redesign one part of the storefront: the footer, which had to carry a trust bar, five columns of links, payment marks, sales channels and a legal row, and still collapse properly on a phone.",
        "The platform's workflow for a theme change is: export the theme as a zip, edit it, zip it again, upload it, and look. There is no local development server and no command-line tool. For a footer that needed dozens of small adjustments at four breakpoints, a loop measured in minutes per change was not workable, and every upload was a change to the live theme library of a shop that takes real orders.",
        "So before touching the design I built the missing piece: a local server that renders the exported theme well enough to work on one section with confidence.",
      ],
    },
    {
      heading: "Standing in for the platform with LiquidJS",
      body: [
        "[LiquidJS](https://liquidjs.com) is a JavaScript implementation of Liquid. It handles the standard language, and it lets you register your own tags and filters, which is exactly what a platform dialect needs. The server is Express plus one LiquidJS engine pointed at the exported theme's folders:",
        {
          type: "code",
          lang: "js",
          code: `const engine = new Liquid({
  root: [THEME_DIR, "layout", "sections", "snippets", "templates"].map((d) => path.join(THEME_DIR, d)),
  extname: ".liquid",
  strictVariables: false,
  strictFilters: false,
});`,
          caption: "Non-strict on purpose: an object the preview does not supply renders as empty instead of stopping the page.",
        },
        "Turning strictness off is the decision that made the project small. A real theme references hundreds of platform objects. With strict mode on, every one of them has to exist before the first page renders. With it off, the page renders immediately with holes in it, and I only had to fill the holes that mattered for the footer.",
      ],
    },
    {
      heading: "What did the platform do that the theme files do not say?",
      body: [
        "A theme export is only half of a storefront. The other half is behaviour the platform supplies at render time, and each piece showed up as something broken in the first preview. In the end the stand-ins fell into four groups:",
        {
          type: "table",
          head: ["Platform feature", "What the preview does"],
          rows: [
            ["App and security tags that inject platform markup", "Registered as custom tags that print nothing, or a placeholder token"],
            ["The `schema` block at the end of each section file", "Stripped before rendering: it is editor configuration, not markup"],
            ["The `section` tag", "Reads the section's file and renders it with that section's saved settings and blocks from the theme's settings file"],
            ["Asset, stylesheet, script and colour filters", "Small functions: asset URLs map to a static folder, the colour filter does the hex arithmetic the theme's CSS variables rely on"],
            ["Translations", "The filter returns the key unchanged"],
            ["Shop, menus and payment types", "A short hand-written context object with the same shape"],
          ],
          caption: "Everything the local server fakes. It is a short list because only the footer had to be right.",
        },
        "The settings file deserves a note. The platform's theme editor saves every choice a merchant makes (colours, which links are shown, the order of blocks) into one JSON file inside the theme. The preview re-reads that file on every section render, so editing a setting by hand and refreshing the browser behaves like changing it in the editor.",
      ],
    },
    {
      heading: "The white gap that was not a bug in the theme",
      body: [
        "The first full-page preview showed the new footer floating at the bottom of the screen under a large empty white area. It looked like a layout bug in the footer CSS.",
        "It was the preview. The theme's homepage template contains almost nothing except one output tag, which the platform fills with the sections the merchant has arranged in the editor. My server did not know that, so `<main>` was empty. The theme's body is a grid whose middle row takes all the free space, and the footer is aligned to the end of its row, so an empty page pinned the footer to the bottom with nothing above it.",
        "The fix was to implement what the platform does: read the ordered list of section ids from the settings file, look up each one's type, render the matching section file with its own settings, and join the results.",
        {
          type: "code",
          lang: "js",
          code: `for (const id of cfg.content_for_index || []) {
  const sec = cfg.sections[id];
  if (!sec || sec.disabled) continue;
  const file = path.join(THEME_DIR, \`sections/\${sec.type}.liquid\`);
  const clean = fs.readFileSync(file, "utf8").replace(/\\{% schema %\\}[\\s\\S]*?\\{% endschema %\\}/g, "");
  try {
    out.push(await engine.parseAndRender(clean, { ...baseContext, section: { id, ...sectionSettings(sec) } }));
  } catch (err) {
    out.push(\`<!-- preview: section \${id} (\${sec.type}) failed to render -->\`);
  }
}`,
          caption: "Rendering the homepage's sections the way the platform does, trimmed and lightly simplified. One failing section leaves a comment and the rest of the page still renders.",
        },
        "With six real sections above it, the footer sat where it does on the live shop. The lesson was specific and worth keeping: when a preview is an imitation, a visual bug has two possible owners, and I should rule out the imitation first.",
      ],
    },
    {
      heading: "A footer-only file for sign-off",
      body: [
        "The people approving the footer did not need a local server. They needed something they could open on a phone. A second small module takes any rendered page, cuts out the footer's markup and its style block, inlines the stylesheet, and optionally fetches every remote image and embeds it as a data URI. The result is one self-contained HTML file with only the footer in it, which can be sent as an attachment and looks the same offline.",
        "The live route and the exported file share that one function, so what was reviewed is what the theme renders.",
      ],
    },
    {
      heading: "Working inside the platform's limits",
      body: [
        "Two constraints came from the platform and shaped the footer more than the design did.",
        "The platform's Liquid has no way to ask whether a page exists. A footer link to a help page that has not been published yet is a dead link on a live shop. The first version of the footer handled that by putting each such link behind a checkbox in the theme editor, off by default, so a link appeared only once someone had confirmed the page was published. The footer was reworked into its current layout a few days later and those toggles went with the old one.",
        "The shop's logo is served from a host that can refuse hot-linked images. The image tag carries a fallback: if loading fails, it swaps to a copy embedded in the theme.",
        "The footer also outputs structured data for the shop. It includes only facts I could confirm (name, address, contact, channels). Ratings, opening hours and a price range are left out, with a comment in the template saying so, because structured data that a search engine can catch out is worse than none.",
      ],
    },
    {
      heading: "What this is and is not",
      body: [
        {
          type: "list",
          items: [
            "It is one redesigned section and its stylesheet inside a vendor theme. Everything else in the theme is the vendor's code, unchanged.",
            "The preview is an approximation. Product, collection and cart pages render with placeholder content; only the layout and the footer are trustworthy.",
            "There are no automated tests. Verification was by eye at each breakpoint and a final check on the platform itself, which remains the only real test.",
            "The platform's own scripts do not exist locally, so anything they drive (the cart, the currency picker) is inert in the preview.",
            "The theme and the shop are my employer's, so the repository is private and nothing here names the shop.",
          ],
        },
        "The same shop is the subject of a larger piece of design-stage work, a prototype of the operations side that would sit behind a storefront like this one: [Commerce Operations Hub](/work/commerce-operations-hub).",
      ],
    },
  ],
  related: [{ label: "Commerce Operations Hub (prototype)", href: "/work/commerce-operations-hub" }],
};
