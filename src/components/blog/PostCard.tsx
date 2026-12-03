import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/data/types";
import { formatDate } from "@/lib/format";

const categoryLabel: Record<string, string> = {
  buyer: "Buyer",
  seller: "Seller",
  homeowner: "Homeowner",
  market: "Market",
};

export function PostCard({ post, excerpt = true }: { post: Post; excerpt?: boolean }) {
  return (
    <article data-post-card className="flex h-full flex-col bg-white shadow-card">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[290/200] overflow-hidden">
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[20px] leading-tight tracking-[0.03em] text-primary">
          <Link href={`/blog/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <p className="display mt-2 text-[11px] tracking-[0.1em] text-ink/60">
          {categoryLabel[post.category]}
          <br />
          {formatDate(post.publishedAt)}
        </p>
        {excerpt ? <p className="mt-3 flex-1 font-body text-[14px] leading-6 text-ink/80">{post.excerpt}</p> : null}
      </div>
      {excerpt ? (
        <Link
          href={`/blog/${post.slug}`}
          className="display block bg-primary py-2.5 text-center text-[16px] tracking-[0.08em] text-white hover:bg-accent hover:text-ink"
        >
          Read the post
        </Link>
      ) : null}
    </article>
  );
}
