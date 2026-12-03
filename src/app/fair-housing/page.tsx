import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Fair housing notice",
  description: "Your rights under federal and New York State fair housing law, and how to file a complaint.",
};

export default async function FairHousingPage() {
  const site = await getSite();
  return (
    <LegalPage
      title="Fair housing notice"
      intro="Federal, State and local fair housing laws protect individuals from housing discrimination. It is unlawful to discriminate based on certain protected characteristics, which include, but are not limited to: race, creed, color, national origin, sexual orientation, gender identity or expression, military status, sex, age, disability, marital status, lawful source of income or familial status."
      reviewPending
    >
      <p>Real estate professionals must also comply with all fair housing laws. They may not discriminate on the basis of any protected characteristic, must not steer clients toward or away from neighborhoods, must not deny or change the terms of a transaction, and must not make statements that indicate a preference based on a protected characteristic.</p>
      <h2>If you believe you have been discriminated against</h2>
      <ul>
        <li>New York State Division of Human Rights: (888) 392-3644, dhr.ny.gov</li>
        <li>New York State Department of State, Division of Licensing Services: (518) 474-4429, dos.ny.gov</li>
        <li>U.S. Department of Housing and Urban Development: (800) 669-9777, hud.gov</li>
      </ul>
      <p>
        The official New York State Fair Housing Notice is available as a PDF:{" "}
        <a href={site.fairHousingUrl} className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">
          New York State Housing and Anti-Discrimination Disclosure
        </a>
        . A copy is also in our <a href="/resources" className="text-primary underline underline-offset-4">forms and disclosures</a>.
      </p>
      <p>{site.legalName} ({site.brokerage}) is committed to equal housing opportunity.</p>
    </LegalPage>
  );
}
