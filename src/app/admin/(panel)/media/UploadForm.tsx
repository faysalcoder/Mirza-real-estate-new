"use client";

import { useActionState, useEffect, useRef } from "react";
import type { ActionResult } from "@/lib/admin/types";
import { uploadMedia } from "./actions";

/** Upload a photo (with its description) or a PDF to the library. */
export function UploadForm({ onUploaded }: { onUploaded?: (id: number) => void }) {
  const [state, action, pending] = useActionState<ActionResult<{ id: number }> | null, FormData>(uploadMedia, null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) {
      form.current?.reset();
      onUploaded?.(state.data.id);
    }
  }, [state, onUploaded]);
  return (
    <form ref={form} action={action} className="flex flex-wrap items-end gap-4 bg-white p-5 shadow-card" noValidate>
      <div>
        <label htmlFor="media-file" className="mb-1 block font-semibold">Choose a file</label>
        <input id="media-file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,application/pdf" className="block text-[14px]" />
        <p className="mt-1 text-[13px] text-ink/60">Photos: JPEG, PNG, WebP or AVIF up to 10 MB. Documents: PDF up to 20 MB.</p>
      </div>
      <div className="min-w-64 flex-1">
        <label htmlFor="media-alt" className="mb-1 block font-semibold">Describe the image</label>
        <input id="media-alt" name="alt" placeholder="A brick colonial with a front porch" className="w-full border border-line px-3 py-2 focus:border-primary focus:outline-none" />
        <p className="mt-1 text-[13px] text-ink/60">Read aloud to people who cannot see the photo. Not needed for PDFs.</p>
      </div>
      <button type="submit" disabled={pending} className="bg-primary px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {pending ? "Uploading…" : "Upload"}
      </button>
      <div className="w-full">
        {state?.ok ? <p role="status" className="text-primary">{state.message}</p> : null}
        {state && !state.ok ? <p role="alert" className="text-red-700">{state.error}</p> : null}
      </div>
    </form>
  );
}
