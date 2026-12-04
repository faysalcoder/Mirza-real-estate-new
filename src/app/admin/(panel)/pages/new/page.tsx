import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";
import { savePage } from "../actions";
import { pageOptions } from "../options";
import { PageForm } from "../PageForm";

export default async function NewPagePage() {
  await requireUser();
  return (
    <div>
      <Link href="/admin/pages" className="text-primary underline underline-offset-4">← Pages</Link>
      <div className="mt-4"><PageHeader title="Create a page" intro="Saved as a draft. Add it to the menu in Navigation once it is published." /></div>
      <PageForm action={savePage.bind(null, null)} values={null} hero={null} {...await pageOptions()} />
    </div>
  );
}
