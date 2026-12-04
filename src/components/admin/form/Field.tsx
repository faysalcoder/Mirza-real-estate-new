"use client";

import { useId } from "react";
import { useFormState } from "./ItemForm";

const inputClass = (error?: string) =>
  `w-full border bg-white px-3 py-2 focus:border-primary focus:outline-none ${error ? "border-red-600" : "border-line"}`;

type Common = { name: string; label: string; help?: string; required?: boolean };

function Shell({ id, label, help, required, error, children }: { id: string; label: string; help?: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">
        {label}
        {required ? <span aria-hidden="true" className="ml-1 text-[12px] font-normal text-ink/50">(required)</span> : null}
      </label>
      {children}
      {help ? <p id={`${id}-help`} className="mt-1 text-[13px] text-ink/60">{help}</p> : null}
      {error ? <p id={`${id}-err`} className="mt-1 text-[13px] text-red-700">{error}</p> : null}
    </div>
  );
}

function useField(name: string, required?: boolean) {
  const id = useId();
  const error = useFormState().fieldErrors[name];
  const describedBy = [error ? `${id}-err` : null, `${id}-help`].filter(Boolean).join(" ");
  return { id, error, a11y: { "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, "aria-required": required ? true : undefined } };
}

export function TextField({ name, label, help, required, defaultValue, type = "text", placeholder }: Common & { defaultValue?: string | number | null; type?: "text" | "email" | "url" | "tel" | "number" | "date"; placeholder?: string }) {
  const { id, error, a11y } = useField(name, required);
  return (
    <Shell id={id} label={label} help={help} required={required} error={error}>
      <input id={id} name={name} type={type} defaultValue={defaultValue ?? ""} placeholder={placeholder} step={type === "number" ? "any" : undefined} className={inputClass(error)} {...a11y} />
    </Shell>
  );
}

export function TextArea({ name, label, help, required, defaultValue, rows = 4 }: Common & { defaultValue?: string | null; rows?: number }) {
  const { id, error, a11y } = useField(name, required);
  return (
    <Shell id={id} label={label} help={help} required={required} error={error}>
      <textarea id={id} name={name} rows={rows} defaultValue={defaultValue ?? ""} className={inputClass(error)} {...a11y} />
    </Shell>
  );
}

export function SelectField({ name, label, help, required, defaultValue, options, placeholder = "Choose one" }: Common & { defaultValue?: string | number | null; options: { value: string; label: string }[]; placeholder?: string }) {
  const { id, error, a11y } = useField(name, required);
  return (
    <Shell id={id} label={label} help={help} required={required} error={error}>
      <select id={id} name={name} defaultValue={defaultValue == null ? "" : String(defaultValue)} className={inputClass(error)} {...a11y}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </Shell>
  );
}

export function Toggle({ name, label, help, defaultChecked }: Omit<Common, "required"> & { defaultChecked?: boolean }) {
  const { id, error } = useField(name);
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 font-semibold">
        <input id={id} name={name} type="checkbox" defaultChecked={defaultChecked} className="h-4 w-4 accent-[#143A1C]" />
        {label}
      </label>
      {help ? <p className="ml-6 mt-1 text-[13px] text-ink/60">{help}</p> : null}
      {error ? <p className="ml-6 mt-1 text-[13px] text-red-700">{error}</p> : null}
    </div>
  );
}

/** A titled group of fields on an edit screen. */
export function FieldGroup({ title, help, children }: { title: string; help?: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4 bg-white p-5 shadow-card">
      <legend className="sr-only">{title}</legend>
      <div>
        <h2 className="text-[18px] font-semibold" aria-hidden="true">{title}</h2>
        {help ? <p className="text-[13px] text-ink/60">{help}</p> : null}
      </div>
      {children}
    </fieldset>
  );
}
