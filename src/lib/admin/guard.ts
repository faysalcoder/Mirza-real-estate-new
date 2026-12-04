import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, type AdminRole } from "@/lib/auth";

export type AdminUser = { id: string; name: string; email: string; role: AdminRole };

/** The signed-in dashboard user, or null. Reads the session cookie, so only for request-time admin code. */
export async function currentUser(): Promise<AdminUser | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.banned) return null;
  const role: AdminRole = session.user.role === "admin" ? "admin" : "editor";
  return { id: session.user.id, name: session.user.name, email: session.user.email, role };
}

/** Every admin page and server action starts here: signed-out visitors go to the sign-in page. */
export async function requireUser(): Promise<AdminUser> {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  return user;
}

/** Admin-only screens and actions: editors are sent to the "not available" page, checked on the server. */
export async function requireRole(role: "admin"): Promise<AdminUser> {
  const user = await requireUser();
  if (user.role !== role) redirect("/admin/not-allowed");
  return user;
}
