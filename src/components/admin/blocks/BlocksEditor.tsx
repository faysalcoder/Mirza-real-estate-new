"use client";

import { useId, useState } from "react";
import type { MediaItem } from "@/app/admin/(panel)/media/actions";
import type { StoredBlock } from "@/db/shapes";
import { leadTypes } from "@/lib/leads";
import { ListEditor } from "../ListEditor";
import { MediaPicker } from "../MediaPicker";
import { RichTextEditor } from "../RichTextEditor";
import { moveItem } from "../ReorderList";

type Block = StoredBlock;
type Keyed = { key: string; block: Block };
type Patch = (patch: Partial<Block>) => void;

export const BLOCK_LABELS: Record<Block["type"], { label: string; help: string }> = {
  richText: { label: "Text", help: "Headings, paragraphs, lists and links." },
  stats: { label: "Numbers", help: "Up to three figures with a label each. Publish only numbers the brokerage has confirmed." },
  steps: { label: "Steps", help: "A numbered process, for example how buying works." },
  features: { label: "Feature list", help: "Points with a tick, optionally on the green band." },
  faq: { label: "Questions and answers", help: "Questions with their answers." },
  cta: { label: "Call to action", help: "A green band with a heading and one button." },
  imageText: { label: "Photo and text", help: "A photo beside a heading and text." },
  downloadList: { label: "Downloads", help: "The forms and documents of one category from Forms and resources." },
  cards: { label: "Cards", help: "Boxes with a title, a line of text and an optional button." },
  listings: { label: "Listings", help: "Published listings: featured, the latest, or one community's." },
  leadForm: { label: "Form", help: "A contact form that sends a lead to the dashboard." },
  team: { label: "Team", help: "The active team members." },
  testimonials: { label: "Reviews", help: "Approved testimonials." },
  contactDetails: { label: "Office details", help: "Name, address, phone, email and hours from Site settings." },
  officeMap: { label: "Map", help: "The office location." },
};

function newBlock(type: Block["type"]): Block {
  switch (type) {
    case "richText": return { type, heading: "", html: "" };
    case "stats": return { type, heading: "", items: [] };
    case "steps": return { type, heading: "", items: [], layout: "cards" };
    case "features": return { type, heading: "", items: [] };
    case "faq": return { type, heading: "", items: [] };
    case "cta": return { type, heading: "", label: "Contact us", href: "/contact" };
    case "imageText": return { type, heading: "", html: "", image: 0, imageSide: "left" };
    case "downloadList": return { type, heading: "", category: "seller" };
    case "cards": return { type, heading: "", items: [], style: "card", columns: 3 };
    case "listings": return { type, heading: "Featured listings", source: "featured", limit: 3, searchLinks: true };
    case "leadForm": return { type, heading: "", formType: "contact", submitLabel: "Send my message" };
    case "team": return { type, heading: "Meet the team" };
    case "testimonials": return { type, heading: "What our clients say" };
    case "contactDetails": return { type, heading: "Contact {{brandName}}" };
    case "officeMap": return { type, heading: "Map" };
  }
}

const inputClass = "w-full border border-line bg-white px-3 py-2 focus:border-primary focus:outline-none";

function Input({ label, value, onChange, help, placeholder }: { label: string; value?: string | number; onChange: (v: string) => void; help?: string; placeholder?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}</label>
      <input id={id} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      {help ? <p className="mt-1 text-[13px] text-ink/60">{help}</p> : null}
    </div>
  );
}

function Area({ label, value, onChange }: { label: string; value?: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}</label>
      <textarea id={id} rows={3} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </div>
  );
}

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value?: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}</label>
      <select id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value as T)} className={inputClass}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked?: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 font-semibold">
      <input type="checkbox" checked={Boolean(checked)} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#143A1C]" /> {label}
    </label>
  );
}

const backgrounds = [{ value: "", label: "Automatic (alternates)" }, { value: "white", label: "White" }, { value: "paper", label: "Light grey" }] as { value: "" | "white" | "paper"; label: string }[];

