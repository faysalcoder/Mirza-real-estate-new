import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { savedByLine } from "@/lib/admin/saved-by";
import { deleteListing, saveListing } from "../actions";
import { ListingForm } from "../ListingForm";
import { listingOptions } from "../options";
import { DeleteListing } from "./DeleteListing";

export default async function EditListingPage(props: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const { created } = await props.searchParams;
  const [row] = Number.isInteger(id) ? await db.select().from(schema.listings).where(eq(schema.listings.id, id)).limit(1) : [];
  if (!row) notFound();
  const [gallery, agents, options, savedBy] = await Promise.all([
    db
      .select({ id: schema.media.id, url: schema.media.url, alt: schema.media.alt, width: schema.media.width, height: schema.media.height, mime: schema.media.mime, originalName: schema.media.originalName })
      .from(schema.listingImages)
      .innerJoin(schema.media, eq(schema.media.id, schema.listingImages.mediaId))
      .where(eq(schema.listingImages.listingId, id))
      .orderBy(asc(schema.listingImages.position)),
    db.select({ id: schema.listingAgents.teamMemberId }).from(schema.listingAgents).where(eq(schema.listingAgents.listingId, id)),
    listingOptions(),
    savedByLine(row.updatedBy, row.updatedAt),
  ]);
  return (
    <div>
      <Link href="/admin/listings" className="text-primary underline underline-offset-4">← Listings</Link>
      <div className="mt-4"><PageHeader title={`${row.street}, ${row.city}`} intro={row.isSample ? "A sample listing from the site's design. Keep it as a draft, or delete it." : undefined} /></div>
      <ListingForm
        action={saveListing.bind(null, id)}
        values={{ ...row }}
        gallery={gallery}
        agents={agents.map((a) => a.id)}
        savedBy={savedBy}
        initialMessage={created ? "Saved." : undefined}
        {...options}
      />
      <div className="mt-8">
        <DeleteListing action={deleteListing.bind(null, id)} />
      </div>
    </div>
  );
}
