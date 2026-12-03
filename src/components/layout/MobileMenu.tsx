"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/data/navigation";

export function MobileMenu({
  items,
  phoneDisplay,
  phone,
}: {
  items: NavItem[];
  phoneDisplay: string;
  phone: string;
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (e.key === "Tab" && panel.current) {
        const focusables = panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggle}
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
      </button>
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-white lg:hidden"
      >
        <div className="flex h-[72px] items-center justify-end px-4">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center"
            aria-label="Close menu"
            onClick={() => {
              setOpen(false);
              toggle.current?.focus();
            }}
          >
            <X className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-6 pb-10">
          {items.map((item) => (
            <div key={item.href} className="border-b border-white/15">
              <div className="flex items-center">
                <Link
                  href={item.href}
                  className="nav-link flex-1 py-4 text-[20px]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center"
                    aria-label={`${expanded === item.label ? "Collapse" : "Expand"} ${item.label}`}
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded((v) => (v === item.label ? null : item.label))}
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${expanded === item.label ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                ) : null}
              </div>
              {item.children && expanded === item.label ? (
                <div className="pb-3 pl-4">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="nav-link block py-2.5 text-[17px] text-white/80"
                      onClick={() => setOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <Link
            href="/sell/home-valuation"
            className="display mt-6 bg-accent px-5 py-4 text-center text-[20px] text-ink"
            onClick={() => setOpen(false)}
          >
            Home Value
          </Link>
          <a href={`tel:${phone}`} className="display mt-4 text-center text-[20px] text-white">
            Call {phoneDisplay}
          </a>
        </nav>
      </div>
    </>
  );
}
