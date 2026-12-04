"use client";

import { useActionState } from "react";
import type { ActionResult } from "@/lib/admin/types";
import { deleteMedia, replaceMedia, updateMedia } from "../actions";

type Media = { id: number; alt: string; credit: string | null; licence: string | null; sourceUrl: string | null; isStandIn: boolean; isImage: boolean };

function Message({ state }: { state: ActionResult | null }) {
  if (!state) return null;
  return state.ok ? <p role="status" className="text-primary">{state.message}</p> : <p role="alert" className="text-red-700">{state.error}</p>;
}

export function MediaEditForms({ item }: { item: Media }) {
  const [saved, save, saving] = useActionState<ActionResult | null, FormData>(updateMedia.bind(null, item.id), null);
  const [replaced, replace, replacing] = useActionState<ActionResult | null, FormData>(replaceMedia.bind(null, item.id), null);
  const [deleted, remove, deleting] = useActionState<ActionResult | null, FormData>(deleteMedia.bind(null, item.id), null);
  const err = (k: string) => (saved && !saved.ok ? saved.fieldErrors?.[k] : undefined);
  const input = "w-full border border-line px-3 py-2 focus:border-primary focus:outline-none";
  return (
    <div className="space-y-8">
      <form action={save} className="space-y-4 bg-white p-5 shadow-card" noValidate>
        <h2 className="text-[18px] font-semibold">Details</h2>
        {item.isImage ? (
          <div>
            <label htmlFor="alt" className="mb-1 block font-semibold">Describe the image</label>
            <input id="alt" name="alt" defaultValue={item.alt} className={input} aria-invalid={err("alt") ? true : undefined} />
            {err("alt") ? <p className="mt-1 text-[13px] text-red-700">{err("alt")}</p> : null}
          </div>
        ) : (
          <input type="hidden" name="alt" value={item.alt} />
        )}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="credit" className="mb-1 block font-semibold">Credit</label>
            <input id="credit" name="credit" defaultValue={item.credit ?? ""} placeholder="Photo by …" className={input} />
          </div>
          <div>
            <label htmlFor="licence" className="mb-1 block font-semibold">Licence</label>
            <input id="licence" name="licence" defaultValue={item.licence ?? ""} placeholder="CC BY 4.0" className={input} />
          </div>
        </div>
        <div>
          <label htmlFor="sourceUrl" className="mb-1 block font-semibold">Where it came from (link)</label>
          <input id="sourceUrl" name="sourceUrl" defaultValue={item.sourceUrl ?? ""} className={input} />
          {err("sourceUrl") ? <p className="mt-1 text-[13px] text-red-700">{err("sourceUrl")}</p> : null}
        </div>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="isStandIn" defaultChecked={item.isStandIn} /> Stand-in photo (to be replaced with the client&apos;s own)
        </label>
        <p className="text-[13px] text-ink/60">Photos with a credit are listed on the Photo credits page.</p>
        <button type="submit" disabled={saving} className="bg-primary px-5 py-2.5 font-semibold text-white disabled:opacity-60">Save</button>
        <Message state={saved} />
      </form>

      <form action={replace} className="space-y-3 bg-white p-5 shadow-card" noValidate>
        <h2 className="text-[18px] font-semibold">Replace the file</h2>
        <p className="text-ink/70">Every page that uses this file shows the new one.</p>
        <label htmlFor="replace-file" className="block font-semibold">New file</label>
        <input id="replace-file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,application/pdf" />
        <div>
          <button type="submit" disabled={replacing} className="border border-primary px-5 py-2 font-semibold text-primary disabled:opacity-60">Replace</button>
        </div>
        <Message state={replaced} />
      </form>

      <form
        action={remove}
        onSubmit={(e) => {
          if (!window.confirm("Delete this file from the library? This cannot be undone.")) e.preventDefault();
        }}
        className="space-y-3 bg-white p-5 shadow-card"
      >
        <h2 className="text-[18px] font-semibold">Delete</h2>
        <button type="submit" disabled={deleting} className="border border-red-700 px-5 py-2 font-semibold text-red-700 disabled:opacity-60">Delete this file</button>
        <Message state={deleted} />
      </form>
    </div>
  );
}
