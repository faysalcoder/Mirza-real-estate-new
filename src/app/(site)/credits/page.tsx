import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { getCredits } from "@/data";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Sources and licences of the photographs used on this site.",
};

// Built from the media library: every file with a credit (set on its page in the dashboard).
export default async function CreditsPage() {
  const credits = await getCredits();
  return (
    <LegalPage title="Photo credits" intro="Photographs of the team are the team's own. Community and sample-listing photographs are shared under the licences below via Wikimedia Commons, until the client's own photography replaces them.">
      <ul>
        {credits.map((c) => (
          <li key={c.file}>
            {c.sourceUrl ? (
              <a href={c.sourceUrl} className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                {c.credit}
              </a>
            ) : (
              c.credit
            )}
            {c.licence ? `, ${c.licence}` : ""}
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
