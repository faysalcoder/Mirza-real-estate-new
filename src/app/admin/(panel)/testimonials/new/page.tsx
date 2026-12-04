import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";
import { saveTestimonial } from "../actions";
import { agentOptions } from "../options";
import { TestimonialForm } from "../TestimonialForm";

export default async function NewTestimonialPage() {
  await requireUser();
  return (
    <div>
      <Link href="/admin/testimonials" className="text-primary underline underline-offset-4">← Testimonials</Link>
      <div className="mt-4"><PageHeader title="Add a testimonial" /></div>
      <TestimonialForm action={saveTestimonial.bind(null, null)} values={null} agentOptions={await agentOptions()} />
    </div>
  );
}
