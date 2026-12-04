import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** The site's 404 page body (header + message), shared by the root and (site) not-found files. */
export function NotFoundView() {
  return (
    <>
      <Header variant="opaque" />
      <main id="main" className="bg-paper pt-[72px] lg:pt-[95px]">
        <Container width="narrow" className="py-24 text-center">
          <h1 className="text-[40px] tracking-[0.04em]">Page not found</h1>
          <p className="mt-4 font-body text-[17px] leading-8 text-ink/80">
            This page moved or never existed. The listings, the home valuation and the team are one click away.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/">Back to the home page</Button>
            <Button href="/listings" variant="outline-dark">
              Homes for sale
            </Button>
          </div>
        </Container>
      </main>
    </>
  );
}
