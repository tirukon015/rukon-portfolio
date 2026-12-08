import type { BlogPost } from "../types";

export const post: BlogPost = {
    slug: "reporting-from-operational-data",
    title: "Reporting From Operational Data",
    description:
      "What makes operational reporting actually useful for decisions, instead of just being a record of what happened.",
    date: "2026-08-24",
    updated: "2026-12-08",
    category: "Building Real Systems",
    tags: ["Data", "Reporting", "Operations"],
    contentType: "Technical Guide",
    searchIntent: "informational",
    relatedProjects: ["rpoms"],
    relatedPosts: ["what-is-a-production-management-system", "how-admin-panels-help-manage-operational-data", "replacing-dashboard-polling-with-server-sent-events"],
    sections: [
      {
        heading: "What is reporting from operational data?",
        body: [
          "Operational reporting turns the data a system collects (production counts, stock levels, workforce output) into something someone can actually use to make a decision. The report is built from the same records the operation runs on, not from a separate sheet filled in afterwards.",
        ],
      },
      {
        heading: "Why build reports from the operational data itself?",
        body: [
          "A report that's just a data dump isn't useful. Useful reporting answers a specific question: are we ahead of or behind target, is this week different from last week, is one part of the process slower than the rest.",
        ],
      },
      {
        heading: "How this works in RPOMS",
        body: [
          "RPOMS's dashboard compares each day against yesterday, a 7-day average, or a custom range, and tracks batch progress against target, because those are the comparisons that actually inform a decision on the floor, not just the raw daily numbers on their own.",
          "Two November 2026 releases tightened this. Open dashboards now refresh over Server-Sent Events as soon as a Daily Report is saved, instead of polling, and the Dashboard can be downloaded as a PDF or PNG snapshot of exactly what is on screen, so the shared report and the live view cannot disagree.",
        ],
      },
      {
        heading: "Which comparisons does an operations dashboard need?",
        body: [
          "The RPOMS dashboard answers one question, how today went, and it does so with comparisons: the day's four figures against yesterday, a seven-day average, last week, this month or a custom range. A comparison supports a decision and a raw count does not. Why yesterday alone is a weak baseline is the subject of [Yesterday Is Not Enough](/blog/comparison-baselines-for-an-operations-dashboard).",
          "Next to those sit batch progress, today's workforce output against each person's target, and a trend. Each one exists because someone on the floor asks that question daily.",
        ],
      },
      {
        heading: "How does a batch target carry across days?",
        body: [
          "The line works in batches, each with a target, and a batch takes more than a day. Batch and target carry over from the previous report, and Completed is the batch so far plus today's packaging. Progress is therefore continuous, and nobody re-enters yesterday's total to keep the bar moving.",
        ],
      },
      {
        heading: "Why can't the report and the stock figure disagree?",
        body: [
          "Because they are the same entry. The day's figures are entered once, and saving updates the dashboard and deducts stock in the same step: routers by accepted plus retired, chargers and cables by packaging. Stock itself is derived when it is read, so editing or deleting a report cannot leave a stale figure behind. See [Stock You Never Store](/blog/derived-inventory-from-a-ledger-not-a-stored-balance).",
          "Small input decisions matter as much as the model. An empty field and a zero are different statements about the day, which is the point of [Blank Is Not Zero](/blog/blank-is-not-zero-production-report-inputs).",
        ],
      },
      {
        heading: "Which day does a report belong to?",
        body: [
          "The business day is resolved in Asia/Kuala_Lumpur, not from the server clock. A deployed server keeps UTC, which would not turn the day over until eight in the morning locally, long enough for early packing to file itself under the previous day. The full account is in [The Business Day Is Not the Server Day](/blog/the-business-day-is-not-the-server-day).",
        ],
      },
      {
        heading: "What makes a report useful for a decision?",
        body: [
          "Design reports around the decisions they need to support, not around whatever fields happen to be in the database.",
          "Comparisons (against a target, a prior period, an average) are usually more useful than a single raw number.",
          "Keep reporting close to the data it summarizes, so a number that looks wrong can be traced back to its source.",
        ],
      },
      {
        heading: "Conclusion",
        body: [
          "Reporting is only as useful as the decisions it enables. That's the test worth designing around.",
        ],
      },
    ],
    related: [{ label: "RPOMS case study", href: "/work/rpoms" }],
  };
