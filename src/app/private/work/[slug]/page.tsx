import type { Metadata } from "next";
import { ProjectOverviewView, projectOverviewMetadata } from "@/components/pages/project-overview";
import { isAuthorizedSession } from "@/lib/confidentiality/auth";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return projectOverviewMetadata((await params).slug);
}

/** Session route (see ../../layout.tsx or docs/ARCHITECTURE.md §3): verified on every request. */
export default async function PrivateProjectOverviewPage({ params }: { params: Params }) {
  const [{ slug }, isAuthorized] = await Promise.all([params, isAuthorizedSession()]);
  return <ProjectOverviewView slug={slug} isAuthorized={isAuthorized} />;
}
