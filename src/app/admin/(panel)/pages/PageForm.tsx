"use client";

import type { MediaItem } from "../media/actions";
import type { StoredBlock } from "@/db/shapes";
import { BlocksEditor } from "@/components/admin/blocks/BlocksEditor";
import { ListEditor } from "@/components/admin/ListEditor";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { PublishBar } from "@/components/admin/PublishBar";
import { FieldGroup, SelectField, TextArea, TextField, Toggle } from "@/components/admin/form/Field";
import { ItemForm } from "@/components/admin/form/ItemForm";
import type { ActionResult } from "@/lib/admin/types";

export type PageValues = {
  id: number;
  title: string;
  slug: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string | null;
  heroSearch: boolean;
  heroButtons: { label: string; href: string }[] | null;
  reviewStatus: "pending" | "approved";
  blocks: StoredBlock[];
  published: boolean;
  builtIn: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
};

export function PageForm({ action, values, path, hero, media, communityOptions, agentOptions, savedBy, initialMessage }: { action: (p: ActionResult | null, f: FormData) => Promise<ActionResult>; values: PageValues | null; path?: string; hero: MediaItem | null; media: Record<number, MediaItem>; communityOptions: { value: string; label: string }[]; agentOptions: { value: string; label: string }[]; savedBy?: string; initialMessage?: string }) {
  const v = values;
  return (
    <ItemForm action={action} initialMessage={initialMessage}>
      <FieldGroup title="Page">
        <TextField name="title" label="Page title" required defaultValue={v?.title} help="Shown in the browser tab and in lists." />
        {v?.builtIn ? (
          <p className="text-[14px] text-ink/70">Web address: <code>{path}</code> (one of the site&apos;s own pages; it cannot change).</p>
        ) : (
          <TextField name="slug" label="Web address" defaultValue={v?.slug} help="The page lives at /<web address>. Lowercase letters, numbers and dashes, for example open-house-tips. Made from the title when empty." />
        )}
        <TextArea name="description" label="Summary" required rows={2} defaultValue={v?.description} help="One sentence about the page, used by search engines." />
        <SelectField name="reviewStatus" label="Review status" defaultValue={v?.reviewStatus ?? "approved"} placeholder="Choose" options={[{ value: "pending", label: "Needs client or brokerage review" }, { value: "approved", label: "Approved" }]} help="A reminder for the launch checklist; it does not hide the page." />
      </FieldGroup>
      <FieldGroup title="Top of the page" help="Without a photo the page opens on a plain title band.">
        <TextField name="heroTitle" label="Title in the photo band" required defaultValue={v?.heroTitle} />
        <TextField name="heroSubtitle" label="Line under the title" defaultValue={v?.heroSubtitle} />
        <MediaPicker name="heroMediaId" label="Photo" defaultItem={hero} />
        <Toggle name="heroSearch" label="Show the listing search bar" defaultChecked={v?.heroSearch} />
        <ListEditor name="heroButtons" label="Buttons (up to three)" columns={[{ key: "label", label: "Button text" }, { key: "href", label: "Button link" }]} defaultValue={v?.heroButtons ?? []} addLabel="Add a button" help="The first button is gold, the others outlined." />
      </FieldGroup>
      <div>
        <h2 className="mb-2 text-[18px] font-semibold">Sections</h2>
        <BlocksEditor defaultBlocks={v?.blocks ?? []} media={media} communityOptions={communityOptions} agentOptions={agentOptions} />
      </div>
      <FieldGroup title="Search engines" help="Optional. Without these, the page title and summary are used.">
        <TextField name="seoTitle" label="Search engine title" defaultValue={v?.seoTitle} />
        <TextField name="seoDescription" label="Search engine description" defaultValue={v?.seoDescription} />
      </FieldGroup>
      <PublishBar published={v ? v.published : false} canUnpublish={!v?.builtIn} previewHref={v ? `/preview/page/${v.id}` : undefined} publicHref={path} savedBy={savedBy} />
    </ItemForm>
  );
}
