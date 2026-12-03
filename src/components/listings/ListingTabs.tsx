"use client";

import { useId, useState, type ReactNode } from "react";

export function ListingTabs({
  label,
  tabs,
}: {
  label: string;
  tabs: { id: string; title: string; panel: ReactNode; cta?: ReactNode }[];
}) {
  const [active, setActive] = useState(tabs[0]?.id);
  const base = useId();
  return (
    <div>
      <div role="tablist" aria-label={label} className="flex justify-center">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            id={`${base}-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const next = e.key === "ArrowRight" ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
                setActive(tabs[next].id);
                document.getElementById(`${base}-tab-${tabs[next].id}`)?.focus();
              }
            }}
            className={`display px-5 py-2 text-[20px] tracking-[0.04em] transition-colors ${
              active === t.id ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-ink/55 hover:text-ink"
            } ${i > 0 ? "border-l border-line" : ""}`}
          >
            {t.title}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={active !== t.id}
          className="mt-10"
        >
          {t.panel}
          {t.cta ? <div className="mt-10 flex justify-center">{t.cta}</div> : null}
        </div>
      ))}
    </div>
  );
}
