import { WorkIndexView, workIndexMetadata } from "@/components/pages/work-index";

/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route is regenerated hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

export const generateMetadata = workIndexMetadata;

/** Public route: no session is read, so this page is prerendered. */
export default function WorkIndexPage() {
  return <WorkIndexView isAuthorized={false} />;
}
