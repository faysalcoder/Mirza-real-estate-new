"use client";

import type { MediaItem } from "../media/actions";
import { GalleryEditor } from "@/components/admin/GalleryEditor";
import { ListEditor } from "@/components/admin/ListEditor";
import { PublishBar } from "@/components/admin/PublishBar";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { FieldGroup, SelectField, TextField, Toggle } from "@/components/admin/form/Field";
import { ItemForm } from "@/components/admin/form/ItemForm";
import type { ActionResult } from "@/lib/admin/types";

export type ListingFormValues = {
  title: string;
  status: string;
  type: string;
  price: number | null;
  featured: boolean;
  openHouse: string | null;
  street: string;
  city: string;
  state: string;
  zip: string;
  lat: number | null;
  lng: number | null;
  beds: number | null;
  baths: number | null;
  sqft: number | null;
  lotSize: string | null;
  yearBuilt: number | null;
  taxesYearly: number | null;
  hoaMonthly: number | null;
  descriptionHtml: string;
  features: string[];
  videoUrl: string | null;
  tourUrl: string | null;
  mlsNumber: string | null;
  externalUrl: string | null;
  communityId: number | null;
  soldDate: string | null;
  soldPrice: number | null;
  seoTitle: string | null;
  seoDescription: string | null;
  slug: string;
  published: boolean;
};

const statusOptions = [
  { value: "coming-soon", label: "Coming soon" },
  { value: "active", label: "Active (for sale)" },
  { value: "under-contract", label: "Under contract" },
  { value: "sold", label: "Sold" },
];
const typeOptions = [
  { value: "single-family", label: "Single family" },
  { value: "multi-family", label: "Multi family" },
  { value: "condo", label: "Condo" },
  { value: "co-op", label: "Co-op" },
  { value: "townhouse", label: "Townhouse" },
  { value: "land", label: "Land" },
  { value: "commercial", label: "Commercial" },
  { value: "rental", label: "Rental" },
];

