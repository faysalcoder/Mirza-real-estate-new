import { Footer } from "@/components/layout/Footer";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { PhoneBar } from "@/components/layout/PhoneBar";

// Unmatched URLs render here, outside the (site) layout, so this page brings its own footer and phone bar.
export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col pb-14 md:pb-0">
      <NotFoundView />
      <Footer />
      <PhoneBar />
    </div>
  );
}
