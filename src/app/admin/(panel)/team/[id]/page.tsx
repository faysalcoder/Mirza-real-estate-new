import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { mediaItem } from "@/lib/admin/media-items";
import { savedByLine } from "@/lib/admin/saved-by";
import { deleteTeamMember, saveTeamMember } from "../actions";
import { TeamForm } from "../TeamForm";

export default async function EditTeamMemberPage(props: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const { created } = await props.searchParams;
  const [row] = Number.isInteger(id) ? await db.select().from(schema.teamMembers).where(eq(schema.teamMembers.id, id)).limit(1) : [];
  if (!row) notFound();
  const [photo, savedBy] = await Promise.all([mediaItem(row.photoMediaId), savedByLine(row.updatedBy, row.updatedAt)]);
  return (
    <div>
      <Link href="/admin/team" className="text-primary underline underline-offset-4">← Team</Link>
      <div className="mt-4"><PageHeader title={row.name} /></div>
      <TeamForm action={saveTeamMember.bind(null, id)} values={row} photo={photo} savedBy={savedBy} initialMessage={created ? "Saved." : undefined} />
      <div className="mt-8">
        <DeleteForm action={deleteTeamMember.bind(null, id)} label="Delete team member" confirm="Delete this team member? This cannot be undone." help="Not possible while they are a blog author or a listing agent. Untick Active to hide them instead." />
      </div>
    </div>
  );
}
