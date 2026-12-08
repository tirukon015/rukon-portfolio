import type { Metadata } from "next";
import { ProjectOverviewView, projectOverviewMetadata, projectOverviewStaticParams } from "@/components/pages/project-overview";

/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route is regenerated hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

export const generateStaticParams = projectOverviewStaticParams;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return projectOverviewMetadata((await params).slug);
}

/** Public route: no session is read, so this page is prerendered. */
export default async function ProjectOverviewPage({ params }: { params: Params }) {
  return <ProjectOverviewView slug={(await params).slug} isAuthorized={false} />;
}
