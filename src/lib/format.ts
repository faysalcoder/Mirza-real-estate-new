export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function daysAgo(iso: string, now: Date = new Date()): string {
  const then = new Date(`${iso}T12:00:00Z`).getTime();
  const days = Math.max(0, Math.round((now.getTime() - then) / 86_400_000));
  if (days === 0) return "Listed today";
  if (days === 1) return "Listed 1 day ago";
  return `Listed ${days} days ago`;
}

export const statusLabel: Record<string, string> = {
  "coming-soon": "Coming soon",
  active: "Active",
  "under-contract": "Under contract",
  sold: "Sold",
};

export const typeLabel: Record<string, string> = {
  "single-family": "Single family",
  "multi-family": "Multi family",
  condo: "Condo",
  "co-op": "Co-op",
  townhouse: "Townhouse",
  land: "Land",
  commercial: "Commercial",
  rental: "Rental",
};
