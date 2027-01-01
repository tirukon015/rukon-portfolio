import { ArrowRight } from "lucide-react";
import { Link } from "@/components/ui/link";
import { postExcerpt } from "@/content/posts";
import type { BlogPost } from "@/content/posts/types";

/**
 * Articles as compact rows: related reading, and the writing from a project.
 *
 * Only the title is the link, so its text says where it goes; the link's
 * `after` layer covers the row, which keeps the whole row clickable.
 */
export function PostLinks({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      {posts.map((post) => (
        <div
          key={post.slug}
          className="group relative flex items-center justify-between gap-4 border-b border-border pb-6 last:border-b-0 last:pb-0"
        >
          <div>
            <h3 className="text-base font-medium text-text">
              <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                {post.title}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-text-muted">{postExcerpt(post)}</p>
          </div>
          <ArrowRight
            size={16}
            className="shrink-0 text-text-faint transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      ))}
    </div>
  );
}
