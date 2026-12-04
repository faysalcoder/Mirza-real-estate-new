import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingView } from "@/components/listings/ListingView";
import { getListing, getListings } from "@/data";
import { plainText } from "@/lib/html";
import { atLeastOne } from "@/lib/static-params";

export async function generateStaticParams() {
  return atLeastOne((await getListings()).map((l) => ({ slug: l.slug })), { slug: "none" });
}

export async function generateMetadata(props: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const listing = await getListing(slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.seoTitle || `${listing.address.street}, ${listing.address.city} ${listing.address.state}`,
    description: listing.seoDescription || plainText(listing.description),
    openGraph: { images: listing.gallery[0] ? [{ url: listing.gallery[0].src }] : [] },
  };
}

export default async function ListingPage(props: PageProps<"/listings/[slug]">) {
  const { slug } = await props.params;
  const listing = await getListing(slug);
  if (!listing) notFound();
  return <ListingView listing={listing} />;
}
