import { MapPin } from "lucide-react";

export function MapFallback({
  label,
  lat,
  lng,
  query,
}: {
  label: string;
  lat?: number;
  lng?: number;
  query?: string;
}) {
  const q = lat && lng ? `${lat},${lng}` : (query ?? label);
  const href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  return (
    <div className="flex flex-col items-center justify-center gap-3 bg-mist px-6 py-14 text-center">
      <MapPin className="h-8 w-8 text-primary" aria-hidden="true" />
      <p className="display text-[18px] tracking-[0.04em]">{label}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="display text-[15px] tracking-[0.08em] text-primary underline underline-offset-4"
      >
        Open in Google Maps
      </a>
    </div>
  );
}
