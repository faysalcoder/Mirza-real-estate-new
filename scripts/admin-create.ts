// Creates a dashboard account from the terminal: the first admin on a new database, or a rescue account.
// Usage: npm run admin:create   (asks for name, email, password and role)
import { stdin as input, stdout as output } from "node:process";
import { createInterface } from "node:readline/promises";
import { closeDb } from "@/db/client";
import { createPasswordUser } from "@/lib/auth-users";
import { assertMirzaDatabase } from "./db-setup";

async function main() {
  assertMirzaDatabase(process.env.DATABASE_URL ?? "");
  // One line iterator for every answer: works when typed and when piped (rl.question drops piped lines).
  const rl = createInterface({ input });
  const lines = rl[Symbol.asyncIterator]();
  const ask = async (prompt: string) => {
    output.write(prompt);
    const next = await lines.next();
    return next.done ? "" : next.value;
  };
  const name = (await ask("Name: ")).trim();
  const email = (await ask("Email: ")).trim();
  const password = await ask("Password (at least 10 characters): ");
  const roleAnswer = (await ask("Role, admin or editor [admin]: ")).trim().toLowerCase() || "admin";
  rl.close();
  if (!name || !email) throw new Error("Name and email are required.");
  if (roleAnswer !== "admin" && roleAnswer !== "editor") throw new Error("Role must be admin or editor.");
  const user = await createPasswordUser({ name, email, password, role: roleAnswer });
  console.log(`Created ${user.email} (${roleAnswer}). Sign in at /admin/login.`);
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => closeDb());
