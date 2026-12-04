import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { mediaUsage } from "@/lib/admin/media";
import { MediaEditForms } from "./MediaEditForms";

export default async function MediaItemPage(props: { params: Promise<{ id: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const [item] = Number.isInteger(id) ? await db.select().from(schema.media).where(eq(schema.media.id, id)).limit(1) : [];
  if (!item) notFound();
  const uses = await mediaUsage(item.id);
  const isImage = item.mime.startsWith("image/");
  return (
    <div>
      <Link href="/admin/media" className="text-primary underline underline-offset-4">← Media library</Link>
      <div className="mt-4">
        <PageHeader title={item.originalName} intro={isImage ? `${item.width} × ${item.height} pixels` : "PDF document"} />
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] bg-white shadow-card">
            {isImage ? (
              <Image src={item.url} alt={item.alt} fill sizes="420px" className="object-contain" />
            ) : (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex h-full items-center justify-center text-primary underline">Open the PDF</a>
            )}
          </div>
          <div className="bg-white p-5 shadow-card">
            <h2 className="font-semibold">Used in</h2>
            {uses.length ? (
              <ul className="mt-2 list-disc pl-5">
                {uses.map((u) => <li key={u}>{u}</li>)}
              </ul>
            ) : (
              <p className="mt-2 text-ink/70">Not used anywhere yet.</p>
            )}
            <p className="mt-3 text-[13px] text-ink/60">Address: <code>{item.url}</code></p>
          </div>
        </div>
        <MediaEditForms item={{ id: item.id, alt: item.alt, credit: item.credit, licence: item.licence, sourceUrl: item.sourceUrl, isStandIn: item.isStandIn, isImage }} />
      </div>
    </div>
  );
}
