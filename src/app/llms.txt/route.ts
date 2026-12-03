import { projects } from "@/content/projects";
import { categories, postExcerpt, sortedPosts } from "@/content/posts";
import { getCategoryMeta } from "@/content/categories";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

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
  lines.push(`- [Home](${absoluteUrl("/")}): profile, featured work, capabilities, experience, contact`);
  lines.push(`- [Work](${absoluteUrl(site.workHref)}): every project with role, status and stack`);
  lines.push(`- [Blog](${absoluteUrl(site.blogHref)}): ${posts.length} engineering articles drawn from these projects`);
  lines.push(`- [Résumé](${absoluteUrl(site.cvHref)}): the CV, available on request`);
  lines.push(`- [RSS feed](${absoluteUrl("/feed.xml")})`);
  lines.push("");

  lines.push("## Projects", "");
  for (const p of projects) {
    const caseStudy = p.sections.length > 0 ? ` Case study: ${absoluteUrl(`/work/${p.slug}/case-study`)}` : "";
    lines.push(
      `- [${p.name}](${absoluteUrl(`/work/${p.slug}`)}): ${oneLine(p.hrOverview.valueProposition)} Role: ${p.role}. Period: ${p.period}. Stack: ${p.tech.join(", ")}.${caseStudy}`
    );
  }
  lines.push("");

  lines.push("## Writing by topic", "");
  for (const c of categories) {
    const meta = getCategoryMeta(c);
    const count = posts.filter((p) => p.category === c).length;
    if (!meta || !count) continue;
    lines.push(`- [${meta.title}](${absoluteUrl(`/blog/category/${meta.slug}`)}): ${count} articles`);
  }
  lines.push("");

  lines.push("## Recent articles", "");
  for (const p of posts.slice(0, 20)) {
    lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${oneLine(postExcerpt(p))}`);
  }
  lines.push("");

  lines.push("## Optional", "");
  for (const p of posts.slice(20)) lines.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)})`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
