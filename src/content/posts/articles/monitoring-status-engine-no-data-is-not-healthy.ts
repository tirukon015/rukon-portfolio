import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "monitoring-status-engine-no-data-is-not-healthy",
  title: "No Data Is Not Healthy: Designing the Status Engine of a Server Monitoring System",
  description:
    "How the Infrastructure Operations Center decides that a server is down: an unknown state for missing data, confirmed failures, slower recovery, grouped incidents and a report that says how sure it is.",
  date: "2027-01-01",
  category: "Building Real Systems",
  tags: ["Monitoring", "Prometheus", "PostgreSQL", "Node.js", "Incident Management", "Server Administration"],
  contentType: "Case Study",
  searchIntent: "informational",
  seoTitle: "Monitoring Status Engine: Why No Data Is Not Healthy",
  relatedProjects: ["infrastructure-operations-center"],
  relatedPosts: [
    "derived-configuration-health-checks",
    "self-hosting-node-postgresql-nginx-systemd-ubuntu",
    "why-system-maintenance-matters-after-deployment",
  ],
  sections: [
    {
      heading: "What does a status engine have to decide?",
      body: [
        "The [Infrastructure Operations Center](/work/infrastructure-operations-center) watches the servers I look after for my employer. Prometheus collects the figures and the Blackbox Exporter probes websites and ports. Neither of them answers the question on the wall display: is this server all right?",
        "That answer comes from a small Node.js process. Every 15 seconds it reads the current figures, decides a state for each check, rolls the checks up into one state per server, and opens or updates incidents in PostgreSQL. Most of the design is about being wrong less often, in both directions.",
        {
          type: "callout",
          label: "The short answer",
          text: "Treat missing data as its own state, never as healthy. Require more than one failed sample before calling something down, and more passing samples before calling it recovered. Group failures that depend on each other, and let a person, not the software, close the incident.",
        },
      ],
    },
    {
      heading: "Why is missing data its own state?",
      body: [
        "A monitoring page that is green because nothing is reporting is worse than no page, because people trust it. So every check returns one of three results: ok, fail or no data. No data becomes the state unknown, and it always carries a reason a person can act on:",
        {
          type: "table",
          head: ["Situation", "What the page says"],
          rows: [
            ["Prometheus itself is unreachable", "Unknown: Prometheus did not answer"],
            ["The last sample is too old", "Unknown: the result is stale, with its age"],
            ["The target has never been scraped", "Unknown: no scrape result yet"],
            ["A backup job has never reported", "Unknown: no backup report has ever been received"],
            ["No check is registered for the server", "Awaiting connection"],
          ],
          caption: "Each kind of silence has its own explanation.",
        },
        "Too old has a definition: three times the check's own interval, with a minimum of 90 seconds. Without that rule, the last good sample of a dead server would keep it green.",
      ],
    },
    {
      heading: "How many failures make an outage?",
      body: [
        "One lost probe is normal on any network. By default a check must fail twice in a row before it counts as critical, and pass three times in a row before it counts as recovered. Recovery is slower on purpose: a service that restarts in a loop passes every now and then.",
        "The detail that is easy to miss is what counts as a second failure. The engine runs every 15 seconds but a check is sampled every 30, so the same sample is read more than once. Counting evaluations would confirm an outage from a single failed probe. Only a sample newer than the last one moves the counters:",
        {
          type: "code",
          lang: "js",
          code: "const fresh = !st.last_sample_at || sample > new Date(st.last_sample_at);\nif (fresh) {\n  n.last_sample_at = sample;\n  if (obs.result === 'fail') { n.consecutive_fail = st.consecutive_fail + 1; n.consecutive_ok = 0; }\n  else { n.consecutive_ok = st.consecutive_ok + 1; n.consecutive_fail = 0; }\n}",
          caption: "Counters move on new samples, not on every evaluation.",
        },
        "In between, the page is honest about it: \"Failing, not yet confirmed (1/2)\" on the way down, and \"Passing again, 1/3 recovery checks passed\" on the way up. In the acceptance run, a simulated HTTP 500 turned its target critical in 28 seconds.",
      ],
    },
    {
      heading: "How do several checks become one state?",
      body: [
        "A server has required checks and optional ones. The worst required check decides the state. An optional check can pull a healthy server down to warning and no further, so a slow extra probe never reports a working server as down.",
        "Two states outrank the checks. A server in a planned maintenance window shows maintenance, and one that nobody has approved for monitoring shows awaiting. Neither opens an incident.",
      ],
    },
    {
      heading: "How do you avoid ten incidents for one fault?",
      body: [
        "When a database server stops, the applications on it fail too. Servers and services are linked in a table with depends on and hosted on relationships, and a recursive query walks up to two steps in both directions before a new incident is opened.",
        {
          type: "list",
          items: [
            "If something this server depends on already has an open incident, the server joins that incident as affected.",
            "If something that depends on this server failed in the last ten minutes, the server joins that incident as a possible origin. The application is often confirmed down a few seconds before the database it needs.",
            "If the same server fails again while its incident is open, the incident is reopened with a note. No second one is made.",
          ],
        },
        "The note written each time ends with the same sentence: this is correlation, not a confirmed cause. Two things failing together is evidence, and the software should not turn it into a conclusion.",
      ],
    },
    {
      heading: "Who decides that an incident is over?",
      body: [
        "When every affected server passes its recovery checks, the incident becomes mitigated. It does not become resolved. Resolving needs a person, a written summary, and a root cause marked confirmed, suspected or unknown. If a check is still failing, the request is refused with a 409, and overriding that has to be explicit.",
        "The incident report follows the same rule. It compares the figures from before the failure with the server's own journal, recent commands, updates and restarts, and it labels its answer known, likely or unknown. A restart command found in the log is known. A server that stopped without shutting down is likely a power cut or a crash. If the agent did not report a reason, the report says so.",
      ],
    },
    {
      heading: "What would I check in any monitoring setup?",
      body: [
        {
          type: "list",
          items: [
            "Stop the collector and look at the dashboard. If anything stays green, missing data is being read as good news.",
            "Fail one probe once. Nobody should be called.",
            "Stop a database and count the incidents.",
            "Ask what watches the monitor. This one runs on a single machine and cannot report its own outage, so an external uptime check is still recommended; that is listed as a limitation on the project page.",
          ],
        },
        "The system runs with Docker Compose behind a Cloudflare Tunnel, the same arrangement as [Neks Cloud](/work/neks-cloud), my own home server project. The [case study](/work/infrastructure-operations-center/case-study) covers the rest: the to-do list per server, updates and terminals from the browser, and access rights.",
      ],
    },
  ],
  related: [
    { label: "Infrastructure Operations Center", href: "/work/infrastructure-operations-center" },
    { label: "Inspection Hub", href: "/work/inspection-hub" },
  ],
};
