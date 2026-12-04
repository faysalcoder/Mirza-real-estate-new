import { Footer } from "@/components/layout/Footer";
import { PhoneBar } from "@/components/layout/PhoneBar";

// Public site chrome: every page brings its own header (transparent or solid), the layout adds footer and phone bar.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col pb-14 md:pb-0">
      {children}
      <Footer />
      <PhoneBar />
    </div>
  );
}
