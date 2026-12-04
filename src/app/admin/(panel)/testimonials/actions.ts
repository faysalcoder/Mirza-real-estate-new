"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import { adminAction } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/guard";
import { refresh } from "@/lib/admin/revalidate";
import { testimonialSchema } from "@/lib/admin/schemas/people-places";
import type { ActionResult } from "@/lib/admin/types";

const { testimonials } = schema;
const messages = { save: "Saved.", publish: "Approved. It now shows on the site.", unpublish: "Hidden. It no longer shows on the site." } as const;
type Intent = keyof typeof messages;

/** Save a review; "publish" approves it (only approved reviews show), "unpublish" hides it again. */
export async function saveTestimonial(id: number | null, prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  return adminAction(testimonialSchema, async (data, user) => {
    const raw = String(formData.get("intent") ?? "save");
    const intent: Intent = raw in messages ? (raw as Intent) : "save";
    const [existing] = id ? await db.select().from(testimonials).where(eq(testimonials.id, id)).limit(1) : [];
    if (id && !existing) return { ok: false, error: "This testimonial no longer exists." };
    const approved = intent === "publish" ? true : intent === "unpublish" ? false : (existing?.approved ?? false);
    const values = { ...data, sourceUrl: data.sourceUrl ?? null, agentId: data.agentId ?? null, approved, updatedBy: user.id };
    let rowId = id;
    if (rowId) await db.update(testimonials).set(values).where(eq(testimonials.id, rowId));
    else rowId = (await db.insert(testimonials).values(values).$returningId())[0].id;
    refresh("testimonials");
    revalidatePath("/admin/testimonials");
    if (!id) redirect(`/admin/testimonials/${rowId}?created=1`);
    return { ok: true, data: undefined, message: messages[intent] };
  })(prev, formData);
}

export async function deleteTestimonial(id: number): Promise<void> {
  await requireUser();
  await db.delete(testimonials).where(eq(testimonials.id, id));
  refresh("testimonials");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?deleted=1");
}
