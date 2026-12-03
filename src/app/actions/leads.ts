"use server";

import { validateLead, type LeadInput } from "@/lib/leads";

export type LeadState = {
  status: "idle" | "success" | "error";
  errors?: Record<string, string>;
  message?: string;
  /** Submitted values, returned on error so the form can keep them (React resets forms after an action). */
  values?: Record<string, string>;
};

const successMessages: Record<string, string> = {
  contact: "Your message is in. We reply within one business day.",
  "listing-inquiry": "Your inquiry is in. We reply within one business day.",
  "buyer-consult": "Your consultation request is in. We reply within one business day.",
  "seller-consult": "Your consultation request is in. We reply within one business day.",
  consulting: "Your consultation request is in. We reply within one business day.",
  valuation: "Your valuation request is in. We'll send your report within 24 hours.",
  newsletter: "You're subscribed.",
};

function field(formData: FormData, key: string): string | undefined {
  const v = formData.get(key);
  return typeof v === "string" ? v : undefined;
}

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const extra: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (k.startsWith("extra.") && typeof v === "string") extra[k.slice(6)] = v;
  }
  const input: LeadInput = {
    type: field(formData, "type") ?? "contact",
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    message: field(formData, "message"),
    preferredContact: field(formData, "preferredContact"),
    listingSlug: field(formData, "listingSlug"),
    communitySlug: field(formData, "communitySlug"),
    agentSlug: field(formData, "agentSlug"),
    sourcePage: field(formData, "sourcePage"),
    company: field(formData, "company"),
    extra,
  };
  const result = validateLead(input);
  if (!result.ok) {
    const values: Record<string, string> = {};
    for (const [k, v] of formData.entries()) {
      if (typeof v === "string" && k !== "company") values[k] = v;
    }
    return { status: "error", errors: result.errors, message: "Check the fields marked below.", values };
  }
  if (!result.bot) {
    // Plan 3 replaces this with a Payload `leads` create and a Resend email.
    console.info("[lead]", JSON.stringify(result.lead));
  }
  return { status: "success", message: successMessages[result.lead.type] ?? successMessages.contact };
}
