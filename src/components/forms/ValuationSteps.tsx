"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { submitLead, type LeadState } from "@/app/actions/leads";
import { TurnstileSlot } from "./TurnstileSlot";
import { conditions, propertyTypes, timelines, validateValuationStep, type ValuationData } from "@/lib/valuation";

const STORAGE_KEY = "mirza-valuation";
const initial: LeadState = { status: "idle" };
// Required fields per step, in screen order: focus goes to the first invalid one, or the first one of a new step.
const stepFields: Record<1 | 2 | 3, string[]> = {
  1: ["address", "type", "beds", "baths"],
  2: ["condition", "timeline"],
  3: ["name", "email", "phone"],
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1 font-body text-[13px] text-red-700">
      {message}
    </p>
  ) : null;
}

export function ValuationSteps({ instantValuationUrl }: { instantValuationUrl: string }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<ValuationData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [restored, setRestored] = useState(false);
  const [state, action, pending] = useActionState(submitLead, initial);
  const id = useId();

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { step?: 1 | 2 | 3; data?: ValuationData };
        if (saved.data) setData(saved.data);
        if (saved.step) setStep(saved.step);
      }
    } catch {
      // storage unavailable: start fresh
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data }));
    } catch {
      // ignore
    }
  }, [step, data, restored]);

  useEffect(() => {
    if (state.status === "success") {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  }, [state.status]);

  const set = (key: keyof ValuationData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [key]: e.target.value }));

  // Move focus only after a user action (Next or Back), never on first render or on restoring a saved step.
  const stepChangedByUser = useRef(false);
  useEffect(() => {
    if (!stepChangedByUser.current) return;
    stepChangedByUser.current = false;
    document.getElementById(`${id}-${stepFields[step][0]}`)?.focus();
  }, [step, id]);

  const showErrors = (found: Record<string, string>) => {
    setErrors(found);
    const first = stepFields[step].find((k) => found[k]);
    if (first) document.getElementById(`${id}-${first}`)?.focus();
  };

  const goTo = (s: 1 | 2 | 3) => {
    stepChangedByUser.current = true;
    setStep(s);
  };

  const next = () => {
    const r = validateValuationStep(step, data);
    if (!r.ok) {
      showErrors(r.errors);
      return;
    }
    setErrors({});
    goTo(step === 1 ? 2 : 3);
  };

  const fieldClass = "w-full border border-line bg-white px-3 py-3 font-body text-[16px] text-ink focus:border-primary focus:outline-none";
  const labelClass = "display mb-1 block text-[15px] tracking-[0.08em]";
  const err = (k: string) => errors[k] ?? state.errors?.[k];
  const a11y = (k: string) => ({
    "aria-invalid": err(k) ? (true as const) : undefined,
    "aria-describedby": err(k) ? `${id}-${k}-err` : undefined,
  });

  if (state.status === "success") {
    return (
      <div className="bg-white p-8 text-center shadow-card">
        <p role="status" className="display text-[24px] tracking-[0.04em] text-primary">
          {state.message}
        </p>
        <p className="mt-4 font-body text-[16px] leading-7 text-ink/80">
          One of us will look at recent sales near {data.address?.split(",")[0] ?? "your home"} and call you to confirm the details before
          we send the report. Want a number right now?
        </p>
        <a
          href={instantValuationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="display mt-5 inline-block bg-accent px-6 py-3 text-[18px] tracking-[0.08em] text-ink hover:bg-primary hover:text-white"
        >
          Get an instant online estimate
        </a>
      </div>
    );
  }

  return (
    <form
      action={action}
      className="bg-white p-6 shadow-card sm:p-8"
      noValidate
      onSubmit={(e) => {
        if (step !== 3) {
          e.preventDefault();
          next();
          return;
        }
        const r = validateValuationStep(3, data);
        if (!r.ok) {
          e.preventDefault();
          showErrors(r.errors);
        }
      }}
    >
      <ol className="display mb-6 flex justify-between text-[13px] tracking-[0.08em] text-ink/60" aria-label="Steps">
        {["Your home", "Condition and timing", "Your details"].map((label, i) => (
          <li key={label} aria-current={step === i + 1 ? "step" : undefined} className={step === i + 1 ? "text-primary" : ""}>
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      <input type="hidden" name="type" value="valuation" />
      <input type="hidden" name="sourcePage" value="/sell/home-valuation" />
      <input type="hidden" name="message" value={`Valuation request for ${data.address ?? ""}${data.unit ? ` unit ${data.unit}` : ""}`} />
      {(["address", "unit", "type", "beds", "baths", "sqft", "condition", "timeline", "reason"] as const).map((k) => (
        <input key={k} type="hidden" name={`extra.${k}`} value={data[k] ?? ""} />
      ))}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {step === 1 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-address`} className={labelClass}>Property address</label>
            <input id={`${id}-address`} className={fieldClass} value={data.address ?? ""} onChange={set("address")} autoComplete="street-address" placeholder="Street, town, NY zip" {...a11y("address")} />
            <FieldError id={`${id}-address-err`} message={err("address")} />
          </div>
          <div>
            <label htmlFor={`${id}-unit`} className={labelClass}>Unit (optional)</label>
            <input id={`${id}-unit`} className={fieldClass} value={data.unit ?? ""} onChange={set("unit")} />
          </div>
          <div>
            <label htmlFor={`${id}-type`} className={labelClass}>Property type</label>
            <select id={`${id}-type`} className={fieldClass} value={data.type ?? ""} onChange={set("type")} {...a11y("type")}>
              <option value="">Choose one</option>
              {propertyTypes.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <FieldError id={`${id}-type-err`} message={err("type")} />
          </div>
          <div>
            <label htmlFor={`${id}-beds`} className={labelClass}>Beds</label>
            <input id={`${id}-beds`} className={fieldClass} inputMode="numeric" value={data.beds ?? ""} onChange={set("beds")} {...a11y("beds")} />
            <FieldError id={`${id}-beds-err`} message={err("beds")} />
          </div>
          <div>
            <label htmlFor={`${id}-baths`} className={labelClass}>Baths</label>
            <input id={`${id}-baths`} className={fieldClass} inputMode="decimal" value={data.baths ?? ""} onChange={set("baths")} {...a11y("baths")} />
            <FieldError id={`${id}-baths-err`} message={err("baths")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-sqft`} className={labelClass}>Approximate square feet (optional)</label>
            <input id={`${id}-sqft`} className={fieldClass} inputMode="numeric" value={data.sqft ?? ""} onChange={set("sqft")} />
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4">
          <div>
            <label htmlFor={`${id}-condition`} className={labelClass}>Condition</label>
            <select id={`${id}-condition`} className={fieldClass} value={data.condition ?? ""} onChange={set("condition")} {...a11y("condition")}>
              <option value="">Choose one</option>
              {conditions.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <FieldError id={`${id}-condition-err`} message={err("condition")} />
          </div>
          <div>
            <label htmlFor={`${id}-timeline`} className={labelClass}>When do you plan to sell?</label>
            <select id={`${id}-timeline`} className={fieldClass} value={data.timeline ?? ""} onChange={set("timeline")} {...a11y("timeline")}>
              <option value="">Choose one</option>
              {timelines.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <FieldError id={`${id}-timeline-err`} message={err("timeline")} />
          </div>
          <div>
            <label htmlFor={`${id}-reason`} className={labelClass}>Anything we should know? (optional)</label>
            <input id={`${id}-reason`} className={fieldClass} value={data.reason ?? ""} onChange={set("reason")} placeholder="Renovations, a tenant in place, a move date" />
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-name`} className={labelClass}>Name</label>
            <input id={`${id}-name`} name="name" className={fieldClass} value={data.name ?? ""} onChange={set("name")} autoComplete="name" {...a11y("name")} />
            <FieldError id={`${id}-name-err`} message={err("name")} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className={labelClass}>Email</label>
            <input id={`${id}-email`} name="email" type="email" className={fieldClass} value={data.email ?? ""} onChange={set("email")} autoComplete="email" {...a11y("email")} />
            <FieldError id={`${id}-email-err`} message={err("email")} />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>Phone</label>
            <input id={`${id}-phone`} name="phone" type="tel" className={fieldClass} value={data.phone ?? ""} onChange={set("phone")} autoComplete="tel" {...a11y("phone")} />
            <FieldError id={`${id}-phone-err`} message={err("phone")} />
          </div>
          <p className="font-body text-[12px] leading-5 text-ink/60 sm:col-span-2">
            By requesting a report you agree to be contacted by the Mirza team by phone, text or email about your home. We never share your details.
          </p>
        </div>
      ) : null}

      <TurnstileSlot />
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 1 ? (
          <button type="button" onClick={() => { setErrors({}); goTo(step === 3 ? 2 : 1); }} className="display px-5 py-3 text-[16px] tracking-[0.08em] text-ink/70 underline underline-offset-4">
            Back
          </button>
        ) : <span />}
        {step < 3 ? (
          <button type="button" onClick={next} className="display bg-primary px-6 py-3 text-[18px] tracking-[0.08em] text-white hover:bg-accent hover:text-ink">
            Next
          </button>
        ) : (
          <button type="submit" disabled={pending} className="display bg-primary px-6 py-3 text-[18px] tracking-[0.08em] text-white hover:bg-accent hover:text-ink disabled:opacity-60">
            {pending ? "Sending" : "Get my home value report"}
          </button>
        )}
      </div>
      <p role="status" aria-live="polite" className="mt-3 font-body text-[14px] text-red-700">
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
