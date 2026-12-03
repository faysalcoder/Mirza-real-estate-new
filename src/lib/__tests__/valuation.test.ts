import { describe, it, expect } from "vitest";
import { validateValuationStep } from "@/lib/valuation";

describe("validateValuationStep", () => {
  it("step 1 needs address, type, beds and baths", () => {
    const r = validateValuationStep(1, { address: "", type: "", beds: "", baths: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(["address", "baths", "beds", "type"]);
    }
    expect(validateValuationStep(1, { address: "12 Main St, Manhasset", type: "single-family", beds: "4", baths: "2.5" }).ok).toBe(true);
  });

  it("step 2 needs condition and timeline", () => {
    const r = validateValuationStep(2, { condition: "", timeline: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["condition", "timeline"]);
    expect(validateValuationStep(2, { condition: "good", timeline: "3-6" }).ok).toBe(true);
  });

  it("step 3 needs a name, a valid email and a phone", () => {
    const r = validateValuationStep(3, { name: "J", email: "nope", phone: "123" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "name", "phone"]);
    expect(validateValuationStep(3, { name: "Jane Doe", email: "jane@example.com", phone: "516-555-0100" }).ok).toBe(true);
  });
});
