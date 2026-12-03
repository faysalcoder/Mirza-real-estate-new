import type { Listing } from "@/data/types";
import { ListingCard } from "./ListingCard";
import { ListingEmptyState } from "./ListingEmptyState";

export function ListingGrid({
  listings,
  brokerage,
  idxUrl,
  columns = 3,
}: {
  listings: Listing[];
  brokerage: string;
  idxUrl: string;
  columns?: 2 | 3 | 4;
}) {
  if (listings.length === 0) return <ListingEmptyState idxUrl={idxUrl} />;
  const cols =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-6 ${cols}`}>
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} brokerage={brokerage} />
      ))}
    </div>
  );
}
