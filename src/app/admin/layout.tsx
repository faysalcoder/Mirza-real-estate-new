import type { Metadata } from "next";

// Every dashboard screen reads the signed-in session, so the admin segment renders on request.
export const instant = false;

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Mirza dashboard" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-full flex-1 bg-[#F6F7F6] font-body text-[15px] text-ink">{children}</div>;
}
