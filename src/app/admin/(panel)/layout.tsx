import Image from "next/image";
import Link from "next/link";
import { MediaPickerProvider } from "@/components/admin/MediaPicker";
import { Sidebar, type SidebarItem } from "@/components/admin/ui/Sidebar";
import { requireUser } from "@/lib/admin/guard";
import { signOut } from "../actions";

const everyone: SidebarItem[] = [
  { label: "Overview", href: "/admin" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Listings", href: "/admin/listings" },
  { label: "Communities", href: "/admin/communities" },
  { label: "Team", href: "/admin/team" },
  { label: "Testimonials", href: "/admin/testimonials" },
  { label: "Blog posts", href: "/admin/posts" },
  { label: "Pages", href: "/admin/pages" },
  { label: "Vendors", href: "/admin/vendors" },
  { label: "Forms and resources", href: "/admin/resources" },
  { label: "Media library", href: "/admin/media" },
  { label: "Homepage", href: "/admin/homepage" },
];
const adminOnly: SidebarItem[] = [
  { label: "Site settings", href: "/admin/settings" },
  { label: "Navigation", href: "/admin/navigation" },
  { label: "Users", href: "/admin/users" },
];

/** The dashboard frame for signed-in users: menu on the left, the user and Sign out at the top. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const items = user.role === "admin" ? [...everyone, ...adminOnly] : everyone;
  return (
    <div className="flex min-h-screen">
      <aside className="w-60 shrink-0 bg-primary">
        <Link href="/admin" className="flex items-center gap-2 px-5 py-5">
          <Image src="/images/logo-white.png" alt="" width={315} height={345} className="h-9 w-auto" />
          <span className="display text-[20px] tracking-[0.06em] text-white">Dashboard</span>
        </Link>
        <Sidebar items={items} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-end gap-4 border-b border-line bg-white px-8 py-3">
          <a href="/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
            View the website
          </a>
          <span className="text-ink/70">
            {user.name} <span className="text-ink/50">({user.role === "admin" ? "Admin" : "Editor"})</span>
          </span>
          <form action={signOut}>
            <button type="submit" className="border border-line px-3 py-1.5 hover:bg-paper">
              Sign out
            </button>
          </form>
        </header>
        <main id="main" className="flex-1 px-8 py-8">
          <MediaPickerProvider>{children}</MediaPickerProvider>
        </main>
      </div>
    </div>
  );
}
