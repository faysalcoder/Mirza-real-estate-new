"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type SidebarItem = { label: string; href: string };

/** The dashboard's left menu. Admin-only items are left out by the layout for editors (and refused on the server). */
export function Sidebar({ items, badges = {} }: { items: SidebarItem[]; badges?: Record<string, number> }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="flex flex-col py-3">
      {items.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        const badge = badges[item.href];
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center justify-between px-5 py-2.5 text-[15px] ${active ? "bg-white/10 font-semibold text-white" : "text-white/80 hover:bg-white/5 hover:text-white"}`}
          >
            <span>{item.label}</span>
            {badge ? (
              <span className="min-w-6 rounded-full bg-accent px-2 text-center text-[12px] font-bold text-ink" aria-label={`${badge} unread`}>
                {badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
