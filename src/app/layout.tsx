import type { Metadata } from "next";
import { bebas, openSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mirza Real Estate | Long Island and Queens, NY",
    template: "%s | Mirza Real Estate",
  },
  description:
    "Buy or sell a home on Long Island or in Queens with the Mirza team: listings, home valuations, community guides and local expertise.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} ${openSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
