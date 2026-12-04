import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireRole } from "@/lib/admin/guard";

export default async function Page() {
  await requireRole("admin");
  return <PageHeader title="Users" intro="People who can sign in to this dashboard, and what they can do." />;
}
