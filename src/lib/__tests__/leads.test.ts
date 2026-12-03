import { describe, it, expect } from "vitest";
import { validateLead } from "@/lib/leads";

describe("validateLead", () => {
  it("rejects a missing name and a bad email with field errors", () => {
    const result = validateLead({ type: "contact", name: "", email: "not-an-email", phone: "", message: "Hi" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toMatch(/name/i);
      expect(result.errors.email).toMatch(/email/i);
    }
  });

  it("accepts a valid lead and normalises fields", () => {
    const result = validateLead({
      type: "listing-inquiry",
      name: "  Jane Doe ",
      email: "JANE@example.com",
      phone: "(516) 555-0100",
      message: "Is it still available?",
      listingSlug: "sample-colonial-manhasset",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.lead.name).toBe("Jane Doe");
      expect(result.lead.email).toBe("jane@example.com");
      expect(result.lead.listingSlug).toBe("sample-colonial-manhasset");
    }
  });

  it("treats a filled honeypot as a silent success", () => {
    const result = validateLead({ type: "contact", name: "", email: "", company: "spam inc" });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.bot).toBe(true);
  });

  it("rejects an unknown lead type", () => {
    const result = validateLead({ type: "nonsense", name: "A", email: "a@b.co" });
    expect(result.ok).toBe(false);
  });
});
