import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";
import { slugExists, type SlugKind } from "@/data";
import { RESERVED_PATHS } from "@/lib/pages";

// Rewrite target for unknown addresses: two segments, so no route (not even the client-page route /[slug]) matches
// it and Next answers with the not-found page and a real 404 status.
const NOT_FOUND_PATH = "/__not-found/404";

// Review Focus 5: unknown slugs must answer 404. With Cache Components the page shell streams with a 200 before
// notFound() runs in the page, so the check happens here, before rendering (Next docs: loading.md, "Status codes").
const routes: [RegExp, SlugKind][] = [
  [/^\/listings\/([^/]+)\/?$/, "listing"],
  [/^\/communities\/([^/]+)\/?$/, "community"],
  [/^\/blog\/category\/([^/]+)\/?$/, "category"],
  [/^\/blog\/([^/]+)\/?$/, "post"],
  [/^\/about\/team\/([^/]+)\/?$/, "team"],
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Dashboard: no session cookie, straight to sign-in. A cookie is not trusted here; every admin page and action
  // checks the session on the server (src/lib/admin/guard.ts).
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login" || getSessionCookie(request)) return NextResponse.next();
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  for (const [pattern, kind] of routes) {
    const match = pathname.match(pattern);
    if (!match) continue;
    if (await slugExists(kind, decodeURIComponent(match[1]))) return NextResponse.next();
    // A path no route matches renders the site's not-found page with a 404 status, under the original URL.
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  }
  // A single-segment address that is not one of the site's own is a page the client created: it must be published.
  const single = pathname.match(/^\/([^/.]+)\/?$/);
  if (single && !RESERVED_PATHS.includes(single[1]) && !(await slugExists("page", decodeURIComponent(single[1])))) {
    return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/listings/:slug", "/communities/:slug", "/blog/:slug", "/blog/category/:slug", "/about/team/:slug", "/:slug"],
};
