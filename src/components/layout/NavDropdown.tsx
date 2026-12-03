"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/data/navigation";

// Disclosure pattern: the label stays a real link (Enter follows it), the chevron is a button that opens the menu
// on Enter/Space/ArrowDown and moves focus into it; Escape closes and returns focus to the button. Hover still opens.
export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const focusFirstOnOpen = useRef(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    if (focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false;
      ref.current?.querySelector<HTMLAnchorElement>("[data-menu] a")?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const focusInside = ref.current?.contains(document.activeElement);
      setOpen(false);
      if (focusInside) toggleRef.current?.focus();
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

  const openWithKeyboard = () => {
    focusFirstOnOpen.current = true;
    setOpen(true);
  };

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
      <Link href={item.href} className="nav-link">
        {item.label}
      </Link>
      <button
        ref={toggleRef}
        type="button"
        className="ml-1 inline-flex h-5 w-4 items-center justify-center text-white hover:text-accent focus-visible:outline-accent"
        aria-label={`${item.label} pages`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? setOpen(false) : openWithKeyboard())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            openWithKeyboard();
          }
        }}
      >
        <ChevronDown className="h-3 w-3" aria-hidden="true" />
      </button>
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
