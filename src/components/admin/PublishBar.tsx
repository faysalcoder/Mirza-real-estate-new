"use client";

import Link from "next/link";
import { useFormState } from "./form/ItemForm";

/**
 * The save bar of an edit screen. Save keeps the current visibility (on a published item it updates the live site
 * at once). With `published` given, Publish / Unpublish save and change visibility in one step (posted as
 * intent=publish|unpublish).
 */
export function PublishBar({
  published,
  previewHref,
  publicHref,
  savedBy,
  saveLabel = "Save",
  publishLabel = "Publish",
  unpublishLabel = "Unpublish (hide from the site)",
  badgeLabels,
  canUnpublish = true,
}: {
  published?: boolean;
  previewHref?: string;
  publicHref?: string;
  savedBy?: string;
  saveLabel?: string;
  publishLabel?: string;
  unpublishLabel?: string;
  badgeLabels?: [string, string];
  /** False for pages that must stay published (the site's own pages). */
  canUnpublish?: boolean;
}) {
  const { pending } = useFormState();
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap items-center gap-3 border-t border-line bg-white px-5 py-3 shadow-card">
      <button type="submit" name="intent" value="save" disabled={pending} className="bg-primary px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {pending ? "Saving…" : saveLabel}
      </button>
      {published === undefined ? null : published ? (!canUnpublish ? null : (
        <button type="submit" name="intent" value="unpublish" disabled={pending} className="border border-line px-4 py-2.5 hover:bg-paper">
          {unpublishLabel}
        </button>
      )) : (
        <button type="submit" name="intent" value="publish" disabled={pending} className="border border-primary px-4 py-2.5 font-semibold text-primary hover:bg-paper">
          {publishLabel}
        </button>
      )}
      {previewHref ? <Link href={previewHref} target="_blank" className="text-primary underline underline-offset-4">Preview</Link> : null}
      {publicHref && published ? <a href={publicHref} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">View on the site</a> : null}
      {published !== undefined ? <StatusBadge published={published} labels={badgeLabels} /> : null}
      {savedBy ? <span className="ml-auto text-[13px] text-ink/60">{savedBy}</span> : null}
    </div>
  );
}

export function StatusBadge({ published, labels = ["Draft", "Published"] }: { published: boolean; labels?: [string, string] }) {
  return (
    <span className={`inline-block px-2 py-0.5 text-[12px] font-bold ${published ? "bg-primary text-white" : "bg-paper text-ink/70"}`}>
      {published ? labels[1] : labels[0]}
    </span>
  );
}
