"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type SignInState = { error?: string; email?: string };

export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password.", email };
  try {
    await auth.api.signInEmail({ body: { email, password }, headers: await headers() });
  } catch (e) {
    const status = (e as { statusCode?: number; status?: string })?.statusCode ?? (e as { status?: string })?.status;
    if (status === 429 || status === "TOO_MANY_REQUESTS") return { error: "Too many sign-in attempts. Wait a minute and try again.", email };
    return { error: "Email or password is incorrect.", email };
  }
  redirect("/admin");
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/admin/login");
}
