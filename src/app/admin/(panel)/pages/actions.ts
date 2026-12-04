"use server";

import { eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import type { StoredBlock } from "@/db/shapes";
import { adminAction } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/guard";
import { refresh } from "@/lib/admin/revalidate";
import { pageSchema } from "@/lib/admin/schemas/page";
import { slugify } from "@/lib/admin/slug";
import type { ActionResult } from "@/lib/admin/types";
import { validatePageSlug } from "@/lib/pages";
import { sanitizeHtml } from "@/lib/sanitize";

const { pages } = schema;
const messages = { save: "Saved.", publish: "Published.", unpublish: "Unpublished. It no longer shows on the site." } as const;
type Intent = keyof typeof messages;

/** Rich text inside sections is cleaned like any other rich text. */
function cleanBlocks(blocks: StoredBlock[]): StoredBlock[] {
  return blocks.map((b) => ("html" in b && typeof b.html === "string" ? { ...b, html: sanitizeHtml(b.html) } : b));
}

/**
 * Create or update a page. Built-in pages keep their web address and cannot be unpublished; a new page's address
 * is checked against the site's own addresses and other pages (Review Focus 5).
 */
export async function savePage(id: number | null, prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  return adminAction(pageSchema, async (data, user) => {
    const raw = String(formData.get("intent") ?? "save");
    const intent: Intent = raw in messages ? (raw as Intent) : "save";
    const [existing] = id ? await db.select().from(pages).where(eq(pages.id, id)).limit(1) : [];
    if (id && !existing) return { ok: false, error: "This page no longer exists." };
    let slug = existing?.slug ?? "";
    if (!existing?.builtIn) {
      slug = data.slug ? data.slug.trim().toLowerCase() : slugify(data.title);
      const others = (await db.select({ slug: pages.slug }).from(pages).where(id ? ne(pages.id, id) : undefined)).map((r) => r.slug);
      const check = validatePageSlug(slug, others);
      if (!check.ok) return { ok: false, error: "Check the fields marked below.", fieldErrors: { slug: check.message } };
    }
    if (existing?.builtIn && intent === "unpublish") return { ok: false, error: "The site's own pages always stay published. Edit their sections instead." };
    const published = intent === "publish" ? true : intent === "unpublish" ? false : (existing?.published ?? false);
    const values = {
      slug,
      title: data.title,
      description: data.description,
      heroTitle: data.heroTitle,
      heroSubtitle: data.heroSubtitle ?? null,
      heroMediaId: data.heroMediaId ?? null,
      heroSearch: data.heroSearch,
      heroButtons: data.heroButtons.map((b, i) => ({ ...b, style: i === 0 ? ("accent" as const) : ("outline" as const) })),
      reviewStatus: data.reviewStatus,
      blocks: cleanBlocks(data.blocks as StoredBlock[]),
      published,
      seoTitle: data.seoTitle ?? null,
      seoDescription: data.seoDescription ?? null,
      updatedBy: user.id,
    };
    let pageId = id;
    if (pageId) await db.update(pages).set(values).where(eq(pages.id, pageId));
    else pageId = (await db.insert(pages).values({ ...values, builtIn: false }).$returningId())[0].id;
    refresh("pages");
    revalidatePath("/admin/pages");
    if (!id) redirect(`/admin/pages/${pageId}?created=1`);
    return { ok: true, data: undefined, message: messages[intent] };
  })(prev, formData);
}

export async function deletePage(id: number, _prev: ActionResult | null): Promise<ActionResult> {
  await requireUser();
  const [page] = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
  if (!page) return { ok: false, error: "This page no longer exists." };
  if (page.builtIn) return { ok: false, error: "The site's own pages cannot be deleted." };
  await db.delete(pages).where(eq(pages.id, id));
  refresh("pages");
  revalidatePath("/admin/pages");
  redirect("/admin/pages?deleted=1");
}
