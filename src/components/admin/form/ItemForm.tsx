"use client";

import { createContext, startTransition, useActionState, useContext } from "react";
import type { ActionResult } from "@/lib/admin/types";

type FormState = { fieldErrors: Record<string, string>; pending: boolean };
const FormContext = createContext<FormState>({ fieldErrors: {}, pending: false });

/** The field messages of the form a field sits in (fields show their own error under them). */
export function useFormState(): FormState {
  return useContext(FormContext);
}

/**
 * A dashboard edit form bound to a server action (made with adminAction). Shows "Saved." or the error at the top
 * and gives every field inside its message. `onSaved` runs after a successful save.
 */
export function ItemForm<T>({
  action,
  children,
  className = "space-y-6",
  initialMessage,
}: {
  action: (prev: ActionResult<T> | null, formData: FormData) => Promise<ActionResult<T>>;
  children: React.ReactNode;
  className?: string;
  /** Shown until the first save of this visit (for example "Saved." after creating an item). */
  initialMessage?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const fieldErrors = state && !state.ok ? (state.fieldErrors ?? {}) : {};
  return (
    <FormContext.Provider value={{ fieldErrors, pending }}>
      {/* Submitted by hand, not with action={…}: React resets a form after its action runs, which would wipe
          everything typed when a save is refused. The clicked button (Save / Publish) still goes with the data. */}
      <form
        className={className}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
          const data = new FormData(e.currentTarget, submitter);
          startTransition(() => formAction(data));
        }}
      >
        <div aria-live="polite">
          {!state && initialMessage ? <p role="status" className="border-l-4 border-primary bg-white px-4 py-2 text-primary">{initialMessage}</p> : null}
          {state?.ok ? <p role="status" className="border-l-4 border-primary bg-white px-4 py-2 text-primary">{state.message ?? "Saved."}</p> : null}
          {state && !state.ok ? <p role="alert" className="border-l-4 border-red-700 bg-white px-4 py-2 text-red-700">{state.error}</p> : null}
        </div>
        {children}
      </form>
    </FormContext.Provider>
  );
}
