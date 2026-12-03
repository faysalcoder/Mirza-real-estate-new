"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Image as Img } from "@/data/types";

export function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  if (!current) return null;
  const go = (d: 1 | -1) => setIndex((i) => (i + d + images.length) % images.length);
  return (
    <div>
      <div className="relative aspect-[3/2] overflow-hidden bg-mist">
        <Image src={current.src} alt={current.alt || title} fill priority sizes="(min-width: 1024px) 960px, 100vw" className="object-cover" />
        {images.length > 1 ? (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ink/60 text-white hover:bg-primary">
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ink/60 text-white hover:bg-primary">
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
            <span className="display absolute bottom-3 right-3 bg-ink/70 px-2 py-1 text-[13px] tracking-[0.08em] text-white">
              {index + 1} / {images.length}
            </span>
          </>
        ) : null}
      </div>
      {images.length > 1 ? (
        <ul className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6" aria-label="Photo thumbnails">
          {images.map((img, i) => (
            <li key={img.src + i}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`relative block aspect-[3/2] w-full overflow-hidden ${i === index ? "ring-2 ring-accent" : "opacity-80 hover:opacity-100"}`}
              >
                <Image src={img.src} alt="" fill sizes="160px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
