import Image from "next/image";
import Link from "next/link";
import { and, asc, desc, eq, inArray, type SQL } from "drizzle-orm";
import { StatusBadge } from "@/components/admin/PublishBar";
import { DataTable } from "@/components/admin/ui/DataTable";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { listQuery } from "@/lib/admin/list";
import { formatPrice } from "@/lib/format";
import { listingOptions } from "./options";

const { listings, listingImages, listingAgents, media } = schema;
const statusLabel: Record<string, string> = { "coming-soon": "Coming soon", active: "Active", "under-contract": "Under contract", sold: "Sold" };
type Params = { q?: string; status?: string; published?: string; community?: string; agent?: string; page?: string; deleted?: string };

export default async function ListingsAdminPage(props: { searchParams: Promise<Params> }) {
  await requireUser();
  const p = await props.searchParams;
  const where: SQL[] = [];
  if (p.status && p.status in statusLabel) where.push(eq(listings.status, p.status as "active"));
  if (p.published === "yes" || p.published === "no") where.push(eq(listings.published, p.published === "yes"));
  if (p.community) where.push(eq(listings.communityId, Number(p.community)));
  if (p.agent) where.push(inArray(listings.id, db.select({ id: listingAgents.listingId }).from(listingAgents).where(eq(listingAgents.teamMemberId, Number(p.agent)))));
  const [result, options] = await Promise.all([
    listQuery({
      table: listings,
      search: { term: p.q, columns: [listings.street, listings.city, listings.zip, listings.mlsNumber, listings.title] },
      where: where.length ? and(...where) : undefined,
      orderBy: [desc(listings.updatedAt)],
      page: Number(p.page ?? 1),
    }),
    listingOptions(),
  ]);
  const ids = result.rows.map((r) => r.id);
  const covers = ids.length
    ? await db.select({ listingId: listingImages.listingId, url: media.url, alt: media.alt, position: listingImages.position }).from(listingImages).innerJoin(media, eq(media.id, listingImages.mediaId)).where(inArray(listingImages.listingId, ids)).orderBy(asc(listingImages.position))
    : [];
  const cover = (id: number) => covers.find((c) => c.listingId === id);
  const select = "border border-line bg-white px-3 py-2";
  return (
    <div>
      <PageHeader
        title="Listings"
        intro="Homes for sale on the site. Drafts stay hidden until you publish them."
        actions={<Link href="/admin/listings/new" className="bg-primary px-4 py-2.5 font-semibold text-white">Add a listing</Link>}
      />
      {p.deleted ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">Listing deleted.</p> : null}
      <form className="mb-4 flex flex-wrap gap-3" role="search">
        <label htmlFor="q" className="sr-only">Search listings</label>
        <input id="q" name="q" defaultValue={p.q} placeholder="Search by address, town, ZIP or MLS number" className={`${select} w-80`} />
        <label className="sr-only" htmlFor="f-status">Status</label>
        <select id="f-status" name="status" defaultValue={p.status ?? ""} className={select}>
          <option value="">Any status</option>
          {Object.entries(statusLabel).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <label className="sr-only" htmlFor="f-published">Visibility</label>
        <select id="f-published" name="published" defaultValue={p.published ?? ""} className={select}>
          <option value="">Published and drafts</option>
          <option value="yes">Published</option>
          <option value="no">Drafts</option>
        </select>
        <label className="sr-only" htmlFor="f-community">Community</label>
        <select id="f-community" name="community" defaultValue={p.community ?? ""} className={select}>
          <option value="">Any community</option>
          {options.communityOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <label className="sr-only" htmlFor="f-agent">Agent</label>
        <select id="f-agent" name="agent" defaultValue={p.agent ?? ""} className={select}>
          <option value="">Any agent</option>
          {options.agentOptions.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <button type="submit" className="border border-line bg-white px-4 py-2">Search</button>
      </form>
      <DataTable
        rows={result.rows}
        page={result.page}
        pages={result.pages}
        total={result.total}
        basePath="/admin/listings"
        params={{ q: p.q, status: p.status, published: p.published, community: p.community, agent: p.agent }}
        empty={<EmptyState title="No listings found" text={p.q || p.status ? "Try another search or filter." : "Add the first listing."} />}
        columns={[
          {
            header: "Photo",
            cell: (r) => {
              const c = cover(r.id);
              return <span className="relative block h-12 w-16 bg-paper">{c ? <Image src={c.url} alt={c.alt} fill sizes="64px" className="object-cover" /> : null}</span>;
            },
          },
          { header: "Address", cell: (r) => <Link href={`/admin/listings/${r.id}`} className="font-semibold text-primary underline-offset-4 hover:underline">{r.street}, {r.city}</Link> },
          { header: "Price", cell: (r) => formatPrice(r.price) },
          { header: "Status", cell: (r) => statusLabel[r.status] },
          { header: "On the site", cell: (r) => <StatusBadge published={r.published} /> },
          { header: "Featured", cell: (r) => (r.featured ? "Yes" : "") },
          { header: "Updated", cell: (r) => new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "America/New_York" }).format(r.updatedAt) },
        ]}
      />
    </div>
  );
}
