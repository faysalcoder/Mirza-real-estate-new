import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPost, getPosts, getTeamMember } from "@/data";
import { formatDate } from "@/lib/format";
import { JsonLd, jsonLd } from "@/lib/seo";

const origin = "https://www.mirzarealestate.com";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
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
  const all = await getPosts();
  const index = all.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : null;
  const older = index < all.length - 1 ? all[index + 1] : null;
  const suggested = all.filter((p) => p.slug !== post.slug).slice(0, 3);
  const author = await getTeamMember(post.authorSlug);
  const longDate = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${post.publishedAt}T12:00:00Z`));

  return (
    <>
      <Header />
      <main id="main">
        <JsonLd data={jsonLd.post(post, origin)} />
        <HeroBand image={post.cover} title={post.title} boxed />
        <article className="bg-white py-14">
          <Container width="tight">
            <p className="display text-[14px] tracking-[0.1em] text-primary">
              {longDate}
              {author ? ` · ${author.name}` : ""}
              <span className="sr-only"> ({formatDate(post.publishedAt)})</span>
            </p>
            <div data-post-body className="mt-6 space-y-5 font-body text-[17px] leading-8 text-ink/85">
              {post.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 bg-paper p-6 text-center">
              <p className="display text-[22px] tracking-[0.04em]">Thinking about your next move?</p>
              <p className="mt-2 font-body text-[15px] leading-7 text-ink/80">We answer the phone, and we will tell you where you stand before you decide anything.</p>
              <div className="mt-4 flex justify-center">
                <Button href="/contact">Talk to the team</Button>
              </div>
            </div>
          </Container>
        </article>

        <section className="bg-white pb-14">
          <Container width="tight">
            <div className="grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
              <div className={newer ? "" : "hidden sm:block"}>
                {newer ? (
                  <>
                    <p className="display text-[12px] tracking-[0.1em] text-primary">Newer post</p>
                    <Link href={`/blog/${newer.slug}`} className="group relative mt-2 block aspect-[3/2] overflow-hidden">
                      <Image src={newer.cover.src} alt="" fill sizes="(min-width: 640px) 320px, 100vw" className="object-cover" />
                      <span className="display absolute inset-x-0 bottom-0 bg-ink/75 p-3 text-[15px] tracking-[0.04em] text-white"><span className="sr-only">Newer post: </span>{newer.title}</span>
                    </Link>
                  </>
                ) : null}
              </div>
              <div className="sm:text-right">
                {older ? (
                  <>
                    <p className="display text-[12px] tracking-[0.1em] text-primary">Older post</p>
                    <Link href={`/blog/${older.slug}`} className="group relative mt-2 block aspect-[3/2] overflow-hidden">
                      <Image src={older.cover.src} alt="" fill sizes="(min-width: 640px) 320px, 100vw" className="object-cover" />
                      <span className="display absolute inset-x-0 bottom-0 bg-ink/75 p-3 text-left text-[15px] tracking-[0.04em] text-white"><span className="sr-only">Older post: </span>{older.title}</span>
                    </Link>
                  </>
                ) : null}
              </div>
            </div>
            <div className="mt-8 flex justify-center gap-3">
              <Button href="/blog" variant="dark" size="sm">
                Back to blog home
              </Button>
              <Button href="#main" variant="dark" size="sm">
                Back to top
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-paper py-14">
          <Container width="narrow">
            <SectionHeading tone="primary">Suggested blogs</SectionHeading>
            <div data-suggested className="mt-8 flex flex-wrap justify-center gap-6 [&>a]:w-full sm:[&>a]:w-[calc((100%-48px)/3)]">
              {suggested.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
                  <span className="relative block aspect-[3/2] overflow-hidden">
                    <Image src={p.cover.src} alt="" fill sizes="(min-width: 640px) 300px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="display mt-3 block text-[15px] tracking-[0.06em] text-primary group-hover:underline">{p.title}</span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
