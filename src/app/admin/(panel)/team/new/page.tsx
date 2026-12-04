import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";
import { saveTeamMember } from "../actions";
import { TeamForm } from "../TeamForm";

export default async function NewTeamMemberPage() {
  await requireUser();
  return (
    <div>
      <Link href="/admin/team" className="text-primary underline underline-offset-4">← Team</Link>
      <div className="mt-4"><PageHeader title="Add a team member" /></div>
      <TeamForm action={saveTeamMember.bind(null, null)} values={null} photo={null} />
    </div>
  );
}
