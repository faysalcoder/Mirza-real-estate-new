import type { Metadata } from "next";
import { PostCard } from "@/components/blog/PostCard";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPosts } from "@/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Buying, selling and homeowner advice for Long Island and Queens from the Mirza team.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <Header />
      <main id="main" className="pt-[72px] lg:pt-[95px]">
        <section className="bg-mist py-16">
          <Container width="narrow">
            <SectionHeading>Most recent blogs</SectionHeading>
            <div className="mt-10">
              <Carousel ariaLabel="Latest posts" items={posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} />)} />
            </div>
          </Container>
        </section>
        <section className="bg-white py-14">
          <Container width="narrow">
            <div className="grid gap-4 sm:grid-cols-2">
              <Button href="/blog/category/buyer" size="lg" block>
                Home buyer topics
              </Button>
              <Button href="/blog/category/seller" size="lg" block>
                Home seller topics
              </Button>
            </div>
          </Container>
        </section>
        <section className="bg-paper py-16">
          <Container>
            <h2 className="text-center text-[34px] tracking-[0.04em]">All posts</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} excerpt={false} />
              ))}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
