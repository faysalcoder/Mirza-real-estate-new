import type { Metadata } from "next";
import { PostCard } from "@/components/blog/PostCard";
import { PostGrid } from "@/components/blog/PostGrid";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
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
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/post-street.jpg", alt: "A suburban street on Long Island", width: 1800, height: 1200 }}
          title="Blog"
          subtitle="Advice for buyers, sellers and homeowners on Long Island and in Queens."
        />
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
            <SectionHeading>All posts</SectionHeading>
            <div className="mt-10">
              <PostGrid posts={posts} excerpt={false} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
