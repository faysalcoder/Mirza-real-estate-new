import Link from "next/link";
import { desc, eq, type SQL } from "drizzle-orm";
import { StatusBadge } from "@/components/admin/PublishBar";
import { DataTable } from "@/components/admin/ui/DataTable";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { listQuery } from "@/lib/admin/list";

const t = schema.testimonials;

export default async function TestimonialsAdminPage(props: { searchParams: Promise<{ q?: string; approved?: string; page?: string; deleted?: string }> }) {
  await requireUser();
  const p = await props.searchParams;
  const where: SQL | undefined = p.approved === "yes" || p.approved === "no" ? eq(t.approved, p.approved === "yes") : undefined;
  const result = await listQuery({ table: t, search: { term: p.q, columns: [t.clientName, t.quote] }, where, orderBy: [desc(t.date), desc(t.id)], page: Number(p.page ?? 1) });
  return (
    <div>
      <PageHeader title="Testimonials" intro="Client reviews. Only approved ones show on the site." actions={<Link href="/admin/testimonials/new" className="bg-primary px-4 py-2.5 font-semibold text-white">Add a testimonial</Link>} />
      {p.deleted ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">Testimonial deleted.</p> : null}
      <form className="mb-4 flex gap-3" role="search">
        <label htmlFor="q" className="sr-only">Search testimonials</label>
        <input id="q" name="q" defaultValue={p.q} placeholder="Search by name or words in the review" className="w-80 border border-line bg-white px-3 py-2" />
        <label htmlFor="f-approved" className="sr-only">Approval</label>
        <select id="f-approved" name="approved" defaultValue={p.approved ?? ""} className="border border-line bg-white px-3 py-2">
          <option value="">All</option>
          <option value="no">Waiting for approval</option>
          <option value="yes">Approved</option>
        </select>
        <button type="submit" className="border border-line bg-white px-4 py-2">Search</button>
      </form>
      <DataTable
        rows={result.rows}
        page={result.page}
        pages={result.pages}
        total={result.total}
        basePath="/admin/testimonials"
        params={{ q: p.q, approved: p.approved }}
        empty={<EmptyState title="No testimonials found" />}
        columns={[
          { header: "Client", cell: (r) => <Link href={`/admin/testimonials/${r.id}`} className="font-semibold text-primary hover:underline">{r.clientName}</Link> },
          { header: "Review", cell: (r) => <span className="line-clamp-2 max-w-xl text-ink/80">{r.quote}</span> },
          { header: "Rating", cell: (r) => `${r.rating} / 5` },
          { header: "Date", cell: (r) => r.date },
          { header: "On the site", cell: (r) => <StatusBadge published={r.approved} labels={["Not approved", "Approved"]} /> },
        ]}
      />
    </div>
  );
}
