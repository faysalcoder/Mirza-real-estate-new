import { Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/data/types";
import { daysAgo, formatNumber, formatPrice, statusLabel } from "@/lib/format";
import { getNow } from "@/lib/now";

export async function ListingCard({ listing, brokerage }: { listing: Listing; brokerage: string }) {
  const now = new Date(await getNow());
  const cover = listing.gallery[0];
  const badge = listing.featured && listing.status === "active" ? "Featured" : statusLabel[listing.status];
  return (
    <article className="flex flex-col bg-white shadow-card">
      <Link href={`/listings/${listing.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : null}
        <span className="display absolute left-0 top-0 bg-primary px-3 py-1.5 text-[13px] leading-tight tracking-[0.08em] text-white">
          {badge}
          {listing.openHouse ? (
            <>
              <br />
              {listing.openHouse}
            </>
          ) : null}
        </span>
        {listing.isStandIn ? (
          <span className="display absolute bottom-0 right-0 bg-accent px-2 py-1 text-[11px] tracking-[0.08em] text-ink">
            Sample
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col items-center px-4 pt-4 text-center">
        <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
        <h3 className="mt-3 text-[16px] leading-tight tracking-[0.04em]">
          <Link href={`/listings/${listing.slug}`} className="hover:text-primary">
            {listing.address.street}
            <br />
            {listing.address.city}, {listing.address.state} {listing.address.zip}
          </Link>
        </h3>
        <dl className="display mt-4 flex w-full justify-between px-2 text-[13px] tracking-[0.04em]">
          <div className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Beds</dt>
            <dd>{listing.beds}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Baths</dt>
            <dd>{listing.baths}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Square feet</dt>
            <dd>{formatNumber(listing.sqft)}</dd>
          </div>
        </dl>
      </div>
      <p className="display mt-4 bg-primary py-2 text-center text-[24px] tracking-[0.04em] text-white">
        {formatPrice(listing.price)}
      </p>
      <p className="display py-3 text-center text-[12px] tracking-[0.08em]">
        {daysAgo(listing.listedAt, now)}
        <br />
        <span className="text-ink/60">Listing courtesy of {brokerage}</span>
      </p>
    </article>
  );
}
