import type { Post } from "@/data/types";
import { PostCard } from "./PostCard";

// Model recipe: post cards about 290 wide in rows of up to four; a short row centres instead of leaving empty cells.
export function PostGrid({ posts, excerpt = true }: { posts: Post[]; excerpt?: boolean }) {
  return (
    <div data-post-grid className="flex flex-wrap justify-center gap-6">
      {posts.map((p) => (
        <div key={p.slug} className="w-full sm:w-[calc(50%-12px)] lg:w-[290px]">
          <PostCard post={p} excerpt={excerpt} />
        </div>
      ))}
    </div>
  );
}
