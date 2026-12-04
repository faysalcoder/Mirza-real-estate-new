import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ConfirmButton } from "@/components/admin/ui/ConfirmButton";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { db, schema } from "@/db/client";
import { requireUser } from "@/lib/admin/guard";
import { savedByLine } from "@/lib/admin/saved-by";
import { deleteTestimonial, saveTestimonial } from "../actions";
import { agentOptions } from "../options";
import { TestimonialForm } from "../TestimonialForm";

export default async function EditTestimonialPage(props: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  await requireUser();
  const id = Number((await props.params).id);
  const { created } = await props.searchParams;
  const [row] = Number.isInteger(id) ? await db.select().from(schema.testimonials).where(eq(schema.testimonials.id, id)).limit(1) : [];
  if (!row) notFound();
  const [options, savedBy] = await Promise.all([agentOptions(), savedByLine(row.updatedBy, row.updatedAt)]);
  return (
    <div>
      <Link href="/admin/testimonials" className="text-primary underline underline-offset-4">← Testimonials</Link>
      <div className="mt-4"><PageHeader title={`Review from ${row.clientName}`} /></div>
      <TestimonialForm action={saveTestimonial.bind(null, id)} values={row} agentOptions={options} savedBy={savedBy} initialMessage={created ? "Saved." : undefined} />
      <form action={deleteTestimonial.bind(null, id)} className="mt-8 bg-white p-5 shadow-card">
        <h2 className="mb-3 font-semibold">Delete this testimonial</h2>
        <ConfirmButton message="Delete this testimonial? This cannot be undone.">Delete testimonial</ConfirmButton>
      </form>
    </div>
  );
}
