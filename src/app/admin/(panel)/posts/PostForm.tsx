"use client";

import type { MediaItem } from "../media/actions";
import { ListEditor } from "@/components/admin/ListEditor";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { PublishBar } from "@/components/admin/PublishBar";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { FieldGroup, SelectField, TextArea, TextField } from "@/components/admin/form/Field";
import { ItemForm } from "@/components/admin/form/ItemForm";
import type { ActionResult } from "@/lib/admin/types";

export type PostValues = { id: number; title: string; slug: string; category: string; excerpt: string; bodyHtml: string; authorId: number | null; publishedAt: string; tags: string[]; published: boolean; seoTitle: string | null; seoDescription: string | null };

const categories = [
  { value: "buyer", label: "Buyers" },
  { value: "seller", label: "Sellers" },
  { value: "homeowner", label: "Homeowners" },
  { value: "market", label: "Market news" },
];

export function PostForm({ action, values, cover, authorOptions, today, savedBy, initialMessage }: { action: (p: ActionResult | null, f: FormData) => Promise<ActionResult>; values: PostValues | null; cover: MediaItem | null; authorOptions: { value: string; label: string }[]; today: string; savedBy?: string; initialMessage?: string }) {
  const v = values;
  return (
    <ItemForm action={action} initialMessage={initialMessage}>
      <FieldGroup title="Basics">
        <TextField name="title" label="Title" required defaultValue={v?.title} />
        <div className="grid gap-4 md:grid-cols-3">
          <SelectField name="category" label="Category" required defaultValue={v?.category} options={categories} />
          <SelectField name="authorId" label="Author" defaultValue={v?.authorId} options={authorOptions} placeholder="The team" />
          <TextField name="publishedAt" label="Publish date" required type="date" defaultValue={v?.publishedAt ?? today} help="Posts are listed newest first by this date." />
        </div>
        <MediaPicker name="coverMediaId" label="Cover photo" defaultItem={cover} help="Shown on the post cards and at the top of the post." />
        <TextArea name="excerpt" label="Excerpt" required rows={3} defaultValue={v?.excerpt} help="One or two sentences for the post cards." />
      </FieldGroup>
      <FieldGroup title="The post">
        <RichTextEditor name="bodyHtml" label="Article" defaultValue={v?.bodyHtml} help="Use Heading for sections. Images come from the media library." />
        <ListEditor name="tags" label="Tags" columns={[{ key: "text", label: "Tag", placeholder: "first-time buyers" }]} defaultValue={v?.tags} addLabel="Add a tag" />
      </FieldGroup>
      <FieldGroup title="Search engines" help="Optional.">
        <TextField name="seoTitle" label="Search engine title" defaultValue={v?.seoTitle} />
        <TextField name="seoDescription" label="Search engine description" defaultValue={v?.seoDescription} />
      </FieldGroup>
      <FieldGroup title="Advanced">
        <TextField name="slug" label="Web address" defaultValue={v?.slug} help="Made from the title when empty. Changing it breaks old links." />
      </FieldGroup>
      <PublishBar published={v ? v.published : false} previewHref={v ? `/preview/post/${v.id}` : undefined} publicHref={v ? `/blog/${v.slug}` : undefined} savedBy={savedBy} />
    </ItemForm>
  );
}
