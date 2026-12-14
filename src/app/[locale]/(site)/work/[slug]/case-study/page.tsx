import type { Metadata } from "next";
import { ProjectCaseStudyView, projectCaseStudyMetadata, projectCaseStudyStaticParams } from "@/components/pages/project-case-study";

/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route is regenerated hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

export const generateStaticParams = projectCaseStudyStaticParams;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return projectCaseStudyMetadata((await params).slug);
}

/** Public route: no session is read, so this page is prerendered. */
export default async function FullCaseStudyPage({ params }: { params: Params }) {
  return <ProjectCaseStudyView slug={(await params).slug} isAuthorized={false} />;
}
