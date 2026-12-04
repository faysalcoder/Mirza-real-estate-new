import { describe, it, expect } from "vitest";
import { jsonLd } from "@/lib/seo";
import { listings } from "@/db/seed-data/listings";
import { posts } from "@/db/seed-data/posts";
import { site } from "@/db/seed-data/site";

describe("jsonLd", () => {
  it("describes the team as a RealEstateAgent with address and phone", () => {
    const d = jsonLd.realEstateAgent(site);
    expect(d["@type"]).toBe("RealEstateAgent");
    expect(d.name).toBe(site.brandName);
    expect(d.telephone).toBe(site.phone);
    expect(d.address.addressLocality).toBe("Manhasset");
  });

  it("describes a listing with an Offer", () => {
    const d = jsonLd.listing({ ...listings[0], description: listings[0].description.join(" ") }, "https://www.mirzarealestate.com");
    expect(d["@type"]).toBe("RealEstateListing");
    expect(d.offers.price).toBe(listings[0].price);
    expect(d.url).toContain(listings[0].slug);
  });

  it("describes a post as BlogPosting", () => {
    const d = jsonLd.post({ ...posts[0], body: posts[0].body.join(" ") }, "https://www.mirzarealestate.com");
    expect(d["@type"]).toBe("BlogPosting");
    expect(d.datePublished).toBe(posts[0].publishedAt);
  });

  it("builds breadcrumbs in order", () => {
    const d = jsonLd.breadcrumbs([
      { name: "Home", url: "https://x.test/" },
      { name: "Blog", url: "https://x.test/blog" },
    ]);
    expect(d["@type"]).toBe("BreadcrumbList");
    expect(d.itemListElement[1].position).toBe(2);
  });
});
