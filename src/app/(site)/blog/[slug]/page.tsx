import type { Metadata } from "next";
import { BlogArticleView, blogArticleMetadata, blogArticleStaticParams } from "@/components/pages/blog-article";

/**
 * Articles are released on an editorial schedule (see `publishedPosts`), so
 * this route is regenerated hourly to pick up an article on its publication day.
 */
export const revalidate = 3600;

export const generateStaticParams = blogArticleStaticParams;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return blogArticleMetadata((await params).slug);
}

/** Public route: no session is read, so this page is prerendered. */
export default async function BlogPostPage({ params }: { params: Params }) {
  return <BlogArticleView slug={(await params).slug} isAuthorized={false} />;
}
