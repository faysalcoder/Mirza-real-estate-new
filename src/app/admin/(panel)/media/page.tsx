import Image from "next/image";
import Link from "next/link";
import { and, desc, eq, like, or, type SQL } from "drizzle-orm";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { UploadForm } from "./UploadForm";

const { media } = schema;

function size(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default async function MediaLibraryPage(props: { searchParams: Promise<{ q?: string; standins?: string }> }) {
  await requireUser();
  const { q = "", standins } = await props.searchParams;
  const where: SQL[] = [];
  if (q.trim()) where.push(or(like(media.originalName, `%${q.trim()}%`), like(media.alt, `%${q.trim()}%`))!);
  if (standins) where.push(eq(media.isStandIn, true));
  const items = await db.select().from(media).where(and(...where)).orderBy(desc(media.id)).limit(200);
  return (
    <div>
      <PageHeader title="Media library" intro="Every photo and PDF the site uses. Upload here, or from any form that asks for a photo." />
      <UploadForm />
      <form className="mt-6 flex flex-wrap items-center gap-4" role="search">
        <label htmlFor="media-q" className="sr-only">Search files</label>
        <input id="media-q" name="q" defaultValue={q} placeholder="Search by file name or description" className="w-80 border border-line px-3 py-2" />
        <label className="flex items-center gap-2">
          <input type="checkbox" name="standins" value="1" defaultChecked={Boolean(standins)} /> Stand-in photos still in use (to replace)
        </label>
        <button type="submit" className="border border-line bg-white px-4 py-2">Search</button>
      </form>
      <div className="mt-6">
        {items.length === 0 ? (
          <EmptyState title="No files found" text={q ? "Try another word." : "Upload the first photo above."} />
        ) : (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
            {items.map((m) => (
              <li key={m.id} data-media-item className="flex flex-col bg-white shadow-card">
                <div className="relative aspect-[4/3] bg-paper" data-media-url={m.url}>
                  {m.mime.startsWith("image/") ? (
                    <Image src={m.url} alt={m.alt} fill sizes="220px" className="object-cover" />
                  ) : (
                    <span className="flex h-full items-center justify-center font-semibold text-ink/60">PDF</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3 text-[13px]">
                  <p className="truncate font-semibold" title={m.originalName}>{m.originalName}</p>
                  <p className="text-ink/60">
                    {m.width && m.height ? `${m.width} × ${m.height} · ` : ""}
                    {size(m.size)}
                  </p>
                  {m.isStandIn ? <span className="w-fit bg-accent px-1.5 text-[11px] font-bold">Stand-in</span> : null}
                  <Link href={`/admin/media/${m.id}`} className="mt-auto text-primary underline underline-offset-4">
                    Edit
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
