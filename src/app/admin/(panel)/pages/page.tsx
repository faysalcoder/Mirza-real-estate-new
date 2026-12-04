import Link from "next/link";
import { asc, desc } from "drizzle-orm";
import { StatusBadge } from "@/components/admin/PublishBar";
import { DataTable } from "@/components/admin/ui/DataTable";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { listQuery } from "@/lib/admin/list";
import { pagePath } from "./options";

const pg = schema.pages;

export default async function PagesAdminPage(props: { searchParams: Promise<{ q?: string; page?: string; deleted?: string }> }) {
  await requireUser();
  const p = await props.searchParams;
  const result = await listQuery({ table: pg, search: { term: p.q, columns: [pg.title, pg.slug] }, orderBy: [desc(pg.builtIn), asc(pg.title)], page: Number(p.page ?? 1) });
  return (
    <div>
      <PageHeader title="Pages" intro="The site's own pages and the ones you create. Each page is made of sections you can edit, reorder, add and remove." actions={<Link href="/admin/pages/new" className="bg-primary px-4 py-2.5 font-semibold text-white">Create a page</Link>} />
      {p.deleted ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">Page deleted.</p> : null}
      <DataTable
        rows={result.rows}
        page={result.page}
        pages={result.pages}
        total={result.total}
        basePath="/admin/pages"
        params={{ q: p.q }}
        empty={<EmptyState title="No pages found" />}
        columns={[
          { header: "Title", cell: (r) => <Link href={`/admin/pages/${r.id}`} className="font-semibold text-primary hover:underline">{r.title}</Link> },
          { header: "Address", cell: (r) => <code className="text-[13px]">{pagePath(r.slug)}</code> },
          { header: "Kind", cell: (r) => (r.builtIn ? "Site page" : "Your page") },
          { header: "Review", cell: (r) => (r.reviewStatus === "pending" ? <span className="bg-accent px-2 text-[12px] font-bold">Needs review</span> : "Approved") },
          { header: "On the site", cell: (r) => <StatusBadge published={r.published} /> },
        ]}
      />
    </div>
  );
}
