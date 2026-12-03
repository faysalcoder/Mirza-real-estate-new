import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ListingEmptyState({ idxUrl, compact }: { idxUrl: string; compact?: boolean }) {
  return (
    <div className={`mx-auto max-w-2xl bg-white px-6 text-center shadow-card ${compact ? "py-10" : "py-14"}`}>
      <Search className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
      <h3 className="mt-4 text-[26px] tracking-[0.04em]">No listings on the site right now</h3>
      <p className="mt-3 font-body text-[16px] leading-7 text-ink/80">
        Search every MLS listing on Long Island and in Queens, or ask us about homes that are coming soon and
        off-market.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href={idxUrl} external>
          Search every MLS listing
        </Button>
        <Button href="/contact" variant="outline-dark">
          Ask about off-market homes
        </Button>
      </div>
    </div>
  );
}
