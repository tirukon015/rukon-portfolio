import "server-only";
import { projects, experiments, getProjectsByTier, type Project } from "@/content/projects";
import { postExcerpt, sortedPosts } from "@/content/posts";
import { about } from "@/content/about";
import { capabilities } from "@/content/skills";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { site, footer } from "@/content/site";
import { pageUrl } from "@/lib/seo";

/**
 * Plain-text views of the site for language models: `/llms-full.txt` (every
 * project written out in full, every article listed) and `/index.md` (the
 * homepage as Markdown).
 *
 * Both are built from the same public, sanitised projections the pages use
 * (`projects`, `experience`, `sortedPosts()`): no hidden project, no
 * confidential name, nothing a visitor cannot already read on the site.
 * Nothing here is written by hand, so neither file can drift from the pages.
 */

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

const STATE_LABEL = {
  implemented: "Implemented",
  available: "Built, not live",
  "not-connected": "Not connected",
} as const;

function projectUrl(p: Project) {
  return pageUrl("en", `/work/${p.slug}`);
}

function contactLines(): string[] {
  return [
    `- Email: ${site.email}`,
    `- Contact form: ${pageUrl("en", "/#contact")}`,
    ...footer.social.filter((l) => !l.href.startsWith("mailto:")).map((l) => `- ${l.label}: ${l.href}`),
    `- Résumé (on request): ${pageUrl("en", site.cvHref)}`,
  ];
}

/** One project, written out: what the overview and case-study pages say. */
function projectFull(p: Project): string[] {
  const out: string[] = [];
  out.push(`## ${p.name}`, "");
  if (p.fullName && p.fullName !== p.name) out.push(`*${oneLine(p.fullName)}*`, "");
  out.push(`- URL: ${projectUrl(p)}`);
  if (p.sections.length > 0) out.push(`- Case study: ${pageUrl("en", `/work/${p.slug}/case-study`)}`);
  out.push(`- Role: ${p.role}`, `- Period: ${p.period}`, `- Category: ${p.categories.join(", ")}`);
  out.push(`- Stack: ${p.tech.join(", ")}`, "");
  out.push(oneLine(p.summary), "");

  if (p.highlights.length > 0) {
    out.push("### Highlights", "");
    for (const h of p.highlights) out.push(`- ${oneLine(h)}`);
    out.push("");
  }
  if (p.status && p.status.length > 0) {
    out.push("### Status", "");
    for (const s of p.status) out.push(`- ${s.label}: ${STATE_LABEL[s.state]}. ${oneLine(s.detail)}`);
    out.push("");
  }
  for (const section of p.sections) {
    out.push(`### ${section.heading}`, "");
    for (const paragraph of section.body) out.push(oneLine(paragraph), "");
    if (section.note) out.push(`> ${oneLine(section.note)}`, "");
  }
  if (p.limitations && p.limitations.length > 0) {
    out.push("### Limitations", "");
    for (const l of p.limitations) out.push(`- ${oneLine(l)}`);
    out.push("");
  }
  if (p.roadmap && p.roadmap.length > 0) {
    out.push("### Roadmap", "");
    for (const r of p.roadmap) out.push(`- ${oneLine(r)}`);
    out.push("");
  }
  return out;
}

/** `/llms-full.txt`: the long form of `/llms.txt`. */
export function llmsFullText(): string {
  const posts = sortedPosts();
  const lines: string[] = [];

  lines.push(`# ${site.name}`, "");
  lines.push(`> ${oneLine(site.metaDescription)}`, "");
  lines.push(oneLine(site.statement), "");
  for (const paragraph of about.short) lines.push(oneLine(paragraph), "");
  for (const fact of site.now) lines.push(`- ${fact.label}: ${fact.value}`);
  lines.push(`- Location: ${site.location}`, "");
  lines.push(`Shorter index: ${pageUrl("en", "/llms.txt")}. Homepage as Markdown: ${pageUrl("en", "/index.md")}.`, "");

  lines.push("# Contact", "", ...contactLines(), "");

  lines.push("# Experience", "");
  for (const e of experience) {
    lines.push(`## ${e.role}`, "", `${e.org}, ${e.location}. ${e.period}.`, "", oneLine(e.summary), "");
    for (const b of e.bullets) lines.push(`- ${oneLine(b)}`);
    lines.push("");
  }

  lines.push("# Education", "");
  for (const e of education) {
    lines.push(`- ${e.degree}, ${e.institution} (${e.period}, ${e.status}). ${oneLine(e.description)}`);
  }
  lines.push("");

  lines.push("# Projects", "");
  for (const p of projects) lines.push(...projectFull(p));
  if (experiments.length > 0) {
    lines.push("## Experiments and personal tools", "", "Smaller things built for my own use. Not production systems.", "");
    for (const e of experiments) lines.push(`- **${e.name}**${e.meta ? ` (${e.meta})` : ""}: ${e.summary ?? ""}`);
    lines.push("");
  }

  lines.push(`# Articles (${posts.length})`, "");
  for (const p of posts) {
    lines.push(
      `- [${p.title}](${pageUrl("en", `/blog/${p.slug}`)}) (${p.date}, ${p.category}): ${oneLine(postExcerpt(p))}`
    );
  }
  lines.push("");

  return lines.join("\n");
}

/** `/index.md`: the homepage, section by section, as Markdown. */
export function homepageMarkdown(): string {
  const posts = sortedPosts();
  const lines: string[] = [];

  lines.push(`# ${site.name}`, "");
  lines.push(`**${site.role}**. ${site.location}.`, "");
  lines.push(`## ${site.headline}`, "");
  lines.push(oneLine(site.statement), "");
  for (const fact of site.now) {
    lines.push(`- ${fact.label}: ${fact.href ? `[${fact.value}](${pageUrl("en", fact.href)})` : fact.value}`);
  }
  lines.push("");

  lines.push("## Selected work", "");
  for (const tier of ["flagship", "featured", "secondary"] as const) {
    for (const p of getProjectsByTier(tier)) {
      lines.push(`### [${p.name}](${projectUrl(p)})`, "");
      lines.push(oneLine(p.tagline), "");
      lines.push(`${p.role}. ${p.period}. ${p.tech.join(", ")}.`, "");
    }
  }
  lines.push(`[All projects](${pageUrl("en", site.workHref)})`, "");

  lines.push("## What I build", "");
  for (const c of capabilities) lines.push(`- **${c.title}.** ${oneLine(c.description)}`);
  lines.push("");

  lines.push("## Experience", "");
  for (const e of experience) {
    lines.push(`### ${e.role}`, "", `${e.org}, ${e.location}. ${e.period}.`, "", oneLine(e.summary), "");
  }

  lines.push("## About", "");
  for (const paragraph of about.short) lines.push(oneLine(paragraph), "");
  for (const fact of about.facts) lines.push(`- ${fact.label}: ${fact.value}`);
  lines.push("");

  lines.push("## Latest writing", "");
  for (const p of posts.slice(0, 6)) {
    lines.push(`- [${p.title}](${pageUrl("en", `/blog/${p.slug}`)}) (${p.date}): ${oneLine(postExcerpt(p))}`);
  }
  lines.push("", `[All ${posts.length} articles](${pageUrl("en", site.blogHref)})`, "");

  lines.push("## Contact", "", ...contactLines(), "");

  lines.push("## For AI tools", "");
  lines.push(`- [llms.txt](${pageUrl("en", "/llms.txt")})`, `- [llms-full.txt](${pageUrl("en", "/llms-full.txt")})`, `- [RSS](${pageUrl("en", "/feed.xml")})`, "");

  return lines.join("\n");
}
