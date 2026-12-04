import Link from "next/link";
import { asc } from "drizzle-orm";
import { StatusBadge } from "@/components/admin/PublishBar";
import { DataTable } from "@/components/admin/ui/DataTable";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { listQuery } from "@/lib/admin/list";

export default async function CommunitiesAdminPage(props: { searchParams: Promise<{ q?: string; page?: string; deleted?: string }> }) {
  await requireUser();
  const p = await props.searchParams;
  const result = await listQuery({ table: schema.communities, search: { term: p.q, columns: [schema.communities.name] }, orderBy: [asc(schema.communities.position), asc(schema.communities.name)], page: Number(p.page ?? 1) });
  return (
    <div>
      <PageHeader title="Communities" intro="The towns and neighborhoods with their own page." actions={<Link href="/admin/communities/new" className="bg-primary px-4 py-2.5 font-semibold text-white">Add a community</Link>} />
      {p.deleted ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">Community deleted.</p> : null}
      <DataTable
        rows={result.rows}
        page={result.page}
        pages={result.pages}
        total={result.total}
        basePath="/admin/communities"
        params={{ q: p.q }}
        empty={<EmptyState title="No communities yet" />}
        columns={[
          { header: "Name", cell: (r) => <Link href={`/admin/communities/${r.id}`} className="font-semibold text-primary hover:underline">{r.name}</Link> },
          { header: "Tagline", cell: (r) => r.tagline },
          { header: "On the site", cell: (r) => <StatusBadge published={r.published} /> },
          { header: "Featured", cell: (r) => (r.featured ? "Yes" : "") },
        ]}
      />
    </div>
  );
}
