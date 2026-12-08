import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "why-developers-should-understand-the-physical-process",
    title: "Why Software Developers Should Understand the Physical Process",
    description:
      "Building software for a real operation goes better when the developer understands the physical process it supports, not just the data model.",
    date: "2026-07-07",
    updated: "2026-12-08",
    category: "Building Real Systems",
    tags: ["IT Systems", "Operations", "Software Engineering"],
    contentType: "Experience-led",
    searchIntent: "informational",
    relatedProjects: ["rpoms"],
    relatedPosts: ["what-is-a-production-management-system", "why-internal-software-needs-good-ux"],
    sections: [
      {
        heading: "What does understanding the physical process mean for a developer?",
        body: [
          "Understanding the physical process means knowing what actually happens on the floor the software serves: who does which step, in what order, and what they do when something does not fit. It is the difference between building from a spec someone else wrote about a process and building while directly involved in it.",
        ],
      },
      {
        heading: "Why should software developers understand the physical process?",
        body: [
          "A spec describes a process. It rarely captures the exceptions: what happens when a box is one unit short, what happens when two people are on the same station on different shifts. Those exceptions are exactly what breaks software that was designed from a document instead of the floor.",
        ],
      },
      {
        heading: "How this works in RPOMS",
        body: [
          "I work as IT Systems & Operations Lead on RPOMS, which puts me on both sides: I write the software, and I'm involved in the operational process it supports. Rules like never letting a packer be recorded as a router's acceptor came directly from knowing those are different jobs on the floor, not from a requirements document.",
          "One example from November 2026: a router accepted on one day and retired later must draw from stock once, not twice. The release of 27 November counts only approved retirements, on their approval day, which is a rule that only makes sense once you have watched the floor handle a retired unit.",
        ],
      },
      {
        heading: "Which rules only come from the floor?",
        body: [
          "The rules that only come from the floor are the ones an operation already follows without calling them rules. These are all in RPOMS today, and none of them would have appeared in a requirements document.",
          {
            type: "list",
            items: [
              "Packaging boxes are not counted with a ceiling function. It is one box per ten packaged units, plus one more once the remainder reaches seven, because a box near enough to full has already been opened and sent, while a smaller remainder will be finished by the next day's work and would otherwise be counted twice. See [When Two Days Fill One Box](/blog/counting-shared-packaging-consumption-across-days).",
              "The business day is Malaysian, not the server's. A deployed server keeps UTC and would not turn the day over until eight in the morning locally, long enough for early packing to file itself under the previous day.",
              "Box stock started mid-operation, with thousands of routers already packed. Counting them would have produced a deficit no correct booking-in could explain, so box stock starts from an opening figure on a fixed date and only later packing is counted.",
              "Cleaning is recorded as a daily count per person and nothing finer, because that is how the floor measures it. There is no per-serial cleaning state, and the system does not pretend there is.",
              "The customer already expects the delivery paperwork in a particular format, so the Delivery Order is filled into the office's own Word document instead of being redesigned.",
              "A technician scanning routers cannot keep looking up at a screen, so every scan answers with a sound.",
            ],
          },
        ],
      },
      {
        heading: "Why is a refurbishment line harder to specify than it looks?",
        body: [
          "Units arrive in unknown condition and unpredictable quantities, and each one carries a serial number the system does not get to choose. Some fail a later test and go back for rework. RPOMS models that loop directly: a router sent into rework keeps its original intake serial, batch origin and test notes while it starts a second pass, so the history survives the repeat.",
          "A specification written from a flowchart shows one path through the line. The floor has several, and the software has to hold all of them without losing track of which unit is which.",
        ],
      },
      {
        heading: "What does the developer gain by being close to the work?",
        body: [
          "Mostly, the ability to tell a real requirement from a habit. When the same person writes the software and works with the line it supports, a question that would take a meeting takes a minute at the bench. It also changes what gets tested: the cases worth writing are the ones seen going wrong, not the ones a template suggests. The broader case for this is in [What Is a Production Management System?](/blog/what-is-a-production-management-system).",
        ],
      },
      {
        heading: "How can a developer learn the process?",
        body: [
          "Ask what happens in the edge cases before writing the happy path.",
          "Spend time with the people actually doing the process, if you can, rather than only with whoever wrote the requirements.",
          "Treat exceptions the operation has already dealt with informally as real requirements, not as noise.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "Understanding the physical process doesn't replace good engineering. It's what tells you which engineering decisions actually matter.",
        ],
      },
    ],
    related: [
      { label: "RPOMS case study", href: "/work/rpoms" },
      { label: "My experience at Blue Bee Technologies", href: "/#experience" },
    ],
  };
