import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";

export default async function OverviewPage() {
  const user = await requireUser();
  return <PageHeader title="Overview" intro={`Welcome, ${user.name}. Leads, listings and posts at a glance.`} />;
}
