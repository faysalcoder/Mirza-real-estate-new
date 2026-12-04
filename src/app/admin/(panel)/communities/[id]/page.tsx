import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { mediaItem, mediaItems } from "@/lib/admin/media-items";
import { savedByLine } from "@/lib/admin/saved-by";
import { deleteCommunity, saveCommunity } from "../actions";
import { CommunityForm } from "../CommunityForm";

export default async function EditCommunityPage(props: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const { created } = await props.searchParams;
  const [row] = Number.isInteger(id) ? await db.select().from(schema.communities).where(eq(schema.communities.id, id)).limit(1) : [];
  if (!row) notFound();
  const galleryIds = (await db.select({ id: schema.communityImages.mediaId }).from(schema.communityImages).where(eq(schema.communityImages.communityId, id)).orderBy(asc(schema.communityImages.position))).map((g) => g.id);
  const [hero, gallery, savedBy] = await Promise.all([mediaItem(row.heroMediaId), mediaItems(galleryIds), savedByLine(row.updatedBy, row.updatedAt)]);
  return (
    <div>
      <Link href="/admin/communities" className="text-primary underline underline-offset-4">← Communities</Link>
      <div className="mt-4"><PageHeader title={row.name} /></div>
      <CommunityForm action={saveCommunity.bind(null, id)} values={row} hero={hero} gallery={gallery} savedBy={savedBy} initialMessage={created ? "Saved." : undefined} />
      <div className="mt-8">
        <DeleteForm action={deleteCommunity.bind(null, id)} label="Delete community" confirm="Delete this community? This cannot be undone." help="Not possible while listings are in this community." />
      </div>
    </div>
  );
}
