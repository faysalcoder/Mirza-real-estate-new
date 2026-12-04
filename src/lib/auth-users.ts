import { auth, type AdminRole } from "./auth";

/**
 * Creates a dashboard account with a password, from the server (the admin:create script, the test fixtures and,
 * in Task 16, the Users screen). Refuses an email that already has an account.
 */
export async function createPasswordUser(input: { name: string; email: string; password: string; role: AdminRole }) {
  if (input.password.length < 10) throw new Error("Use a password of at least 10 characters.");
  const ctx = await auth.$context;
  const email = input.email.trim().toLowerCase();
  if (await ctx.internalAdapter.findUserByEmail(email)) throw new Error(`An account for ${email} already exists.`);
  const created = await ctx.internalAdapter.createUser({ name: input.name, email, emailVerified: true, role: input.role }, { method: "admin" });
  await ctx.internalAdapter.linkAccount({
    userId: created.id,
    providerId: "credential",
    accountId: created.id,
    password: await ctx.password.hash(input.password),
  });
  return created;
}
