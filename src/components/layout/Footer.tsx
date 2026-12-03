import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/data";
import { popularPages } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { getNow } from "@/lib/now";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

export async function Footer() {
  const site = await getSite();
  const year = new Date(await getNow()).getFullYear();
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`,
  )}`;
  return (
    <footer className="bg-ink pt-20 text-white" id="contact-footer">
      <Container>
        <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-12 md:grid-cols-3" data-footer-columns>
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Image src="/images/logo-white.png" alt={site.brandName} width={315} height={345} className="h-28 w-auto" />
            <p className="display mt-6 text-[15px] tracking-[0.06em]">
              &copy; {site.brandName} {year}
            </p>
            <p className="display mt-2 text-[14px] tracking-[0.06em] text-white/80">All rights reserved</p>
            <div className="mt-6 flex gap-3">
              {site.social.instagram ? (
                <a href={site.social.instagram} aria-label="Instagram" className="rounded-full border border-white/60 p-2 hover:bg-white hover:text-ink">
                  <InstagramIcon />
                </a>
              ) : null}
              {site.social.facebook ? (
                <a href={site.social.facebook} aria-label="Facebook" className="rounded-full border border-white/60 p-2 hover:bg-white hover:text-ink">
                  <FacebookIcon />
                </a>
              ) : null}
              {site.social.youtube ? (
                <a href={site.social.youtube} aria-label="YouTube" className="rounded-full border border-white/60 p-2 hover:bg-white hover:text-ink">
                  <YoutubeIcon />
                </a>
              ) : null}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-[18px] tracking-[0.06em]">Popular pages</h3>
            <ul className="mt-4 space-y-5">
              {popularPages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="nav-link text-[15px] hover:text-accent">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="display text-center text-[15px] leading-7 tracking-[0.05em] md:text-left">
            <h3 className="text-[18px] tracking-[0.06em]">{site.brandName}</h3>
            <address className="mt-4 not-italic">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
              <br />
              Phone: <a href={`tel:${site.sms}`} className="hover:text-accent">{site.phoneDisplay}</a>
              <br />
              Email: <a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a>
            </address>
            <h3 className="mt-8 text-[18px] tracking-[0.06em]">Office hours</h3>
            <ul className="mt-3">
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <a href={mapsHref} className="underline underline-offset-4 hover:text-accent" target="_blank" rel="noopener noreferrer">
                Map view
              </a>
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-white/40 pt-10 text-center">
          <p className="display flex flex-col gap-3 text-[14px] tracking-[0.08em] sm:block">
            <Link href="/privacy" className="hover:text-accent">Privacy policy and terms &amp; conditions</Link>
            <span className="mx-3 hidden sm:inline" aria-hidden="true">|</span>|<span className="mx-3 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/accessibility" className="hover:text-accent">Accessibility</Link>
            <span className="mx-3 hidden sm:inline" aria-hidden="true">|</span>|<span className="mx-3 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/credits" className="hover:text-accent">Photo credits</Link>
          </p>
          <p className="display mt-5 flex flex-col items-center gap-3 text-[16px] tracking-[0.08em] sm:block">
            <a href={site.fairHousingUrl} className="underline underline-offset-4 hover:text-accent" target="_blank" rel="noopener noreferrer">
              Fair Housing Notice
            </a>
            <span className="mx-3 hidden sm:inline" aria-hidden="true">|</span>|<span className="mx-3 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/standard-operating-procedures" className="underline underline-offset-4 hover:text-accent">
              Standardized Operating Procedures
            </Link>
          </p>
          <p className="display mt-5 text-[13px] leading-6 tracking-[0.04em] text-white/80">
            {site.legalName} is a team with {site.brokerage}. {site.licenseLine} Equal Housing Opportunity.
          </p>
          <p className="display mx-auto mt-4 max-w-4xl pb-12 text-[12px] leading-5 tracking-[0.04em] text-white/70">
            {site.mlsDisclaimer}
          </p>
        </div>
        </div>
      </Container>
    </footer>
  );
}
