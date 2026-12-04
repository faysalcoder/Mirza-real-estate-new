import Link from "next/link";
import { PageHeader } from "@/components/admin/ui/PageHeader";
import { requireUser } from "@/lib/admin/guard";
import { saveListing } from "../actions";
import { ListingForm } from "../ListingForm";
import { listingOptions } from "../options";

export default async function NewListingPage() {
  await requireUser();
  const options = await listingOptions();
  return (
    <div>
      <Link href="/admin/listings" className="text-primary underline underline-offset-4">← Listings</Link>
      <div className="mt-4"><PageHeader title="Add a listing" intro="Saved as a draft: it shows on the site once you publish it." /></div>
      <ListingForm action={saveListing.bind(null, null)} values={null} gallery={[]} agents={[]} {...options} />
    </div>
  );
}
