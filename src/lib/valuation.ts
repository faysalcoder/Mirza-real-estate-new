export type ValuationData = {
  address?: string;
  unit?: string;
  type?: string;
  beds?: string;
  baths?: string;
  sqft?: string;
  condition?: string;
  timeline?: string;
  reason?: string;
  name?: string;
  email?: string;
  phone?: string;
};

export type StepResult = { ok: true } | { ok: false; errors: Record<string, string> };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const propertyTypes = [
  { value: "single-family", label: "Single family" },
  { value: "multi-family", label: "Multi family" },
  { value: "condo", label: "Condo" },
  { value: "co-op", label: "Co-op" },
  { value: "townhouse", label: "Townhouse" },
  { value: "other", label: "Other" },
];

export const conditions = [
  { value: "excellent", label: "Excellent, recently renovated" },
  { value: "good", label: "Good, well maintained" },
  { value: "fair", label: "Fair, needs some updating" },
  { value: "needs-work", label: "Needs work" },
];

export const timelines = [
  { value: "asap", label: "As soon as possible" },
  { value: "0-3", label: "Within 3 months" },
  { value: "3-6", label: "3 to 6 months" },
  { value: "6-12", label: "6 to 12 months" },
  { value: "curious", label: "Just curious about the value" },
];

export function validateValuationStep(step: 1 | 2 | 3, data: ValuationData): StepResult {
  const errors: Record<string, string> = {};
  if (step === 1) {
    if (!data.address || data.address.trim().length < 5) errors.address = "Write the property address, including the town.";
    if (!data.type) errors.type = "Choose the property type.";
    if (!data.beds || Number.isNaN(Number(data.beds)) || Number(data.beds) < 0) errors.beds = "Write the number of bedrooms.";
    if (!data.baths || Number.isNaN(Number(data.baths)) || Number(data.baths) <= 0) errors.baths = "Write the number of bathrooms.";
  }
  if (step === 2) {
    if (!data.condition) errors.condition = "Choose the condition that fits best.";
    if (!data.timeline) errors.timeline = "Choose when you plan to sell.";
  }
  if (step === 3) {
    if (!data.name || data.name.trim().length < 2) errors.name = "Write your name.";
    if (!data.email || !emailPattern.test(data.email.trim())) errors.email = "Write an email address with an @, like name@example.com.";
    if (!data.phone || data.phone.replace(/\D/g, "").length < 10) errors.phone = "Write a phone number with an area code, so we can confirm the details.";
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true };
}
