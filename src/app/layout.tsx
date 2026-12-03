import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { PhoneBar } from "@/components/layout/PhoneBar";
import { bebas, openSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mirza Real Estate | Long Island and Queens, NY",
    template: "%s | Mirza Real Estate",
  },
  description:
    "Buy or sell a home on Long Island or in Queens with the Mirza team: listings, home valuations, community guides and local expertise.",
  metadataBase: new URL("https://www.mirzarealestate.com"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} ${openSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-14 md:pb-0">
        {children}
        <Footer />
        <PhoneBar />
      </body>
    </html>
  );
}
