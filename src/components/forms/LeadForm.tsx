"use client";

import { useActionState, useId } from "react";
import { submitLead, type LeadState } from "@/app/actions/leads";
import { TurnstileSlot } from "./TurnstileSlot";
import type { LeadType } from "@/lib/leads";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
};

const defaultFields: Field[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "message", label: "Message", type: "textarea" },
];

const initial: LeadState = { status: "idle" };

export function LeadForm({
  type,
  submitLabel,
  fields = defaultFields,
  hidden = {},
  intro,
  compact,
  tone = "light",
}: {
  type: LeadType;
  submitLabel: string;
  fields?: Field[];
  hidden?: Record<string, string | undefined>;
  intro?: string;
  compact?: boolean;
  tone?: "light" | "paper";
}) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const base = useId();

  if (state.status === "success") {
    return (
      <div className={`${tone === "paper" ? "bg-paper" : "bg-white"} p-8 text-center shadow-card`}>
        <p role="status" className="display text-[22px] tracking-[0.04em] text-primary">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={action} className={`${tone === "paper" ? "bg-paper" : "bg-white"} ${compact ? "p-6" : "p-8"} shadow-card`} noValidate>
      {intro ? <p className="mb-5 font-body text-[15px] leading-7 text-ink/80">{intro}</p> : null}
      <input type="hidden" name="type" value={type} />
      {Object.entries(hidden).map(([k, v]) =>
        v ? <input key={k} type="hidden" name={k} value={v} /> : null,
      )}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${base}-company`}>Company</label>
        <input id={`${base}-company`} type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {fields.map((f) => {
          const id = `${base}-${f.name}`;
          const error = state.errors?.[f.name];
          const wide = f.type === "textarea" || f.type === "select";
          const common = {
            id,
            name: f.name,
            required: f.required,
            defaultValue: state.values?.[f.name] ?? (f.type === "select" ? "" : undefined),
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-err` : undefined,
            className:
              "w-full border border-line bg-white px-3 py-3 font-body text-[16px] text-ink focus:border-primary focus:outline-none",
          };
          return (
            <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
              <label htmlFor={id} className="display mb-1 block text-[15px] tracking-[0.08em]">
                {f.label}
                {f.required ? <span className="ml-1 text-[11px] text-ink/60">(required)</span> : null}
              </label>
              {f.type === "textarea" ? (
                <textarea {...common} rows={4} placeholder={f.placeholder} />
              ) : f.type === "select" ? (
                <select {...common}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  {...common}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  inputMode={f.type === "tel" ? "tel" : undefined}
                />
              )}
              {error ? (
                <p id={`${id}-err`} className="mt-1 font-body text-[13px] text-red-700">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
      <p className="mt-4 font-body text-[12px] leading-5 text-ink/60">
        By sending this form you agree to be contacted by the Mirza team by phone, text or email about your request.
        Message and data rates may apply.
      </p>
      <TurnstileSlot />
      <div className="mt-5">
        <button
          type="submit"
          disabled={pending}
          className="display w-full bg-primary px-6 py-4 text-[18px] tracking-[0.08em] text-white transition-colors hover:bg-accent hover:text-ink disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Sending" : submitLabel}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 font-body text-[14px] text-red-700">
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