export function ListingForm({
  action,
  values,
  gallery,
  agents,
  agentOptions,
  communityOptions,
  savedBy,
  initialMessage,
}: {
  action: (prev: ActionResult | null, formData: FormData) => Promise<ActionResult>;
  values: ListingFormValues | null;
  gallery: MediaItem[];
  agents: number[];
  agentOptions: { id: number; name: string }[];
  communityOptions: { value: string; label: string }[];
  savedBy?: string;
  initialMessage?: string;
}) {
  const v = values;
  return (
    <ItemForm action={action} initialMessage={initialMessage}>
      <FieldGroup title="Basics">
        <TextField name="title" label="Title" required defaultValue={v?.title} help="A short headline, for example: Center-hall colonial on a quiet street." />
        <div className="grid gap-4 md:grid-cols-3">
          <SelectField name="status" label="Listing status" required defaultValue={v?.status} options={statusOptions} />
          <SelectField name="type" label="Property type" required defaultValue={v?.type} options={typeOptions} />
          <TextField name="price" label="Price" required type="text" defaultValue={v?.price} help="Dollars, numbers only, for example 899000." />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="openHouse" label="Open house" defaultValue={v?.openHouse} help="Shown on the photo, for example: Open Sat 12/06 1 to 3 pm. Leave empty when there is none." />
          <div className="pt-7">
            <Toggle name="featured" label="Featured" defaultChecked={v?.featured} help="Featured listings show first on the home page and the Buy page." />
          </div>
        </div>
      </FieldGroup>

      <FieldGroup title="Address">
        <TextField name="street" label="Street" required defaultValue={v?.street} />
        <div className="grid gap-4 md:grid-cols-3">
          <TextField name="city" label="Town or city" required defaultValue={v?.city} />
          <TextField name="state" label="State" defaultValue={v?.state ?? "NY"} />
          <TextField name="zip" label="ZIP code" required defaultValue={v?.zip} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="lat" label="Latitude" defaultValue={v?.lat} help="Until map search arrives: in Google Maps, right-click the house and copy the first number." />
          <TextField name="lng" label="Longitude" defaultValue={v?.lng} help="The second number from Google Maps." />
        </div>
      </FieldGroup>

      <FieldGroup title="Details">
        <div className="grid gap-4 md:grid-cols-3">
          <TextField name="beds" label="Bedrooms" required defaultValue={v?.beds} />
          <TextField name="baths" label="Bathrooms" required defaultValue={v?.baths} help="Halves as .5, for example 2.5." />
          <TextField name="sqft" label="Square feet" required defaultValue={v?.sqft} />
          <TextField name="lotSize" label="Lot size" defaultValue={v?.lotSize} help="For example 0.28 acre or 60 x 100." />
          <TextField name="yearBuilt" label="Year built" defaultValue={v?.yearBuilt} />
          <TextField name="taxesYearly" label="Property taxes per year" defaultValue={v?.taxesYearly} />
          <TextField name="hoaMonthly" label="HOA per month" defaultValue={v?.hoaMonthly} help="Leave empty when there is none." />
        </div>
      </FieldGroup>

      <FieldGroup title="Description and features">
        <RichTextEditor name="descriptionHtml" label="Description" defaultValue={v?.descriptionHtml} />
        <ListEditor name="features" label="Features" columns={[{ key: "text", label: "Feature", placeholder: "Renovated eat-in kitchen" }]} defaultValue={v?.features} addLabel="Add a feature" />
      </FieldGroup>

      <FieldGroup title="Photos" help="The first photo is the cover on listing cards. Use Up and Down to change the order.">
        <GalleryEditor name="gallery" label="Photos" defaultItems={gallery} />
      </FieldGroup>

      <FieldGroup title="Links">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="videoUrl" label="Video link" defaultValue={v?.videoUrl} help="YouTube or Vimeo address." />
          <TextField name="tourUrl" label="Virtual tour link" defaultValue={v?.tourUrl} />
          <TextField name="mlsNumber" label="MLS number" defaultValue={v?.mlsNumber} />
          <TextField name="externalUrl" label="Listing on another site" defaultValue={v?.externalUrl} help="For example the MLS or brokerage page." />
        </div>
      </FieldGroup>

      <FieldGroup title="Community and agents">
        <SelectField name="communityId" label="Community" defaultValue={v?.communityId} options={communityOptions} placeholder="None" help="The listing also shows on that community's page." />
        <div>
          <span className="mb-1 block font-semibold">Agents</span>
          <div className="flex flex-wrap gap-4">
            {agentOptions.map((a) => (
              <label key={a.id} className="flex items-center gap-2">
                <input type="checkbox" name="agents[]" value={a.id} defaultChecked={agents.includes(a.id)} className="h-4 w-4 accent-[#143A1C]" /> {a.name}
              </label>
            ))}
          </div>
        </div>
      </FieldGroup>

      <FieldGroup title="Sold" help="Kept private: the site shows a Sold badge, never the price it sold for.">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField name="soldDate" label="Sold date" type="date" defaultValue={v?.soldDate} />
          <TextField name="soldPrice" label="Sold price" defaultValue={v?.soldPrice} />
        </div>
      </FieldGroup>

      <FieldGroup title="Search engines" help="Optional. Without these, Google shows the title and the start of the description.">
        <TextField name="seoTitle" label="Search engine title" defaultValue={v?.seoTitle} />
        <TextField name="seoDescription" label="Search engine description" defaultValue={v?.seoDescription} />
      </FieldGroup>

      <FieldGroup title="Advanced">
        <TextField name="slug" label="Web address" defaultValue={v?.slug} help="Made from the street and town when empty. Changing it breaks old links to this listing." />
      </FieldGroup>

      <PublishBar published={v ? v.published : false} publicHref={v ? `/listings/${v.slug}` : undefined} savedBy={savedBy} />
    </ItemForm>
  );
}
