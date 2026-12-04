export const leadTypes = [
  "contact",
  "valuation",
  "buyer-consult",
  "seller-consult",
  "listing-inquiry",
  "consulting",
  "newsletter",
] as const;

export type LeadType = (typeof leadTypes)[number];

/** A field on a public form (LeadForm, and the form block in the page editor). */
export type LeadField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
};

export type LeadInput = {
  type: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  preferredContact?: string;
  listingSlug?: string;
  communitySlug?: string;
  agentSlug?: string;
  sourcePage?: string;
  /** Honeypot: humans never fill this. */
  company?: string;
  extra?: Record<string, string>;
};

export type Lead = {
  type: LeadType;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  preferredContact?: string;
  listingSlug?: string;
  communitySlug?: string;
  agentSlug?: string;
  sourcePage?: string;
  extra?: Record<string, string>;
};

export type LeadValidation =
  | { ok: true; lead: Lead; bot?: boolean }
  | { ok: false; errors: Record<string, string> };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLead(input: LeadInput): LeadValidation {
  if (input.company && input.company.trim() !== "") {
    // A bot filled the honeypot. Pretend it worked and drop it.
    return {
      ok: true,
      bot: true,
      lead: { type: "contact", name: "", email: "" },
    };
  }
  const errors: Record<string, string> = {};
  const type = input.type as LeadType;
  if (!leadTypes.includes(type)) errors.type = "Unknown form type.";
  const name = (input.name ?? "").trim();
  if (name.length < 2) errors.name = "Write your name.";
  const email = (input.email ?? "").trim().toLowerCase();
  if (!emailPattern.test(email)) errors.email = "Write an email address with an @, like name@example.com.";
  const phone = (input.phone ?? "").trim();
  if (phone && phone.replace(/\D/g, "").length < 10) errors.phone = "Write a phone number with an area code.";
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    lead: {
      type,
      name,
      email,
      phone: phone || undefined,
      message: (input.message ?? "").trim() || undefined,
      preferredContact: input.preferredContact || undefined,
      listingSlug: input.listingSlug || undefined,
      communitySlug: input.communitySlug || undefined,
      agentSlug: input.agentSlug || undefined,
      sourcePage: input.sourcePage || undefined,
      extra: input.extra,
    },
  };
}
