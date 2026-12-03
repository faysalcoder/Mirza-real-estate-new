import { typeLabel } from "@/lib/format";

export type ListingSearchParams = {
  q?: string;
  beds?: string;
  baths?: string;
  minPrice?: string;
  maxPrice?: string;
  type?: string;
  status?: string;
};

const prices = [300000, 500000, 750000, 1000000, 1500000, 2000000, 3000000];

export function ListingFilters({ params }: { params: ListingSearchParams }) {
  const select = "w-full border border-line bg-white px-3 py-2.5 font-body text-[15px] text-ink";
  return (
    <form method="get" action="/listings" className="grid gap-3 bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-6">
      <div className="sm:col-span-2 lg:col-span-2">
        <label htmlFor="f-q" className="display block text-[13px] tracking-[0.08em]">
          City, neighborhood or zip
        </label>
        <input id="f-q" name="q" defaultValue={params.q ?? ""} className={select} />
      </div>
      <div>
        <label htmlFor="f-beds" className="display block text-[13px] tracking-[0.08em]">
          Beds
        </label>
        <select id="f-beds" name="beds" defaultValue={params.beds ?? ""} className={select}>
          <option value="">Any</option>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n}+
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-baths" className="display block text-[13px] tracking-[0.08em]">
          Baths
        </label>
        <select id="f-baths" name="baths" defaultValue={params.baths ?? ""} className={select}>
          <option value="">Any</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n}+
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-max" className="display block text-[13px] tracking-[0.08em]">
          Max price
        </label>
        <select id="f-max" name="maxPrice" defaultValue={params.maxPrice ?? ""} className={select}>
          <option value="">Any</option>
          {prices.map((p) => (
            <option key={p} value={p}>
              ${(p / 1000).toLocaleString()}k
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-type" className="display block text-[13px] tracking-[0.08em]">
          Type
        </label>
        <select id="f-type" name="type" defaultValue={params.type ?? ""} className={select}>
          <option value="">Any</option>
          {Object.entries(typeLabel).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-6">
        <button type="submit" className="display bg-primary px-6 py-2.5 text-[16px] tracking-[0.08em] text-white hover:bg-accent hover:text-ink">
          Apply filters
        </button>
        <a href="/listings" className="display px-4 py-2.5 text-[15px] tracking-[0.08em] text-ink/70 underline underline-offset-4">
          Clear
        </a>
      </div>
    </form>
  );
}
