"use client";

import { useActionState } from "react";
import { signIn, type SignInState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, {});
  return (
    <form action={action} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="mb-1 block font-semibold">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" defaultValue={state.email} required className="w-full border border-line bg-white px-3 py-2.5 focus:border-primary focus:outline-none" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block font-semibold">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="w-full border border-line bg-white px-3 py-2.5 focus:border-primary focus:outline-none" />
      </div>
      <p role="alert" className="min-h-6 text-[14px] text-red-700">{state.error ?? ""}</p>
      <button type="submit" disabled={pending} className="w-full bg-primary px-4 py-3 font-semibold text-white hover:bg-[#0f2c15] disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
