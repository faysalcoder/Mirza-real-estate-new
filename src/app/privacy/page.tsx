import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Privacy policy and terms",
  description: "How the Mirza team collects and uses the information you share on this site.",
};

export default async function PrivacyPage() {
  const site = await getSite();
  return (
    <LegalPage title="Privacy policy and terms & conditions" reviewPending>
      <h2>What we collect</h2>
      <p>When you fill in a form on this site we collect what you type: your name, email address, phone number, the property you ask about and your message. We also collect standard web analytics (pages visited, device type, approximate location) when analytics are enabled and you have accepted them.</p>
      <h2>How we use it</h2>
      <p>We use your details to answer your request, to send the report or information you asked for, and to follow up about your real estate needs. By giving us your phone number you agree that we may call or text you about your request. Reply STOP to any text to opt out. Message and data rates may apply.</p>
      <h2>Who we share it with</h2>
      <p>We do not sell your information. We share it only with service providers that help us run this site and our business (hosting, email, our brokerage&apos;s transaction systems) and with partners you ask us to connect you with, such as a lender.</p>
      <h2>Your choices</h2>
      <p>Ask us at any time to see, correct or delete the information we hold about you by emailing {site.email}.</p>
      <h2>Terms of use</h2>
      <p>Listing information is provided for your personal, non-commercial use to identify properties you may be interested in. It is deemed reliable but not guaranteed and should be independently verified. Nothing on this site is legal, tax or financial advice.</p>
      <p>{site.legalName} is a team with {site.brokerage}. {site.licenseLine}</p>
    </LegalPage>
  );
}
