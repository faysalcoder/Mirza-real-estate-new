"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/data/navigation";

export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        className="nav-link inline-flex items-center gap-1"
        aria-expanded={open}
        aria-controls={menuId}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            const first = ref.current?.querySelector<HTMLAnchorElement>("[data-menu] a");
            first?.focus();
          }
        }}
      >
        {item.label}
        <ChevronDown className="h-3 w-3" aria-hidden="true" />
      </Link>
      <div
        id={menuId}
        data-menu
        hidden={!open}
        className="absolute left-0 top-full z-30 min-w-[230px] bg-ink/95 py-2 shadow-card"
      >
        {item.children?.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            className="nav-link block whitespace-nowrap px-5 py-2.5 hover:bg-primary"
          >
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
