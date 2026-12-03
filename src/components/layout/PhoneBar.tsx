import { MessageSquare, Phone, TrendingUp } from "lucide-react";
import Link from "next/link";
import { getSite } from "@/data";

export async function PhoneBar() {
  const site = await getSite();
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-white/20 bg-ink text-white md:hidden"
    >
      <a href={`tel:${site.sms}`} className="display flex h-14 flex-col items-center justify-center gap-0.5 text-[14px] tracking-[0.08em]">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call
      </a>
      <a href={`sms:${site.sms}`} className="display flex h-14 flex-col items-center justify-center gap-0.5 text-[14px] tracking-[0.08em]">
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        Text
      </a>
      <Link href="/sell/home-valuation" className="display flex h-14 flex-col items-center justify-center gap-0.5 bg-accent text-[14px] tracking-[0.08em] text-ink">
        <TrendingUp className="h-4 w-4" aria-hidden="true" />
        Home Value
      </Link>
    </nav>
  );
}
