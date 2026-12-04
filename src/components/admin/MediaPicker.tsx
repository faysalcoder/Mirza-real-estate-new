"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { listMedia, type MediaItem } from "@/app/admin/(panel)/media/actions";
import { UploadForm } from "@/app/admin/(panel)/media/UploadForm";

type Accept = "image" | "pdf";
type Pick = (accept: Accept) => Promise<MediaItem | null>;

const PickerContext = createContext<Pick | null>(null);

/** One library dialog for the whole dashboard; fields and the text editor ask it for a file. */
export function MediaPickerProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const resolver = useRef<((m: MediaItem | null) => void) | null>(null);
  const [accept, setAccept] = useState<Accept>("image");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [q, setQ] = useState("");

  const load = useCallback(async (kind: Accept, query: string) => setItems(await listMedia(kind, query)), []);

  const pick = useCallback<Pick>(
    (kind) =>
      new Promise((resolve) => {
        resolver.current = resolve;
        setAccept(kind);
        setQ("");
        void load(kind, "");
        dialog.current?.showModal();
      }),
    [load],
  );

  const finish = (m: MediaItem | null) => {
    resolver.current?.(m);
    resolver.current = null;
    dialog.current?.close();
  };

  return (
    <PickerContext.Provider value={pick}>
      {children}
      <dialog ref={dialog} aria-label="Media library" onClose={() => finish(null)} className="m-auto w-[min(960px,95vw)] bg-[#F6F7F6] p-0 backdrop:bg-black/50">
        <div className="flex items-center justify-between border-b border-line bg-white px-5 py-3">
          <h2 className="text-[18px] font-semibold">{accept === "pdf" ? "Choose a PDF" : "Choose a photo"}</h2>
          <button type="button" onClick={() => finish(null)} className="px-2 py-1">Close</button>
        </div>
        <div className="space-y-4 p-5">
          <UploadForm
            onUploaded={async (id) => {
              const list = await listMedia(accept, "");
              const chosen = list.find((m) => m.id === id);
              if (chosen) finish(chosen);
            }}
          />
          <div className="flex gap-2">
            <label htmlFor="picker-q" className="sr-only">Search the library</label>
            <input id="picker-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by file name or description" className="w-80 border border-line px-3 py-2" />
            <button type="button" onClick={() => void load(accept, q)} className="border border-line bg-white px-4 py-2">Search</button>
          </div>
          <ul className="grid max-h-[50vh] grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3 overflow-y-auto">
            {items.map((m) => (
              <li key={m.id}>
                <button type="button" onClick={() => finish(m)} className="block w-full bg-white text-left shadow-card hover:outline hover:outline-2 hover:outline-primary">
                  <span className="relative block aspect-[4/3] bg-paper">
                    {m.mime.startsWith("image/") ? <Image src={m.url} alt={m.alt} fill sizes="160px" className="object-cover" /> : <span className="flex h-full items-center justify-center font-semibold">PDF</span>}
                  </span>
                  <span className="block truncate px-2 py-1 text-[12px]">{m.originalName}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </PickerContext.Provider>
  );
}

export function useMediaPicker(): Pick | null {
  return useContext(PickerContext);
}

/** A form field holding one file from the library: shows it, and posts its id in a hidden input named `name`. */
export function MediaPicker({
  name,
  label,
  accept = "image",
  defaultItem,
  help,
  error,
  onChange,
}: {
  /** Posts the file id under this name; leave out when `onChange` holds the value (page sections). */
  name?: string;
  label: string;
  onChange?: (item: MediaItem | null) => void;
  accept?: Accept;
  defaultItem?: MediaItem | null;
  help?: string;
  error?: string;
}) {
  const pick = useMediaPicker();
  const [item, setItem] = useState<MediaItem | null>(defaultItem ?? null);
  useEffect(() => setItem(defaultItem ?? null), [defaultItem]);
  return (
    <div>
      <span className="mb-1 block font-semibold">{label}</span>
      {help ? <p className="mb-2 text-[13px] text-ink/60">{help}</p> : null}
      <div className={`flex items-center gap-4 border bg-white p-3 ${error ? "border-red-600" : "border-line"}`}>
        <span className="relative block h-20 w-28 shrink-0 bg-paper">
          {item?.mime.startsWith("image/") ? <Image src={item.url} alt={item.alt} fill sizes="112px" className="object-cover" /> : item ? <span className="flex h-full items-center justify-center text-[12px] font-semibold">PDF</span> : null}
        </span>
        <div className="min-w-0 flex-1 text-[14px]">
          <p className="truncate">{item ? item.originalName : "Nothing chosen yet"}</p>
          <div className="mt-2 flex gap-2">
            <button type="button" disabled={!pick} onClick={async () => { const m = await pick?.(accept); if (m) { setItem(m); onChange?.(m); } }} className="border border-primary px-3 py-1 text-primary">
              {item ? "Change" : "Choose"}
            </button>
            {item ? <button type="button" onClick={() => { setItem(null); onChange?.(null); }} className="px-3 py-1 text-ink/70 underline">Remove</button> : null}
          </div>
        </div>
      </div>
      {name ? <input type="hidden" name={name} value={item?.id ?? ""} /> : null}
      {error ? <p className="mt-1 text-[13px] text-red-700">{error}</p> : null}
    </div>
  );
}
