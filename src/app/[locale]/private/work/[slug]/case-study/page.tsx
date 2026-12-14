import type { Metadata } from "next";
import { ProjectCaseStudyView, projectCaseStudyMetadata } from "@/components/pages/project-case-study";
import { isAuthorizedSession } from "@/lib/confidentiality/auth";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return projectCaseStudyMetadata((await params).slug);
}

/** Session route (see ../../layout.tsx or docs/ARCHITECTURE.md §3): verified on every request. */
export default async function PrivateFullCaseStudyPage({ params }: { params: Params }) {
  const [{ slug }, isAuthorized] = await Promise.all([params, isAuthorizedSession()]);
  return <ProjectCaseStudyView slug={slug} isAuthorized={isAuthorized} />;
}
