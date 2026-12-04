import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import type { StoredBlock } from "@/db/shapes";
import { requireUser } from "@/lib/admin/guard";
import { mediaItem } from "@/lib/admin/media-items";
import { savedByLine } from "@/lib/admin/saved-by";
import { deletePage, savePage } from "../actions";
import { pageOptions, pagePath } from "../options";
import { PageForm } from "../PageForm";

export default async function EditPagePage(props: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const { created } = await props.searchParams;
  const [row] = Number.isInteger(id) ? await db.select().from(schema.pages).where(eq(schema.pages.id, id)).limit(1) : [];
  if (!row) notFound();
  const blocks = row.blocks as StoredBlock[];
  const [hero, options, savedBy] = await Promise.all([mediaItem(row.heroMediaId), pageOptions(blocks), savedByLine(row.updatedBy, row.updatedAt)]);
  return (
    <div>
      <Link href="/admin/pages" className="text-primary underline underline-offset-4">← Pages</Link>
      <div className="mt-4"><PageHeader title={row.title} /></div>
      <PageForm action={savePage.bind(null, id)} values={{ ...row, blocks }} path={pagePath(row.slug)} hero={hero} savedBy={savedBy} initialMessage={created ? "Saved." : undefined} {...options} />
      {row.builtIn ? null : (
        <div className="mt-8">
          <DeleteForm action={deletePage.bind(null, id)} label="Delete page" confirm="Delete this page? Links to it will stop working." help="Remove it from the menu in Navigation first." />
        </div>
      )}
    </div>
  );
}
