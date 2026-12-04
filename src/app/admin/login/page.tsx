import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/admin/guard";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await currentUser()) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm bg-white p-8 shadow-card">
        <div className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="" width={315} height={345} className="h-12 w-auto" />
          <h1 className="display text-[26px] tracking-[0.06em] text-primary">Mirza dashboard</h1>
        </div>
        <p className="mt-3 text-ink/70">Sign in to manage the website and its leads.</p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
