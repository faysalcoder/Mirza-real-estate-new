import { and, desc, eq } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { Post, PostCategory } from "@/data/types";
import { imageOf, loadMedia } from "./media";

const { posts, teamMembers } = schema;

async function hydrate(rows: { p: typeof posts.$inferSelect; authorSlug: string | null }[]): Promise<Post[]> {
  const covers = await loadMedia(rows.map((r) => r.p.coverMediaId));
  return rows.map(({ p, authorSlug }) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    cover: imageOf(covers, p.coverMediaId),
    excerpt: p.excerpt,
    body: p.bodyHtml,
    authorSlug: authorSlug ?? "",
    publishedAt: p.publishedAt,
    tags: p.tags,
    seoTitle: p.seoTitle ?? undefined,
    seoDescription: p.seoDescription ?? undefined,
  }));
}

function select() {
  return db.select({ p: posts, authorSlug: teamMembers.slug }).from(posts).leftJoin(teamMembers, eq(teamMembers.id, posts.authorId));
}

export async function queryPosts(query: { category?: PostCategory; limit?: number } = {}): Promise<Post[]> {
  const base = select()
    .where(and(eq(posts.published, true), query.category ? eq(posts.category, query.category) : undefined))
    .orderBy(desc(posts.publishedAt), desc(posts.id));
  return hydrate(query.limit ? await base.limit(query.limit) : await base);
}

export async function queryPost(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Post | null> {
  const where = opts.includeDrafts ? eq(posts.slug, slug) : and(eq(posts.slug, slug), eq(posts.published, true));
  return (await hydrate(await select().where(where).limit(1)))[0] ?? null;
}

/** Any post by id, draft or published: for the dashboard preview only (never cached, never public). */
export async function queryPostById(id: number): Promise<Post | null> {
  return (await hydrate(await select().where(eq(posts.id, id)).limit(1)))[0] ?? null;
}
