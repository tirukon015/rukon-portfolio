import { SiteChrome } from "@/components/layout/site-chrome";
import { NotFoundView } from "@/components/pages/not-found";

export { generateMetadata } from "@/app/[locale]/(site)/not-found";

/** For an address whose first segment is no language: the layouts below did not render, so this brings the header and footer. */
export default function NotFound() {
  return (
    <SiteChrome analytics>
      <NotFoundView />
    </SiteChrome>
  );
}
