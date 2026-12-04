"use client";

import { useActionState } from "react";
import type { ActionResult } from "@/lib/admin/types";
import { ConfirmButton } from "./ui/ConfirmButton";

/** The delete box of an edit screen: asks first, and shows why a delete was refused (what still uses the item). */
export function DeleteForm({ action, label, confirm, help }: { action: (prev: ActionResult | null) => Promise<ActionResult>; label: string; confirm: string; help?: string }) {
  const [state, formAction] = useActionState<ActionResult | null>(action, null);
  return (
    <form action={formAction} className="space-y-3 bg-white p-5 shadow-card">
      <h2 className="font-semibold">{label}</h2>
      {help ? <p className="text-ink/70">{help}</p> : null}
      <ConfirmButton message={confirm}>{label}</ConfirmButton>
      {state && !state.ok ? <p role="alert" className="text-red-700">{state.error}</p> : null}
    </form>
  );
}
