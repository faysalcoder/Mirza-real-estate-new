"use client";

import { ConfirmButton } from "@/components/admin/ui/ConfirmButton";

export function DeleteListing({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action} className="bg-white p-5 shadow-card">
      <h2 className="font-semibold">Delete this listing</h2>
      <p className="mb-3 text-ink/70">It disappears from the site and the dashboard. Leads about it are kept.</p>
      <ConfirmButton message="Delete this listing? This cannot be undone.">Delete listing</ConfirmButton>
    </form>
  );
}
