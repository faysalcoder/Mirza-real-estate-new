import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireRole } from "@/lib/admin/guard";

export default async function Page() {
  await requireRole("admin");
  return <PageHeader title="Navigation" intro="The menus in the website header and footer." />;
}