function Background({ block, set }: { block: Block; set: Patch }) {
  if (!("background" in block) && (block.type === "cta" || block.type === "imageText")) return null;
  const value = ("background" in block ? block.background : undefined) ?? "";
  return <Choice label="Background" value={value as "" | "white" | "paper"} options={backgrounds} onChange={(v) => set({ background: v || undefined } as Partial<Block>)} />;
}

function Fields({ block, set, media, communityOptions, agentOptions }: { block: Block; set: Patch; media: Record<number, MediaItem>; communityOptions: { value: string; label: string }[]; agentOptions: { value: string; label: string }[] }) {
  const p = set as (patch: Record<string, unknown>) => void;
  const heading = <Input label="Section heading" value={"heading" in block ? block.heading : ""} onChange={(v) => p({ heading: v })} />;
  switch (block.type) {
    case "richText":
      return (
        <>
          {heading}
          <Choice label="Layout" value={block.layout ?? "center"} options={[{ value: "center", label: "Centred (marketing pages)" }, { value: "document", label: "Document (legal pages)" }]} onChange={(v) => p({ layout: v })} />
          {block.layout === "document" ? <Area label="Opening paragraph" value={block.intro} onChange={(v) => p({ intro: v || undefined })} /> : null}
          <RichTextEditor label="Text" defaultValue={block.html} onChange={(html) => p({ html })} help="Brand details can be written as {{email}}, {{phoneDisplay}}, {{legalName}}, {{brokerage}}, {{address}}: they are filled in from Site settings." />
        </>
      );
    case "stats":
      return <>{heading}<ListEditor label="Numbers" columns={[{ key: "value", label: "Number" }, { key: "label", label: "Label" }]} defaultValue={block.items} onChange={(v) => p({ items: v })} /></>;
    case "steps":
      return (
        <>
          {heading}
          <Area label="Intro" value={block.intro} onChange={(v) => p({ intro: v || undefined })} />
          <ListEditor label="Steps" columns={[{ key: "title", label: "Step" }, { key: "text", label: "Explanation", multiline: true }]} defaultValue={block.items} onChange={(v) => p({ items: v })} addLabel="Add a step" />
          <Choice label="Layout" value={block.layout ?? "cards"} options={[{ value: "cards", label: "Cards in a grid" }, { value: "grid", label: "Two columns" }, { value: "list", label: "One under the other" }]} onChange={(v) => p({ layout: v })} />
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Button text (optional)" value={block.button?.label} onChange={(v) => p({ button: v ? { label: v, href: block.button?.href ?? "/" } : undefined })} />
            <Input label="Button link" value={block.button?.href} onChange={(v) => p({ button: block.button ? { ...block.button, href: v } : undefined })} />
          </div>
        </>
      );
    case "features":
      return (
        <>
          {heading}
          <Area label="Intro" value={block.intro} onChange={(v) => p({ intro: v || undefined })} />
          <ListEditor label="Points" columns={[{ key: "title", label: "Point" }, { key: "text", label: "Explanation", multiline: true }]} defaultValue={block.items} onChange={(v) => p({ items: v })} addLabel="Add a point" />
          <Choice label="Colour" value={block.tone ?? "light"} options={[{ value: "light", label: "Light" }, { value: "primary", label: "Green band" }]} onChange={(v) => p({ tone: v })} />
        </>
      );
    case "faq":
      return <>{heading}<ListEditor label="Questions" columns={[{ key: "q", label: "Question" }, { key: "a", label: "Answer", multiline: true }]} defaultValue={block.items} onChange={(v) => p({ items: v })} addLabel="Add a question" /></>;
    case "cta":
      return (
        <>
          {heading}
          <Input label="Line under the heading" value={block.text} onChange={(v) => p({ text: v || undefined })} />
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Button text" value={block.label} onChange={(v) => p({ label: v })} />
            <Input label="Button link" value={block.href} onChange={(v) => p({ href: v })} help="A site address like /contact, or a full link." />
          </div>
        </>
      );
    case "imageText":
      return (
        <>
          {heading}
          <MediaPicker label="Photo" defaultItem={block.image ? media[block.image] : null} onChange={(m) => p({ image: m?.id ?? 0 })} />
          <RichTextEditor label="Text" defaultValue={block.html} onChange={(html) => p({ html })} />
          <div className="grid gap-4 md:grid-cols-2">
            <Choice label="Photo side" value={block.imageSide ?? "left"} options={[{ value: "left", label: "Left" }, { value: "right", label: "Right" }]} onChange={(v) => p({ imageSide: v })} />
            <Choice label="Colour" value={block.tone ?? "light"} options={[{ value: "light", label: "White" }, { value: "paper", label: "Light grey" }, { value: "primary", label: "Green" }]} onChange={(v) => p({ tone: v })} />
          </div>
        </>
      );
    case "downloadList":
      return <>{heading}<Choice label="Which documents" value={block.category} options={[{ value: "seller", label: "Seller" }, { value: "buyer", label: "Buyer" }, { value: "compliance", label: "Compliance" }, { value: "tools", label: "Tools" }]} onChange={(v) => p({ category: v })} /></>;
    case "cards":
      return (
        <>
          {heading}
          <Area label="Intro" value={block.intro} onChange={(v) => p({ intro: v || undefined })} />
          <ListEditor label="Cards" columns={[{ key: "title", label: "Card title" }, { key: "text", label: "Card text", multiline: true }, { key: "label", label: "Button text" }, { key: "href", label: "Button link" }]} defaultValue={block.items} onChange={(v) => p({ items: v })} addLabel="Add a card" />
          <div className="grid gap-4 md:grid-cols-2">
            <Choice label="Card style" value={block.style ?? "card"} options={[{ value: "card", label: "White cards" }, { value: "accent-top", label: "Gold line on top" }, { value: "accent-left", label: "Gold line on the left" }]} onChange={(v) => p({ style: v })} />
            <Choice label="Columns" value={String(block.columns ?? 3) as "2" | "3"} options={[{ value: "3", label: "Three" }, { value: "2", label: "Two" }]} onChange={(v) => p({ columns: Number(v) })} />
          </div>
        </>
      );
    case "listings":
      return (
        <>
          {heading}
          <div className="grid gap-4 md:grid-cols-3">
            <Choice label="Which listings" value={block.source} options={[{ value: "featured", label: "Featured" }, { value: "latest", label: "The latest" }, { value: "community", label: "One community" }]} onChange={(v) => p({ source: v })} />
            {block.source === "community" ? <Choice label="Community" value={block.communitySlug ?? ""} options={[{ value: "", label: "Choose one" }, ...communityOptions]} onChange={(v) => p({ communitySlug: v || undefined })} /> : null}
            <Input label="How many" value={block.limit} onChange={(v) => p({ limit: Math.max(1, Math.min(12, Number(v) || 3)) })} />
          </div>
          <Check label="Show 'See all our listings' and 'Search every MLS listing' buttons" checked={block.searchLinks} onChange={(v) => p({ searchLinks: v })} />
        </>
      );
    case "leadForm":
      return (
        <>
          {heading}
          <Area label="Intro" value={block.intro} onChange={(v) => p({ intro: v || undefined })} />
          <div className="grid gap-4 md:grid-cols-2">
            <Choice label="Kind of lead" value={block.formType} options={leadTypes.map((t) => ({ value: t, label: t.replace(/-/g, " ") }))} onChange={(v) => p({ formType: v })} />
            <Input label="Button text" value={block.submitLabel} onChange={(v) => p({ submitLabel: v })} />
          </div>
          <Check label="Show the office phone under the intro" checked={block.showPhone} onChange={(v) => p({ showPhone: v })} />
          <Input label="Questions heading" value={block.faqHeading} onChange={(v) => p({ faqHeading: v || undefined })} />
          <ListEditor label="Questions beside the form" columns={[{ key: "q", label: "Question" }, { key: "a", label: "Answer", multiline: true }]} defaultValue={block.faq ?? []} onChange={(v) => p({ faq: v.length ? v : undefined })} addLabel="Add a question" />
        </>
      );
    case "testimonials":
      return <>{heading}<Choice label="Whose reviews" value={block.agentSlug ?? ""} options={[{ value: "", label: "The whole team" }, ...agentOptions]} onChange={(v) => p({ agentSlug: v || undefined })} /></>;
    case "team":
    case "contactDetails":
    case "officeMap":
      return heading;
  }
}

