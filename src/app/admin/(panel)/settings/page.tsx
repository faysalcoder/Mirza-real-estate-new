import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireRole } from "@/lib/admin/guard";

export default async function Page() {
  await requireRole("admin");
  return <PageHeader title="Site settings" intro="Business details, contact information, links and compliance text used across the site." />;
}
