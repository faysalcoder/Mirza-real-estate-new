import type { Listing } from "@/data/types";
import { formatNumber, statusLabel, typeLabel } from "@/lib/format";

export function FactsRow({ listing }: { listing: Listing }) {
  const facts: { label: string; value: string }[] = [
    { label: "Beds", value: `${listing.beds} beds` },
    { label: "Baths", value: `${listing.baths} baths` },
    { label: "Size", value: `${formatNumber(listing.sqft)} sq ft` },
    { label: "Type", value: typeLabel[listing.type] },
    { label: "Status", value: statusLabel[listing.status] },
  ];
  if (listing.lotSize) facts.push({ label: "Lot", value: listing.lotSize });
  if (listing.yearBuilt) facts.push({ label: "Built", value: String(listing.yearBuilt) });
  if (listing.taxesYearly) facts.push({ label: "Taxes", value: `${formatNumber(listing.taxesYearly)} / yr` });
  if (listing.mlsNumber) facts.push({ label: "MLS #", value: listing.mlsNumber });
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-6 sm:grid-cols-3 lg:grid-cols-5">
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="display text-[12px] tracking-[0.1em] text-ink/60">{f.label}</dt>
          <dd className="display mt-1 text-[20px] tracking-[0.04em]">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
