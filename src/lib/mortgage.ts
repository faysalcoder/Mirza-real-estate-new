export function monthlyPayment({
  price,
  downPercent,
  ratePercent,
  years,
  taxesYearly = 0,
  hoaMonthly = 0,
}: {
  price: number;
  downPercent: number;
  ratePercent: number;
  years: number;
  taxesYearly?: number;
  hoaMonthly?: number;
}): number {
  const principal = Math.max(0, price * (1 - downPercent / 100));
  const n = Math.max(1, Math.round(years * 12));
  const r = ratePercent / 100 / 12;
  const pi = r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
  return pi + taxesYearly / 12 + hoaMonthly;
}
