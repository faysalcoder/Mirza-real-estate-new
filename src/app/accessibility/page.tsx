import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Our commitment to an accessible website and how to tell us about a problem.",
};

export default async function AccessibilityPage() {
  const site = await getSite();
  return (
    <LegalPage title="Accessibility" intro="We want everyone to be able to use this site, including people who rely on a screen reader, a keyboard or magnification.">
      <p>This site is built to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA: every image has a text alternative, every form field has a visible label, the whole site can be used with a keyboard, and text keeps a readable contrast against its background.</p>
      <h2>Tell us about a problem</h2>
      <p>If any part of this site is hard to use, or if you need listing information in another format, call us at {site.phoneDisplay} or email {site.email}. We will help directly and fix the page.</p>
    </LegalPage>
  );
}
