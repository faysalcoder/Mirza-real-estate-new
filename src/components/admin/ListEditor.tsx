"use client";

import { useEffect, useRef, useState } from "react";

export type ListColumn = { key: string; label: string; multiline?: boolean; placeholder?: string };

/**
 * Edits a list of rows (features, highlights, FAQ answers, cards…): add, remove, move up and down. Posts the list
 * as JSON under `json:<name>`. With one column the rows are plain strings.
 */
export function ListEditor({
  name,
  label,
  help,
  columns,
  defaultValue = [],
  addLabel = "Add",
  onChange,
}: {
  /** Posts the list as JSON under json:<name>; leave out when `onChange` holds the value. */
  name?: string;
  onChange?: (value: unknown[]) => void;
  label: string;
  help?: string;
  columns: ListColumn[];
  defaultValue?: unknown[];
  addLabel?: string;
}) {
  const single = columns.length === 1;
  const toRow = (v: unknown): Record<string, string> => (single ? { [columns[0].key]: String(v ?? "") } : Object.fromEntries(columns.map((c) => [c.key, String((v as Record<string, unknown>)?.[c.key] ?? "")])));
  const [rows, setRows] = useState<Record<string, string>[]>(defaultValue.map(toRow));
  const value = rows.filter((r) => columns.some((c) => r[c.key].trim())).map((r) => (single ? r[columns[0].key].trim() : r));
  const report = useRef(onChange);
  report.current = onChange;
  const serialized = JSON.stringify(value);
  useEffect(() => {
    report.current?.(JSON.parse(serialized) as unknown[]);
  }, [serialized]);
  const move = (i: number, by: number) => setRows((rs) => {
    const next = [...rs];
    const [row] = next.splice(i, 1);
    next.splice(i + by, 0, row);
    return next;
  });
  return (
    <div>
      <span className="mb-1 block font-semibold">{label}</span>
      {help ? <p className="mb-2 text-[13px] text-ink/60">{help}</p> : null}
      <ol className="space-y-2">
        {rows.map((row, i) => (
          <li key={i} className="flex gap-2 border border-line bg-paper p-2">
            <div className={`grid flex-1 gap-2 ${single ? "" : "md:grid-cols-2"}`}>
              {columns.map((c) => {
                const props = {
                  "aria-label": `${c.label} ${i + 1}`,
                  value: row[c.key],
                  placeholder: c.placeholder,
                  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [c.key]: e.target.value } : r))),
                  className: "w-full border border-line bg-white px-2 py-1.5",
                };
                return c.multiline ? <textarea key={c.key} rows={2} {...props} className={`${props.className} md:col-span-2`} /> : <input key={c.key} {...props} />;
              })}
            </div>
            <div className="flex shrink-0 flex-col gap-1 text-[13px]">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="border border-line bg-white px-2 disabled:opacity-40" aria-label={`Move ${i + 1} up`}>Up</button>
              <button type="button" disabled={i === rows.length - 1} onClick={() => move(i, 1)} className="border border-line bg-white px-2 disabled:opacity-40" aria-label={`Move ${i + 1} down`}>Down</button>
              <button type="button" onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))} className="px-2 text-red-700 underline" aria-label={`Remove ${i + 1}`}>Remove</button>
            </div>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => setRows((rs) => [...rs, Object.fromEntries(columns.map((c) => [c.key, ""]))])} className="mt-2 border border-primary px-3 py-1 text-primary">
        {addLabel}
      </button>
      {name ? <input type="hidden" name={`json:${name}`} value={serialized} /> : null}
    </div>
  );
}
