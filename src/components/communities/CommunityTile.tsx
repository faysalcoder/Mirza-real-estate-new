import Image from "next/image";
import Link from "next/link";
import type { Community } from "@/data/types";

export function CommunityTile({ community, overlay }: { community: Community; overlay?: boolean }) {
  return (
    <Link href={`/communities/${community.slug}`} className="group block bg-white shadow-card">
      <span className="relative block aspect-[480/220] overflow-hidden">
        <Image
          src={community.hero.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {overlay ? (
          <span className="display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-ink/80 px-4 py-2 text-[18px] tracking-[0.08em] text-white">
            {community.name}
          </span>
        ) : null}
      </span>
      {!overlay ? (
        <span className="display block py-4 text-center text-[16px] tracking-[0.08em] group-hover:text-primary">
          {community.name}
        </span>
      ) : null}
    </Link>
  );
}
