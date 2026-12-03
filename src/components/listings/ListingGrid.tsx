import type { Listing } from "@/data/types";
import { ListingCard } from "./ListingCard";
import { ListingEmptyState } from "./ListingEmptyState";

// A wrapping row that centres a short last row, as the model does, instead of leaving empty grid cells.
const itemWidth = {
  2: "w-full sm:w-[calc(50%-12px)]",
  3: "w-full sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]",
  4: "w-full sm:w-[calc(50%-12px)] lg:w-[calc((100%-72px)/4)]",
} as const;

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
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {listings.map((l) => (
        <div key={l.id} className={itemWidth[columns]}>
          <ListingCard listing={l} brokerage={brokerage} />
        </div>
      ))}
    </div>
  );
}
