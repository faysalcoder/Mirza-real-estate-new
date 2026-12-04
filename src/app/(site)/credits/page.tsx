import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
// Imported at build time: a runtime readFile is uncached I/O, which Cache Components refuses to prerender.
import creditsJson from "../../../../public/images/stand-ins/credits.json";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Sources and licences of the photographs used on this site.",
};

type Credit = { file: string; use: string; title: string; author: string; licence: string; source: string };

const credits = creditsJson as Credit[];

export default function CreditsPage() {
  return (
    <LegalPage title="Photo credits" intro="Photographs of the team are the team's own. Community and sample-listing photographs are shared under the licences below via Wikimedia Commons, until the client's own photography replaces them.">
      <ul>
        {credits.map((c) => (
          <li key={c.file}>
            <a href={c.source} className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">
              {c.title.replace(/^File:/, "")}
            </a>{" "}
            by {c.author || "unknown"}, {c.licence}
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
