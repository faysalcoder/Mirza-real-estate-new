import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";

export default function NotAllowedPage() {
  return (
    <div>
      <PageHeader title="Not available to your account" intro="This screen is for admins. Ask an admin if you need a change made here." />
      <Link href="/admin" className="text-primary underline underline-offset-4">
        Back to the overview
      </Link>
    </div>
  );
}
