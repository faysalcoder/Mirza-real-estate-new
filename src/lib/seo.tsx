import type { Listing, Post, SiteSettings } from "@/data/types";

export const jsonLd = {
  realEstateAgent(site: SiteSettings) {
    return {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: site.brandName,
      legalName: site.legalName,
      telephone: site.phone,
      email: site.email,
      url: "https://www.mirzarealestate.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.zip,
        addressCountry: "US",
      },
      areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: a })),
      parentOrganization: { "@type": "Organization", name: site.brokerage },
      sameAs: Object.values(site.social).filter(Boolean),
    };
  },
  listing(listing: Listing, origin: string) {
    return {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: listing.title,
      url: `${origin}/listings/${listing.slug}`,
      datePosted: listing.listedAt,
      image: listing.gallery.map((g) => `${origin}${g.src}`),
      offers: { "@type": "Offer", price: listing.price, priceCurrency: "USD", availability: listing.status === "active" ? "https://schema.org/InStock" : "https://schema.org/SoldOut" },
      about: {
        "@type": "Residence",
        address: {
          "@type": "PostalAddress",
          streetAddress: listing.address.street,
          addressLocality: listing.address.city,
          addressRegion: listing.address.state,
          postalCode: listing.address.zip,
        },
        numberOfRooms: listing.beds,
        floorSize: { "@type": "QuantitativeValue", value: listing.sqft, unitCode: "FTK" },
      },
    };
  },
  post(post: Post, origin: string) {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.publishedAt,
      image: `${origin}${post.cover.src}`,
      url: `${origin}/blog/${post.slug}`,
      description: post.excerpt,
    };
  },
  breadcrumbs(items: { name: string; url: string }[]) {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
    };
  },
};

// JSON.stringify leaves "<" as is, so an editor-supplied "</script>" would close the tag; < keeps it inside the JSON.
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
