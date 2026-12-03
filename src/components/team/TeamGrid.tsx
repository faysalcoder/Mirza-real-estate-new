import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "@/data/types";

// Model recipe: 240 x 280 portraits, name 16px, phone and email small in the accent colour; a short row centres.
export function TeamGrid({ team }: { team: TeamMember[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-16 gap-y-12">
      {team.map((m) => (
        <li key={m.slug} className="flex w-[240px] flex-col items-center text-center">
          <Link href={`/about/team/${m.slug}`} className="block overflow-hidden" aria-hidden="true" tabIndex={-1}>
            <Image src={m.photo.src} alt={m.photo.alt} width={m.photo.width} height={m.photo.height} sizes="240px" className="h-[280px] w-[240px] object-cover object-top transition-transform duration-500 hover:scale-[1.02]" />
          </Link>
          <h2 className="mt-5 text-[18px] tracking-[0.06em]">
            <Link href={`/about/team/${m.slug}`} className="hover:text-primary">{m.name}</Link>
          </h2>
          <p className="display mt-1 text-[13px] tracking-[0.08em] text-ink/60">{m.title}</p>
          <p className="display mt-2 text-[12px] tracking-[0.08em] text-primary">
            Phone: <a href={`tel:${m.phone.replace(/\s/g, "")}`} className="hover:underline">{m.phone}</a>
            <br />
            Email: <a href={`mailto:${m.email}`} className="hover:underline">{m.email}</a>
          </p>
        </li>
      ))}
    </ul>
  );
}
