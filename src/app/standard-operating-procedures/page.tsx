import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Standardized operating procedures",
  description: "New York State standardized operating procedures for prospective homebuyers, as required by Real Property Law 442-h.",
};

// The three disclosures below are the brokerage's policy and must be confirmed by the client and
// their broker before launch (spec 7.10). The page carries data-review="pending" until then.
export default async function SopPage() {
  const site = await getSite();
  return (
    <LegalPage
      title="Standardized operating procedures"
      intro={`In accordance with New York State Real Property Law Section 442-h, ${site.legalName} (${site.brokerage}) discloses the following standardized operating procedures for prospective homebuyers.`}
      reviewPending
    >
      <h2>1. Identification</h2>
      <p>Prospective clients are not required to show identification before receiving services. Identification may be requested at a later stage, for example before a private showing, where a seller requires it, or as required by law.</p>
      <h2>2. Exclusive representation agreement</h2>
      <p>Prospective buyers are not required to sign an exclusive brokerage agreement before receiving services. An agreement may be offered and, if signed, will set out the terms of representation and compensation.</p>
      <h2>3. Pre-approval for a mortgage loan</h2>
      <p>Prospective buyers are not required to provide a mortgage pre-approval before receiving services. A seller may require proof of financing or funds before accepting an offer or scheduling a showing, and we will tell you when that is the case.</p>
      <p>These procedures are applied uniformly to every prospective client. A copy is available at our office at {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}, and on request by email.</p>
    </LegalPage>
  );
}
