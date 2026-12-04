"use client";

import Image from "next/image";
import { useState } from "react";
import type { MediaItem } from "@/app/admin/(panel)/media/actions";
import { useMediaPicker } from "./MediaPicker";
import { moveItem, ReorderButtons } from "./ReorderList";
import { useFormState } from "./form/ItemForm";

/** An ordered set of photos from the library (the first one is the cover). Posts ids as `json:<name>`. */
export function GalleryEditor({ name, label, help, defaultItems = [] }: { name: string; label: string; help?: string; defaultItems?: MediaItem[] }) {
  const pick = useMediaPicker();
  const [items, setItems] = useState<MediaItem[]>(defaultItems);
  const error = useFormState().fieldErrors[name];
  return (
    <div>
      <span className="mb-1 block font-semibold">{label}</span>
      {help ? <p className="mb-2 text-[13px] text-ink/60">{help}</p> : null}
      <ol className={`grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3 border p-3 ${error ? "border-red-600" : "border-line"} bg-white`}>
        {items.map((m, i) => (
          <li key={m.id} className="bg-paper">
            <span className="relative block aspect-[4/3]">
              <Image src={m.url} alt={m.alt} fill sizes="180px" className="object-cover" />
              {i === 0 ? <span className="absolute left-1 top-1 bg-primary px-1.5 text-[11px] font-bold text-white">Cover</span> : null}
            </span>
            <span className="flex items-center justify-between gap-1 p-1.5">
              <ReorderButtons index={i} count={items.length} label={`photo ${i + 1}`} onMove={(a, b) => setItems((xs) => moveItem(xs, a, b))} />
              <button type="button" onClick={() => setItems((xs) => xs.filter((x) => x.id !== m.id))} className="text-[13px] text-red-700 underline" aria-label={`Remove photo ${i + 1}`}>
                Remove
              </button>
            </span>
          </li>
        ))}
        <li className="flex aspect-[4/3] items-center justify-center border border-dashed border-line">
          <button
            type="button"
            disabled={!pick}
            onClick={async () => {
              const m = await pick?.("image");
              if (m) setItems((xs) => (xs.some((x) => x.id === m.id) ? xs : [...xs, m]));
            }}
            className="border border-primary px-3 py-1.5 text-primary"
          >
            Add photos
          </button>
        </li>
      </ol>
      {error ? <p className="mt-1 text-[13px] text-red-700">{error}</p> : null}
      <input type="hidden" name={`json:${name}`} value={JSON.stringify(items.map((m) => m.id))} />
    </div>
  );
}
