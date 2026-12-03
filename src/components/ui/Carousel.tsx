"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Carousel({
  items,
  ariaLabel,
  perView = { base: 1, md: 2, lg: 3 },
}: {
  items: ReactNode[];
  ariaLabel: string;
  perView?: { base: number; md: number; lg: number };
}) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > perView.base);

  const update = () => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative" role="region" aria-label={ariaLabel}>
      <div
        ref={track}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ ["--per-base" as string]: perView.base, ["--per-md" as string]: perView.md, ["--per-lg" as string]: perView.lg }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="w-[calc((100%-(var(--per-base)-1)*24px)/var(--per-base))] shrink-0 snap-start md:w-[calc((100%-(var(--per-md)-1)*24px)/var(--per-md))] lg:w-[calc((100%-(var(--per-lg)-1)*24px)/var(--per-lg))]"
          >
            {item}
          </div>
        ))}
      </div>
      {items.length > perView.base ? (
        <div className="mt-6 flex justify-center gap-3 lg:absolute lg:inset-y-0 lg:left-0 lg:right-0 lg:mt-0 lg:items-center lg:justify-between lg:pointer-events-none">
          <button
            type="button"
            aria-label="Previous"
            disabled={!canPrev}
            onClick={() => scrollBy(-1)}
            className="pointer-events-auto flex h-12 w-12 items-center justify-center text-ink/70 hover:text-ink disabled:opacity-30 lg:-translate-x-14"
          >
            <ChevronLeft className="h-10 w-10" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={!canNext}
            onClick={() => scrollBy(1)}
            className="pointer-events-auto flex h-12 w-12 items-center justify-center text-ink/70 hover:text-ink disabled:opacity-30 lg:translate-x-14"
          >
            <ChevronRight className="h-10 w-10" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
