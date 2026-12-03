import { describe, it, expect } from "vitest";
import { monthlyPayment } from "@/lib/mortgage";

describe("monthlyPayment", () => {
  it("computes principal and interest for a 30-year fixed loan", () => {
    const m = monthlyPayment({ price: 500000, downPercent: 20, ratePercent: 6, years: 30 });
    expect(Math.abs(m - 2398.2)).toBeLessThan(1);
  });

  it("adds taxes and HOA when given", () => {
    const base = monthlyPayment({ price: 500000, downPercent: 20, ratePercent: 6, years: 30 });
    const withExtras = monthlyPayment({
      price: 500000,
      downPercent: 20,
      ratePercent: 6,
      years: 30,
      taxesYearly: 12000,
      hoaMonthly: 150,
    });
    expect(Math.abs(withExtras - (base + 1000 + 150))).toBeLessThan(0.01);
  });

  it("handles a zero interest rate", () => {
    expect(monthlyPayment({ price: 120000, downPercent: 0, ratePercent: 0, years: 10 })).toBeCloseTo(1000, 2);
  });
});
