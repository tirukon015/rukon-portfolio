import type { Metadata } from "next";
import { BlogArticleView, blogArticleMetadata } from "@/components/pages/blog-article";
import { isAuthorizedSession } from "@/lib/confidentiality/auth";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return blogArticleMetadata((await params).slug);
}

/** Session route (see ../../layout.tsx or docs/ARCHITECTURE.md §3): verified on every request. */
export default async function PrivateBlogPostPage({ params }: { params: Params }) {
  const [{ slug }, isAuthorized] = await Promise.all([params, isAuthorizedSession()]);
  return <BlogArticleView slug={slug} isAuthorized={isAuthorized} />;
}
