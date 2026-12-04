import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostView } from "@/components/blog/PostView";
import { getPost, getPosts } from "@/data";
import { atLeastOne } from "@/lib/static-params";

export async function generateStaticParams() {
  return atLeastOne((await getPosts()).map((p) => ({ slug: p.slug })), { slug: "none" });
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt, openGraph: { images: [{ url: post.cover.src }] } };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
