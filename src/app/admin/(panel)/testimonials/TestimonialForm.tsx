"use client";

import { PublishBar } from "@/components/admin/PublishBar";
import { FieldGroup, SelectField, TextArea, TextField, Toggle } from "@/components/admin/form/Field";
import { ItemForm } from "@/components/admin/form/ItemForm";
import type { ActionResult } from "@/lib/admin/types";

export type TestimonialValues = {
  clientName: string;
  quote: string;
  rating: number;
  source: string;
  sourceUrl: string | null;
  serviceType: string;
  agentId: number | null;
  date: string;
  featured: boolean;
  approved: boolean;
};

export function TestimonialForm({ action, values, agentOptions, savedBy, initialMessage }: { action: (p: ActionResult | null, f: FormData) => Promise<ActionResult>; values: TestimonialValues | null; agentOptions: { value: string; label: string }[]; savedBy?: string; initialMessage?: string }) {
  const v = values;
  return (
    <ItemForm action={action} initialMessage={initialMessage}>
      <FieldGroup title="The review" help="Only approved reviews show on the site. Add a review only with the client's permission and as they wrote it.">
        <TextField name="clientName" label="Client name" required defaultValue={v?.clientName} help="As the client agreed to show it, for example Sarah K." />
        <TextArea name="quote" label="What they said" required rows={5} defaultValue={v?.quote} />
        <div className="grid gap-4 md:grid-cols-3">
          <SelectField name="rating" label="Rating" required defaultValue={v?.rating} options={[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} star${n === 1 ? "" : "s"}` }))} />
          <SelectField name="source" label="Where it was posted" required defaultValue={v?.source} options={[{ value: "zillow", label: "Zillow" }, { value: "google", label: "Google" }, { value: "facebook", label: "Facebook" }, { value: "direct", label: "Sent to us directly" }]} />
          <SelectField name="serviceType" label="What we did for them" required defaultValue={v?.serviceType} options={[{ value: "bought", label: "Bought a home" }, { value: "sold", label: "Sold a home" }, { value: "bought-and-sold", label: "Bought and sold" }, { value: "consulted", label: "Consulting" }]} />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <TextField name="date" label="Date" required type="date" defaultValue={v?.date} />
          <SelectField name="agentId" label="Agent" defaultValue={v?.agentId} options={agentOptions} placeholder="The whole team" />
          <TextField name="sourceUrl" label="Link to the review" defaultValue={v?.sourceUrl} />
        </div>
        <Toggle name="featured" label="Featured" defaultChecked={v?.featured} help="Featured reviews show first." />
      </FieldGroup>
      <PublishBar published={v ? v.approved : false} publishLabel="Approve (show on the site)" unpublishLabel="Hide from the site" badgeLabels={["Not approved", "Approved"]} savedBy={savedBy} />
    </ItemForm>
  );
}
