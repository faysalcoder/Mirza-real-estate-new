"use server";

import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import { adminAction } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/guard";
import { refresh } from "@/lib/admin/revalidate";
import { teamMemberSchema } from "@/lib/admin/schemas/people-places";
import { slugify, uniqueSlug } from "@/lib/admin/slug";
import type { ActionResult } from "@/lib/admin/types";
import { sanitizeHtml } from "@/lib/sanitize";

const { teamMembers, posts, listings, listingAgents } = schema;

export async function saveTeamMember(id: number | null, prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  return adminAction(teamMemberSchema, async (data, user) => {
    const values = {
      slug: await uniqueSlug("team_members", slugify(data.slug ?? data.name), id ?? undefined),
      name: data.name,
      title: data.title,
      license: data.license ?? null,
      phone: data.phone,
      email: data.email,
      photoMediaId: data.photoMediaId ?? null,
      shortBio: data.shortBio,
      bioHtml: sanitizeHtml(data.bioHtml),
      languages: data.languages,
      social: Object.fromEntries((["instagram", "facebook", "linkedin", "youtube"] as const).filter((k) => data[k]).map((k) => [k, data[k]!])),
      reviewUrl: data.reviewUrl ?? null,
      active: data.active,
      updatedBy: user.id,
    };
    let memberId = id;
    if (memberId) await db.update(teamMembers).set(values).where(eq(teamMembers.id, memberId));
    else {
      const last = await db.select({ p: teamMembers.position }).from(teamMembers).orderBy(asc(teamMembers.position));
      memberId = (await db.insert(teamMembers).values({ ...values, position: (last.at(-1)?.p ?? 0) + 1 }).$returningId())[0].id;
    }
    refresh("team");
    revalidatePath("/admin/team");
    if (!id) redirect(`/admin/team/${memberId}?created=1`);
    return { ok: true, data: undefined, message: "Saved." };
  })(prev, formData);
}

/** Swaps a member with the one above or below in the site's order. */
export async function moveTeamMember(id: number, direction: "up" | "down", _prev: ActionResult | null): Promise<ActionResult> {
  await requireUser();
  const all = await db.select({ id: teamMembers.id }).from(teamMembers).orderBy(asc(teamMembers.position), asc(teamMembers.id));
  const i = all.findIndex((m) => m.id === id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= all.length) return { ok: true, data: undefined, message: "Order saved." };
  [all[i], all[j]] = [all[j], all[i]];
  await db.transaction(async (tx) => {
    for (const [position, m] of all.entries()) await tx.update(teamMembers).set({ position }).where(eq(teamMembers.id, m.id));
  });
  refresh("team");
  revalidatePath("/admin/team");
  return { ok: true, data: undefined, message: "Order saved." };
}

/** Refused while the person wrote blog posts or is an agent on a listing (Review Focus 3): those pages need them. */
export async function deleteTeamMember(id: number, _prev: ActionResult | null): Promise<ActionResult> {
  await requireUser();
  const [member] = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  if (!member) return { ok: false, error: "This team member no longer exists." };
  const [wrote, agentOn] = await Promise.all([
    db.select({ title: posts.title }).from(posts).where(eq(posts.authorId, id)),
    db.select({ street: listings.street }).from(listingAgents).innerJoin(listings, eq(listings.id, listingAgents.listingId)).where(eq(listingAgents.teamMemberId, id)),
  ]);
  const reasons = [
    wrote.length ? `${member.name} wrote these blog posts: ${wrote.map((p) => p.title).join("; ")}. Choose another author for them first.` : "",
    agentOn.length ? `${member.name} is the agent on these listings: ${agentOn.map((l) => l.street).join("; ")}. Change their agent first.` : "",
  ].filter(Boolean);
  if (reasons.length) return { ok: false, error: `${reasons.join(" ")} Or untick Active to hide ${member.name} from the site instead.` };
  await db.delete(teamMembers).where(eq(teamMembers.id, id));
  refresh("team");
  revalidatePath("/admin/team");
  redirect("/admin/team?deleted=1");
}

/** The order buttons on the team list post `move=<id>:<up|down>`. */
export async function moveFromList(prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const [id, dir] = String(formData.get("move") ?? "").split(":");
  if (!id || (dir !== "up" && dir !== "down")) return { ok: false, error: "Choose a member to move." };
  return moveTeamMember(Number(id), dir, prev);
}
