"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import { adminAction } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/guard";
import { refresh } from "@/lib/admin/revalidate";
import { postSchema } from "@/lib/admin/schemas/post";
import { slugify, uniqueSlug } from "@/lib/admin/slug";
import type { ActionResult } from "@/lib/admin/types";
import { sanitizeHtml } from "@/lib/sanitize";

const { posts } = schema;
const messages = { save: "Saved.", publish: "Published.", unpublish: "Unpublished. It no longer shows on the site." } as const;
type Intent = keyof typeof messages;

export async function savePost(id: number | null, prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  return adminAction(postSchema, async (data, user) => {
    const raw = String(formData.get("intent") ?? "save");
    const intent: Intent = raw in messages ? (raw as Intent) : "save";
    const [existing] = id ? await db.select().from(posts).where(eq(posts.id, id)).limit(1) : [];
    if (id && !existing) return { ok: false, error: "This post no longer exists." };
    const published = intent === "publish" ? true : intent === "unpublish" ? false : (existing?.published ?? false);
    if (published && !data.coverMediaId) return { ok: false, error: "Choose a cover photo before publishing.", fieldErrors: { coverMediaId: "Choose a cover photo." } };
    const values = {
      slug: await uniqueSlug("posts", slugify(data.slug ?? data.title), id ?? undefined),
      title: data.title,
      category: data.category,
      coverMediaId: data.coverMediaId ?? null,
      excerpt: data.excerpt,
      bodyHtml: sanitizeHtml(data.bodyHtml),
      authorId: data.authorId ?? null,
      publishedAt: data.publishedAt,
      tags: data.tags,
      published,
      seoTitle: data.seoTitle ?? null,
      seoDescription: data.seoDescription ?? null,
      updatedBy: user.id,
    };
    let postId = id;
    if (postId) await db.update(posts).set(values).where(eq(posts.id, postId));
    else postId = (await db.insert(posts).values(values).$returningId())[0].id;
    refresh("posts");
    revalidatePath("/admin/posts");
    if (!id) redirect(`/admin/posts/${postId}?created=1`);
    return { ok: true, data: undefined, message: messages[intent] };
  })(prev, formData);
}

export async function deletePost(id: number): Promise<void> {
  await requireUser();
  await db.delete(posts).where(eq(posts.id, id));
  refresh("posts");
  revalidatePath("/admin/posts");
  redirect("/admin/posts?deleted=1");
}
