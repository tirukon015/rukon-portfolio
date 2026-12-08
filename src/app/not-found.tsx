import NotFound, { metadata } from "@/app/(site)/not-found";
import { SiteChrome } from "@/components/layout/site-chrome";

export { metadata };

/**
 * The 404 for a URL that matches no route. It renders inside the root layout
 * only, outside both route trees' layouts, so it brings the header and footer
 * itself. A page that calls notFound() uses its own tree's not-found file.
 */
export default function RootNotFound() {
  return (
    <SiteChrome analytics>
      <NotFound />
    </SiteChrome>
  );
}
