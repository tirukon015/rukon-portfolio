import { projects } from "@/content/projects";
import { categories, postExcerpt, sortedPosts } from "@/content/posts";
import { getCategoryMeta } from "@/content/categories";
import { about } from "@/content/about";
import { capabilities, stack } from "@/content/skills";
import { site } from "@/content/site";
import { pageUrl } from "@/lib/seo";

/**
 * /llms.txt: a plain-text map of the site for language models and answer
 * engines (the llmstxt.org convention). It says who this is, what each
 * project is, and where the writing lives, with canonical URLs only.
 *
 * Built from exactly the data every page uses: `projects` and `sortedPosts()`
 * are the public, sanitised projections (no hidden project, no confidential
 * name), so this file can never say more than the pages it points to.
 * Revalidated hourly like the sitemap, so a scheduled article appears on its
 * publication day.
 */
export const revalidate = 3600;
export const dynamic = "force-static";

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

export function GET() {
  const posts = sortedPosts();
  const lines: string[] = [];

  lines.push(`# ${site.name}`, "");
  lines.push(`> ${oneLine(site.metaDescription)}`, "");
  lines.push(oneLine(site.statement), "");
  lines.push(oneLine(about.short[0]), "");
  for (const fact of site.now) lines.push(`- ${fact.label}: ${fact.value}`);
  lines.push(`- Location: ${site.location}`);
  lines.push("");

  lines.push("## Site", "");
  lines.push(`- [Home](${pageUrl("en", "/")}): profile, featured work, capabilities, experience, contact`);
  lines.push(`- [Work](${pageUrl("en", site.workHref)}): every project with role, status and stack`);
  lines.push(`- [Blog](${pageUrl("en", site.blogHref)}): ${posts.length} engineering articles drawn from these projects`);
  lines.push(`- [Résumé](${pageUrl("en", site.cvHref)}): the CV, available on request`);
  lines.push(`- [RSS feed](${pageUrl("en", "/feed.xml")})`);
  lines.push("");

  lines.push("## What Rukon builds", "");
  for (const c of capabilities) lines.push(`- ${c.title}: ${oneLine(c.description)}`);
  lines.push("");

  lines.push("## Technologies, by how much they were used", "");
  for (const s of stack) lines.push(`- ${s.category} (${oneLine(s.note)}): ${s.items.join(", ")}`);
  lines.push("");

  lines.push("## Contact", "");
  lines.push(`- [Contact form](${pageUrl("en", "/")}): on the homepage`);
  lines.push(`- LinkedIn: ${site.links.linkedin}`, `- GitHub: ${site.links.github}`);
  lines.push("");

  lines.push("## Projects", "");
  for (const p of projects) {
    const caseStudy = p.sections.length > 0 ? ` Case study: ${pageUrl("en", `/work/${p.slug}/case-study`)}` : "";
    lines.push(
      `- [${p.name}](${pageUrl("en", `/work/${p.slug}`)}): ${oneLine(p.hrOverview.valueProposition)} Role: ${p.role}. Period: ${p.period}. Stack: ${p.tech.join(", ")}.${caseStudy}`
    );
  }
  lines.push("");

  lines.push("## Writing by topic", "");
  for (const c of categories) {
    const meta = getCategoryMeta(c);
    const count = posts.filter((p) => p.category === c).length;
    if (!meta || !count) continue;
    lines.push(`- [${meta.title}](${pageUrl("en", `/blog/category/${meta.slug}`)}): ${count} articles`);
  }
  lines.push("");

  lines.push("## Recent articles", "");
  for (const p of posts.slice(0, 20)) {
    lines.push(`- [${p.title}](${pageUrl("en", `/blog/${p.slug}`)}): ${oneLine(postExcerpt(p))}`);
  }
  lines.push("");

  lines.push("## Optional", "");
  for (const p of posts.slice(20)) lines.push(`- [${p.title}](${pageUrl("en", `/blog/${p.slug}`)})`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
