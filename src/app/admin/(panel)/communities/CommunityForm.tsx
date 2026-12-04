"use client";

import type { MediaItem } from "../media/actions";
import { GalleryEditor } from "@/components/admin/GalleryEditor";
import { ListEditor } from "@/components/admin/ListEditor";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { PublishBar } from "@/components/admin/PublishBar";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { FieldGroup, TextField, Toggle } from "@/components/admin/form/Field";
import { ItemForm } from "@/components/admin/form/ItemForm";
import type { ActionResult } from "@/lib/admin/types";

export type CommunityValues = {
  name: string;
  slug: string;
  tagline: string;
  introHtml: string;
  highlights: string[];
  lat: number | null;
  lng: number | null;
  featured: boolean;
  published: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
};

export function CommunityForm({ action, values, hero, gallery, savedBy, initialMessage }: { action: (p: ActionResult | null, f: FormData) => Promise<ActionResult>; values: CommunityValues | null; hero: MediaItem | null; gallery: MediaItem[]; savedBy?: string; initialMessage?: string }) {
  const v = values;
  return (
    <ItemForm action={action} initialMessage={initialMessage}>
      <FieldGroup title="Basics">
        <TextField name="name" label="Name" required defaultValue={v?.name} />
        <TextField name="tagline" label="Tagline" defaultValue={v?.tagline} help="One line under the name on the community page, for example: Tree-lined streets and a short ride to Manhattan." />
        <Toggle name="featured" label="Featured" defaultChecked={v?.featured} help="Featured communities show first on the home page." />
      </FieldGroup>
      <FieldGroup title="Photos">
        <MediaPicker name="heroMediaId" label="Main photo" defaultItem={hero} help="The wide photo at the top of the page and on the community tiles." />
        <GalleryEditor name="gallery" label="More photos" help="Optional. Shown as a strip on the community page." defaultItems={gallery} />
      </FieldGroup>
      <FieldGroup title="About the community">
        <RichTextEditor name="introHtml" label="Introduction" defaultValue={v?.introHtml} />
        <ListEditor name="highlights" label="Highlights" columns={[{ key: "text", label: "Highlight", placeholder: "Manhasset Union Free School District" }]} defaultValue={v?.highlights} addLabel="Add a highlight" />
      </FieldGroup>
      <FieldGroup title="Location" help="Until map search arrives: in Google Maps, right-click the town centre and copy the two numbers.">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="lat" label="Latitude" defaultValue={v?.lat} />
          <TextField name="lng" label="Longitude" defaultValue={v?.lng} />
        </div>
      </FieldGroup>
      <FieldGroup title="Search engines" help="Optional.">
        <TextField name="seoTitle" label="Search engine title" defaultValue={v?.seoTitle} />
        <TextField name="seoDescription" label="Search engine description" defaultValue={v?.seoDescription} />
      </FieldGroup>
      <FieldGroup title="Advanced">
        <TextField name="slug" label="Web address" defaultValue={v?.slug} help="Made from the name when empty. Changing it breaks old links." />
      </FieldGroup>
      <PublishBar published={v ? v.published : false} publicHref={v ? `/communities/${v.slug}` : undefined} savedBy={savedBy} />
    </ItemForm>
  );
}
