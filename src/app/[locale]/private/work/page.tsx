import { WorkIndexView, workIndexMetadata } from "@/components/pages/work-index";
import { isAuthorizedSession } from "@/lib/confidentiality/auth";

export const generateMetadata = workIndexMetadata;

/** Session route (see ../layout.tsx): verified on every request. */
export default async function PrivateWorkIndexPage() {
  return <WorkIndexView isAuthorized={await isAuthorizedSession()} />;
}
