import Image from "next/image";
import Link from "next/link";
import { getNavigation, getSite } from "@/data";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";

export async function Header({ variant = "solid" }: { variant?: "transparent" | "solid" | "opaque" }) {
  const [site, nav] = await Promise.all([getSite(), getNavigation()]);
  return (
    <header
      className={`absolute inset-x-0 top-0 z-30 text-white ${
        variant === "opaque" ? "bg-ink" : variant === "solid" ? "bg-black/55" : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between lg:h-[95px]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.brandName} home`}>
          <Image
            src="/images/logo-white.png"
            alt=""
            width={315}
            height={345}
            className="h-12 w-auto lg:h-16"
            priority
          />
          <span className="display hidden text-[22px] leading-none sm:block">
            Mirza
            <br />
            Real Estate
          </span>
          <span className="hidden h-10 w-px bg-white/40 sm:block" aria-hidden="true" />
          <span className="display hidden text-[16px] leading-none text-white/85 sm:block">
            {site.brokerage}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.main.map((item) =>
            item.children ? (
              <NavDropdown key={item.href} item={item} />
            ) : (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ),
          )}
          <Link
            href="/sell/home-valuation"
            className="display bg-accent px-4 py-2.5 text-[16px] tracking-[0.08em] text-ink hover:bg-white"
          >
            Home Value
          </Link>
        </nav>

        <MobileMenu items={nav.main} phone={site.sms} phoneDisplay={site.phoneDisplay} />
      </Container>
    </header>
  );
}
