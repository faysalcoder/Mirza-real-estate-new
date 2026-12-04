import { describe, expect, it } from "vitest";
import { fillTokens } from "@/lib/tokens";
import { site } from "@/db/seed-data/site";

// Rich text can name brand values as {{tokens}} so a change in Site settings reaches every page that mentions them.
describe("fillTokens", () => {
  it("fills known tokens from the site settings, escaped", () => {
    const out = fillTokens("<p>Email {{email}}, call {{phoneDisplay}}. {{legalName}} with {{brokerage}}. {{address}}</p>", {
      ...site,
      legalName: "Mirza & Co <Advisors>",
    });
    expect(out).toBe(
      "<p>Email mirza@mirzarealestate.com, call (516) 373-8609. Mirza &amp; Co &lt;Advisors&gt; with eXp Realty. 1129 Northern Blvd, Manhasset, NY 11030</p>",
    );
  });
  it("leaves unknown tokens as they are", () => {
    expect(fillTokens("{{nope}} {{ email }}", site)).toBe("{{nope}} {{ email }}");
  });
});
