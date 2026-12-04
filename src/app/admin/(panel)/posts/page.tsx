import Link from "next/link";
import { and, desc, eq, type SQL } from "drizzle-orm";
import { StatusBadge } from "@/components/admin/PublishBar";
import { DataTable } from "@/components/admin/ui/DataTable";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { listQuery } from "@/lib/admin/list";

const p_ = schema.posts;
const categoryLabel: Record<string, string> = { buyer: "Buyers", seller: "Sellers", homeowner: "Homeowners", market: "Market news" };

export default async function PostsAdminPage(props: { searchParams: Promise<{ q?: string; category?: string; published?: string; page?: string; deleted?: string }> }) {
  await requireUser();
  const p = await props.searchParams;
  const where: SQL[] = [];
  if (p.category && p.category in categoryLabel) where.push(eq(p_.category, p.category as "buyer"));
  if (p.published === "yes" || p.published === "no") where.push(eq(p_.published, p.published === "yes"));
  const result = await listQuery({ table: p_, search: { term: p.q, columns: [p_.title, p_.excerpt] }, where: where.length ? and(...where) : undefined, orderBy: [desc(p_.publishedAt), desc(p_.id)], page: Number(p.page ?? 1) });
  return (
    <div>
      <PageHeader title="Blog posts" intro="Articles for buyers, sellers and homeowners. Drafts can be previewed before they are published." actions={<Link href="/admin/posts/new" className="bg-primary px-4 py-2.5 font-semibold text-white">Write a post</Link>} />
      {p.deleted ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">Post deleted.</p> : null}
      <form className="mb-4 flex gap-3" role="search">
        <label htmlFor="q" className="sr-only">Search posts</label>
        <input id="q" name="q" defaultValue={p.q} placeholder="Search by title" className="w-80 border border-line bg-white px-3 py-2" />
        <label htmlFor="f-cat" className="sr-only">Category</label>
        <select id="f-cat" name="category" defaultValue={p.category ?? ""} className="border border-line bg-white px-3 py-2">
          <option value="">Any category</option>
          {Object.entries(categoryLabel).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <label htmlFor="f-pub" className="sr-only">Visibility</label>
        <select id="f-pub" name="published" defaultValue={p.published ?? ""} className="border border-line bg-white px-3 py-2">
          <option value="">Published and drafts</option>
          <option value="yes">Published</option>
          <option value="no">Drafts</option>
        </select>
        <button type="submit" className="border border-line bg-white px-4 py-2">Search</button>
      </form>
      <DataTable
        rows={result.rows}
        page={result.page}
        pages={result.pages}
        total={result.total}
        basePath="/admin/posts"
        params={{ q: p.q, category: p.category, published: p.published }}
        empty={<EmptyState title="No posts found" />}
        columns={[
          { header: "Title", cell: (r) => <Link href={`/admin/posts/${r.id}`} className="font-semibold text-primary hover:underline">{r.title}</Link> },
          { header: "Category", cell: (r) => categoryLabel[r.category] },
          { header: "Date", cell: (r) => r.publishedAt },
          { header: "On the site", cell: (r) => <StatusBadge published={r.published} /> },
        ]}
      />
    </div>
  );
}
