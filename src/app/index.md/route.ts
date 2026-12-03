import { homepageMarkdown } from "@/lib/site-markdown";
import { absoluteUrl } from "@/lib/seo";

/**
 * /index.md: the homepage as Markdown, for tools that read text better than
 * HTML. Same content, same public projections; see `lib/site-markdown.ts`.
 * Points at the homepage as its canonical so it is never indexed in its place.
 */
export const revalidate = 3600;
export const dynamic = "force-static";

export function GET() {
  return new Response(homepageMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Link: `<${absoluteUrl("/")}>; rel="canonical"`,
    },
  });
}
