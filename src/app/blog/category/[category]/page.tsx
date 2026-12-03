import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getPosts } from "@/data";
import type { PostCategory } from "@/data/types";

const categories: Record<PostCategory, string> = {
  buyer: "Home buyer topics",
  seller: "Home seller topics",
  homeowner: "Homeowner topics",
  market: "Market topics",
};

export async function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata(props: PageProps<"/blog/category/[category]">): Promise<Metadata> {
  const { category } = await props.params;
  const label = categories[category as PostCategory];
  return { title: label ?? "Blog" };
}

export default async function CategoryPage(props: PageProps<"/blog/category/[category]">) {
  const { category } = await props.params;
  const label = categories[category as PostCategory];
  if (!label) notFound();
  const posts = await getPosts({ category: category as PostCategory });
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand image={{ src: "/images/stand-ins/post-street.jpg", alt: "A suburban street", width: 1800, height: 1200 }} title={label} />
        <section className="bg-paper py-16">
          <Container>
            {posts.length === 0 ? (
              <p className="display text-center text-[20px] tracking-[0.04em]">No posts in this topic yet.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {posts.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            )}
            <div className="mt-10 flex justify-center">
              <Button href="/blog" variant="outline-dark">
                Back to blog home
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
