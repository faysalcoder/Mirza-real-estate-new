import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { TeamMember } from "@/data/types";

export function PartnerCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex flex-col items-center text-center">
      <Link href={`/about/team/${member.slug}`} className="block aspect-square w-full max-w-[300px] overflow-hidden" aria-hidden="true" tabIndex={-1}>
        <Image
          src={member.photo.src}
          alt={member.photo.alt}
          width={member.photo.width}
          height={member.photo.height}
          sizes="300px"
          className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
        />
      </Link>
      <h3 className="mt-6 text-[24px] tracking-[0.04em]">
        <Link href={`/about/team/${member.slug}`} className="hover:text-primary">
          {member.name}
        </Link>
      </h3>
      <p className="display mt-1 text-[14px] tracking-[0.08em] text-ink/70">{member.title}</p>
      <p className="display mt-1 text-[14px] tracking-[0.06em]">
        <a href={`tel:${member.phone.replace(/\s/g, "")}`} className="hover:text-primary">
          {member.phone}
        </a>
      </p>
      <div className="mt-5 flex w-full max-w-[220px] flex-col gap-2">
        <Button href={`/about/team/${member.slug}`} size="sm" block>
          Learn more about {member.name.split(" ")[0]}
        </Button>
        <Button href={`/about/team/${member.slug}#contact`} size="sm" block variant="outline-dark">
          Contact {member.name.split(" ")[0]}
        </Button>
      </div>
    </article>
  );
}
