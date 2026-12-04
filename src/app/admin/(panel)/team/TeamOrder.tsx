"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { StatusBadge } from "@/components/admin/PublishBar";
import type { ActionResult } from "@/lib/admin/types";
import { moveFromList } from "./actions";

type Member = { id: number; name: string; title: string; active: boolean; photo: { url: string; alt: string } | null };

/** The team in site order, with Up / Down to change it. */
export function TeamOrder({ members }: { members: Member[] }) {
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(moveFromList, null);
  return (
    <form action={action}>
      {state ? (state.ok ? <p role="status" className="mb-4 border-l-4 border-primary bg-white px-4 py-2 text-primary">{state.message}</p> : <p role="alert" className="mb-4 text-red-700">{state.error}</p>) : null}
      <ol className="divide-y divide-line bg-white shadow-card">
        {members.map((m, i) => (
          <li key={m.id} className="flex items-center gap-4 px-4 py-3">
            <span className="relative block h-14 w-12 shrink-0 bg-paper">{m.photo ? <Image src={m.photo.url} alt={m.photo.alt} fill sizes="48px" className="object-cover object-top" /> : null}</span>
            <div className="flex-1">
              <Link href={`/admin/team/${m.id}`} className="font-semibold text-primary hover:underline">{m.name}</Link>
              <p className="text-[13px] text-ink/60">{m.title}</p>
            </div>
            <StatusBadge published={m.active} labels={["Hidden", "Active"]} />
            <span className="flex gap-1 text-[13px]">
              <button type="submit" name="move" value={`${m.id}:up`} disabled={pending || i === 0} className="border border-line px-2 py-1 disabled:opacity-40" aria-label={`Move ${m.name} up`}>Up</button>
              <button type="submit" name="move" value={`${m.id}:down`} disabled={pending || i === members.length - 1} className="border border-line px-2 py-1 disabled:opacity-40" aria-label={`Move ${m.name} down`}>Down</button>
            </span>
          </li>
        ))}
      </ol>
    </form>
  );
}