/** The page's sections, in order. Posts them as JSON under `json:blocks`. */
export function BlocksEditor({ defaultBlocks, media, communityOptions, agentOptions }: { defaultBlocks: Block[]; media: Record<number, MediaItem>; communityOptions: { value: string; label: string }[]; agentOptions: { value: string; label: string }[] }) {
  const [items, setItems] = useState<Keyed[]>(() => defaultBlocks.map((block, i) => ({ key: `b${i}-${block.type}`, block })));
  const addId = useId();
  const update = (key: string, patch: Partial<Block>) => setItems((xs) => xs.map((x) => (x.key === key ? { ...x, block: { ...x.block, ...patch } as Block } : x)));
  return (
    <div className="space-y-4">
      {items.map(({ key, block }, i) => {
        const meta = BLOCK_LABELS[block.type];
        const title = "heading" in block && block.heading ? ` — ${block.heading}` : "";
        return (
          <fieldset key={key} className="space-y-4 border border-line bg-white p-5 shadow-card">
            <legend className="sr-only">{`Section ${i + 1}: ${meta.label}${title}`}</legend>
            <div className="flex flex-wrap items-start justify-between gap-3" aria-hidden="false">
              <div>
                <p className="font-semibold">{`Section ${i + 1}: ${meta.label}`}<span className="font-normal text-ink/60">{title}</span></p>
                <p className="text-[13px] text-ink/60">{meta.help}</p>
              </div>
              <span className="flex gap-1 text-[13px]">
                <button type="button" disabled={i === 0} onClick={() => setItems((xs) => moveItem(xs, i, i - 1))} className="border border-line px-2 py-1 disabled:opacity-40" aria-label={`Move section ${i + 1} up`}>Up</button>
                <button type="button" disabled={i === items.length - 1} onClick={() => setItems((xs) => moveItem(xs, i, i + 1))} className="border border-line px-2 py-1 disabled:opacity-40" aria-label={`Move section ${i + 1} down`}>Down</button>
                <button type="button" onClick={() => { if (window.confirm("Remove this section from the page?")) setItems((xs) => xs.filter((x) => x.key !== key)); }} className="px-2 py-1 text-red-700 underline" aria-label={`Remove section ${i + 1}`}>Remove</button>
              </span>
            </div>
            <Fields block={block} set={(patch) => update(key, patch)} media={media} communityOptions={communityOptions} agentOptions={agentOptions} />
            <Background block={block} set={(patch) => update(key, patch)} />
          </fieldset>
        );
      })}
      <div className="flex items-center gap-3 border border-dashed border-line bg-white p-4">
        <label htmlFor={addId} className="font-semibold">Add a section</label>
        <select
          id={addId}
          value=""
          onChange={(e) => {
            const type = e.target.value as Block["type"];
            if (type) setItems((xs) => [...xs, { key: `n${Date.now()}-${type}`, block: newBlock(type) }]);
          }}
          className="border border-line px-3 py-2"
        >
          <option value="">Choose a section to add…</option>
          {(Object.keys(BLOCK_LABELS) as Block["type"][]).map((t) => <option key={t} value={t}>{BLOCK_LABELS[t].label}</option>)}
        </select>
      </div>
      <input type="hidden" name="json:blocks" value={JSON.stringify(items.map((x) => x.block))} />
    </div>
  );
}
