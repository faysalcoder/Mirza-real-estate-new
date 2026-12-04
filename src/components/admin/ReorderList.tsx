"use client";

/** Up / Down controls for an ordered list of items (photos, team members, sections). Keyboard accessible buttons. */
export function ReorderButtons({ index, count, onMove, label }: { index: number; count: number; onMove: (from: number, to: number) => void; label: string }) {
  return (
    <span className="inline-flex gap-1 text-[13px]">
      <button type="button" disabled={index === 0} onClick={() => onMove(index, index - 1)} className="border border-line bg-white px-2 disabled:opacity-40" aria-label={`Move ${label} up`}>
        Up
      </button>
      <button type="button" disabled={index === count - 1} onClick={() => onMove(index, index + 1)} className="border border-line bg-white px-2 disabled:opacity-40" aria-label={`Move ${label} down`}>
        Down
      </button>
    </span>
  );
}

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [it] = next.splice(from, 1);
  next.splice(to, 0, it);
  return next;
}
