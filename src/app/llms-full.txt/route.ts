import { llmsFullText } from "@/lib/site-markdown";

/**
 * /llms-full.txt: the long form of /llms.txt. Every public project written
 * out in full (summary, status, case-study text, limitations) and every
 * published article listed with its description. Built from the same public
 * projections as the pages; see `lib/site-markdown.ts`. Revalidated hourly so
 * a scheduled article appears on its publication day.
 */
export const revalidate = 3600;
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullText(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
