"use client";

import { useId, useState } from "react";
import { monthlyPayment } from "@/lib/mortgage";
import { formatPrice } from "@/lib/format";

export function MortgageCalculator({ price, taxesYearly = 0 }: { price: number; taxesYearly?: number }) {
  const id = useId();
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const payment = monthlyPayment({ price, downPercent: down, ratePercent: rate, years, taxesYearly });
  const num = (v: string, fallback: number) => (v === "" || Number.isNaN(Number(v)) ? fallback : Number(v));
  return (
    <div className="bg-paper p-6">
      <h3 className="text-[22px] tracking-[0.04em]">Monthly payment estimate</h3>
      <p data-testid="monthly-payment" className="display mt-2 text-[34px] tracking-[0.02em] text-primary">
        {formatPrice(Math.round(payment))}
        <span className="text-[16px] text-ink/60"> / month</span>
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor={`${id}-down`} className="display block text-[13px] tracking-[0.08em]">
            Down payment %
          </label>
          <input id={`${id}-down`} type="number" min={0} max={100} step={1} value={down} onChange={(e) => setDown(num(e.target.value, 0))} className="mt-1 w-full border border-line bg-white px-3 py-2 font-body text-[15px]" />
        </div>
        <div>
          <label htmlFor={`${id}-rate`} className="display block text-[13px] tracking-[0.08em]">
            Interest rate
          </label>
          <input id={`${id}-rate`} type="number" min={0} max={20} step={0.125} value={rate} onChange={(e) => setRate(num(e.target.value, 0))} className="mt-1 w-full border border-line bg-white px-3 py-2 font-body text-[15px]" />
        </div>
        <div>
          <label htmlFor={`${id}-years`} className="display block text-[13px] tracking-[0.08em]">
            Term (years)
          </label>
          <select id={`${id}-years`} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-1 w-full border border-line bg-white px-3 py-2 font-body text-[15px]">
            {[15, 20, 30].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="mt-3 font-body text-[12px] leading-5 text-ink/60">
        Principal, interest and property taxes{taxesYearly ? ` (${formatPrice(taxesYearly)} a year)` : ""}. Insurance and
        PMI not included. For an exact figure, talk to our mortgage partner.
      </p>
    </div>
  );
}
