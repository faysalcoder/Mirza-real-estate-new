import type { SiteSettings } from "@/data/types";
import { escapeHtml } from "./html";

/** The {{tokens}} rich text may use; each is filled from Site settings when the page renders. */
export const TOKENS: Record<string, (s: SiteSettings) => string> = {
  brandName: (s) => s.brandName,
  legalName: (s) => s.legalName,
  brokerage: (s) => s.brokerage,
  licenseLine: (s) => s.licenseLine,
  email: (s) => s.email,
  phone: (s) => s.phone,
  phoneDisplay: (s) => s.phoneDisplay,
  address: (s) => `${s.address.street}, ${s.address.city}, ${s.address.state} ${s.address.zip}`,
  fairHousingUrl: (s) => s.fairHousingUrl,
};

export function fillTokens(html: string, site: SiteSettings): string {
  return html.replace(/\{\{([a-zA-Z]+)\}\}/g, (whole, name: string) => (TOKENS[name] ? escapeHtml(TOKENS[name](site)) : whole));
}
