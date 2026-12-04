import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { TeamOrder } from "./TeamOrder";

export default async function TeamAdminPage(props: { searchParams: Promise<{ deleted?: string }> }) {
  await requireUser();
  const { deleted } = await props.searchParams;
  const rows = await db.select({ m: schema.teamMembers, url: schema.media.url, alt: schema.media.alt }).from(schema.teamMembers).leftJoin(schema.media, eq(schema.media.id, schema.teamMembers.photoMediaId)).orderBy(asc(schema.teamMembers.position), asc(schema.teamMembers.id));
  return (
    <div>
      <PageHeader title="Team" intro="The people shown on the About and Team pages, in this order." actions={<Link href="/admin/team/new" className="bg-primary px-4 py-2.5 font-semibold text-white">Add a team member</Link>} />
      {deleted ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">Team member deleted.</p> : null}
      <TeamOrder members={rows.map(({ m, url, alt }) => ({ id: m.id, name: m.name, title: m.title, active: m.active, photo: url ? { url, alt: alt ?? "" } : null }))} />
    </div>
  );
}
