"use client";

import type { MediaItem } from "../media/actions";
import { ListEditor } from "@/components/admin/ListEditor";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { PublishBar } from "@/components/admin/PublishBar";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { FieldGroup, TextArea, TextField, Toggle } from "@/components/admin/form/Field";
import { ItemForm } from "@/components/admin/form/ItemForm";
import type { ActionResult } from "@/lib/admin/types";

export type TeamValues = {
  name: string;
  slug: string;
  title: string;
  license: string | null;
  phone: string;
  email: string;
  shortBio: string;
  bioHtml: string;
  languages: string[];
  social: { instagram?: string; facebook?: string; linkedin?: string; youtube?: string };
  reviewUrl: string | null;
  active: boolean;
};

export function TeamForm({ action, values, photo, savedBy, initialMessage }: { action: (p: ActionResult | null, f: FormData) => Promise<ActionResult>; values: TeamValues | null; photo: MediaItem | null; savedBy?: string; initialMessage?: string }) {
  const v = values;
  return (
    <ItemForm action={action} initialMessage={initialMessage}>
      <FieldGroup title="Basics">
        <TextField name="name" label="Name" required defaultValue={v?.name} />
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="title" label="Job title" required defaultValue={v?.title} help="For example Associate Broker, Team Lead." />
          <TextField name="license" label="Licence number" defaultValue={v?.license} />
          <TextField name="phone" label="Phone" required type="tel" defaultValue={v?.phone} />
          <TextField name="email" label="Email" required type="email" defaultValue={v?.email} />
        </div>
        <Toggle name="active" label="Active (shown on the site)" defaultChecked={v ? v.active : true} help="Untick to hide someone without deleting them." />
      </FieldGroup>
      <FieldGroup title="Photo">
        <MediaPicker name="photoMediaId" label="Portrait" defaultItem={photo} help="A head-and-shoulders photo; it is cropped from the top." />
      </FieldGroup>
      <FieldGroup title="About">
        <TextArea name="shortBio" label="Short bio" required rows={3} defaultValue={v?.shortBio} help="One or two sentences for the team cards." />
        <RichTextEditor name="bioHtml" label="Full bio" defaultValue={v?.bioHtml} />
        <ListEditor name="languages" label="Languages" columns={[{ key: "text", label: "Language", placeholder: "Bengali" }]} defaultValue={v?.languages} addLabel="Add a language" />
      </FieldGroup>
      <FieldGroup title="Links" help="Full addresses starting with https://">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="instagram" label="Instagram" defaultValue={v?.social.instagram} />
          <TextField name="facebook" label="Facebook" defaultValue={v?.social.facebook} />
          <TextField name="linkedin" label="LinkedIn" defaultValue={v?.social.linkedin} />
          <TextField name="youtube" label="YouTube" defaultValue={v?.social.youtube} />
          <TextField name="reviewUrl" label="Where clients write a review" defaultValue={v?.reviewUrl} help="For example the Zillow profile. Used by the Write me a review button." />
        </div>
      </FieldGroup>
      <FieldGroup title="Advanced">
        <TextField name="slug" label="Web address" defaultValue={v?.slug} help="Made from the name when empty." />
      </FieldGroup>
      <PublishBar publicHref={v?.active ? `/about/team/${v.slug}` : undefined} savedBy={savedBy} />
    </ItemForm>
  );
}
