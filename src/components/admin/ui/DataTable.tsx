import Link from "next/link";

export type Column<R> = { header: string; cell: (row: R) => React.ReactNode; className?: string };

/** A dashboard list: a table of rows with a link to each one, and page links (keeps the other search params). */
export function DataTable<R extends { id: number | string }>({
  rows,
  columns,
  page,
  pages,
  total,
  params = {},
  basePath,
  empty,
}: {
  rows: R[];
  columns: Column<R>[];
  page: number;
  pages: number;
  total: number;
  params?: Record<string, string | undefined>;
  basePath: string;
  empty: React.ReactNode;
}) {
  if (rows.length === 0) return <>{empty}</>;
  const href = (p: number) => {
    const q = new URLSearchParams(Object.entries({ ...params, page: String(p) }).filter((e): e is [string, string] => Boolean(e[1])));
    return `${basePath}?${q.toString()}`;
  };
  return (
    <div>
      <div className="overflow-x-auto bg-white shadow-card">
        <table className="w-full text-left">
          <thead className="border-b border-line bg-paper text-[13px] uppercase tracking-wide text-ink/70">
            <tr>{columns.map((c) => <th key={c.header} scope="col" className={`px-4 py-2.5 font-semibold ${c.className ?? ""}`}>{c.header}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0 hover:bg-paper/60">
                {columns.map((c) => <td key={c.header} className={`px-4 py-3 align-middle ${c.className ?? ""}`}>{c.cell(r)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between text-[14px] text-ink/70">
        <span>{total} in all</span>
        {pages > 1 ? (
          <nav aria-label="Pages" className="flex gap-2">
            {page > 1 ? <Link href={href(page - 1)} className="border border-line bg-white px-3 py-1">Previous</Link> : null}
            <span className="px-2 py-1">Page {page} of {pages}</span>
            {page < pages ? <Link href={href(page + 1)} className="border border-line bg-white px-3 py-1">Next</Link> : null}
          </nav>
        ) : null}
      </div>
    </div>
  );
}
