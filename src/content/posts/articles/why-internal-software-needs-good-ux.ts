import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "why-internal-software-needs-good-ux",
    title: "Why Internal Software Needs Good UX",
    description:
      "Internal tools get less design attention than public products, even though the people using them have no choice but to use them.",
    date: "2026-08-21",
    updated: "2026-12-08",
    category: "UI/UX & Product",
    tags: ["UI/UX", "Software Engineering", "Admin Systems"],
    contentType: "Experience-led",
    searchIntent: "informational",
    relatedProjects: ["rpoms"],
    relatedPosts: ["how-admin-panels-help-manage-operational-data"],
    sections: [
      {
        heading: "What does good UX mean for internal software?",
        body: [
          "Good UX for internal software means applying the same care to the tools staff use all day (clear layout, sensible defaults, errors that say what happened) as a company would apply to a public product. The measure is whether the work gets done correctly with less effort, not how the screen looks.",
        ],
      },
      {
        heading: "Why does internal software need good UX?",
        body: [
          "Internal software users can't switch to a competitor if the tool is confusing. That's usually treated as a reason to under-invest in its design, when it should be the opposite: they'll be in it every day, so friction compounds fast.",
        ],
      },
      {
        heading: "How this works in RPOMS",
        body: [
          "Each admin screen in RPOMS is scoped to one specific job on the floor (packing, delivery, registry) instead of being one generic form, because the people using it are doing that one job repeatedly, and the interface should match the task, not a database schema.",
          "Scanning stations answer every scan with a sound for success, duplicate and error, so an operator can keep their eyes on the router and the scanner instead of checking the screen after each one.",
        ],
      },
      {
        heading: "Design for hands and eyes that are already busy",
        body: [
          "On a scanning station the operator is holding a router and a scanner. Looking up at a screen after every scan is the slow part. RPOMS has audio feedback across six scanning modules: Intake, Acceptance, Refining, Packing, Delivery Loading and Dispatch. An accepted unit gets one sound, and a rejected, unassigned or duplicate serial gets a different one. The sound is synthesised in the browser, so it does not wait on the network.",
          "Building a screen around a scanner has its own traps, described in [Building a Web Screen Around a Barcode Scanner](/blog/barcode-scanner-web-app-scan-paste-and-beep).",
        ],
      },
      {
        heading: "Make the wrong thing hard and the deliberate thing possible",
        body: [
          "A packing box will not close around a serial that is unknown, not accepted or already in another box, unless the close is forced deliberately. A delivery cannot be saved until the scanned load matches the quantity it was raised for. A box closed short of its capacity says so on the list. None of these block a supervisor who has a real reason. They stop the accident and leave a trace of the exception.",
        ],
      },
      {
        heading: "Say what is wrong and where to fix it",
        body: [
          {
            type: "list",
            items: [
              "Configuration problems are flagged on a strip in each affected module and in a Needs attention list with the fix beside it.",
              "A serial that no rule recognises is kept, flagged and shown at the top of the list, not silently dropped.",
              "When a label is sent to the printer and the answer is lost, the status is shown as unknown and never as not saved.",
              "Where a fallback would be dishonest, the screen gets a distinct could-not-read value instead of an empty result that looks like zero.",
            ],
          },
          "The common thread is that the software never guesses in a way that hides a problem from the person who could fix it.",
        ],
      },
      {
        heading: "Where the internal UX is still unfinished",
        body: [
          "Only the dashboard is translated. The admin panel is English-only, and the daily report form is one very large component. Internal tools earn the same honesty about their gaps as public ones.",
        ],
      },
      {
        heading: "What does good internal UX look like in practice?",
        body: [
          "Design each screen around the task someone is actually doing, not around the underlying data structure.",
          "Surface errors at the moment they happen, in language the user understands, not as a generic failure message.",
          "Watch how the tool is actually used day to day. Real usage reveals friction a spec never will.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "Good UX in internal tools isn't a nice-to-have. It's the difference between a tool people fight and one they don't think about.",
        ],
      },
    ],
    related: [{ label: "RPOMS case study", href: "/work/rpoms" }],
  };
