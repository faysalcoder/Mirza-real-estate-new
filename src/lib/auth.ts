import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { adminAc, userAc } from "better-auth/plugins/admin/access";
import { db } from "@/db/client";
import { account, session, user, verification } from "@/db/schema/auth";

/**
 * Dashboard sign-in. Email and password only; nobody can sign up from the site (accounts are made by an admin
 * on the Users screen, or with `npm run admin:create`). Two roles: admin (everything) and editor (content and
 * leads, never Users, Site settings or Navigation).
 */
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "mysql", schema: { user, session, account, verification } }),
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 10 },
  session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
  // Built-in sign-in throttling (also on in development, so the e2e tests exercise it).
  rateLimit: { enabled: true, window: 60, max: 30 },
  plugins: [admin({ defaultRole: "editor", adminRoles: ["admin"], roles: { admin: adminAc, editor: userAc } }), nextCookies()],
});

export type AdminRole = "admin" | "editor";
