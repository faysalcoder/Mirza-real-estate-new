import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";
import { saveCommunity } from "../actions";
import { CommunityForm } from "../CommunityForm";

export default async function NewCommunityPage() {
  await requireUser();
  return (
    <div>
      <Link href="/admin/communities" className="text-primary underline underline-offset-4">← Communities</Link>
      <div className="mt-4"><PageHeader title="Add a community" intro="Saved as a draft until you publish it." /></div>
      <CommunityForm action={saveCommunity.bind(null, null)} values={null} hero={null} gallery={[]} />
    </div>
  );
}
