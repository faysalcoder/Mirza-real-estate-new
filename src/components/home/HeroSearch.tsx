"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId } from "react";

export function HeroSearch({
  className = "",
  placeholder = "Search by city, neighborhood or zip code",
}: {
  className?: string;
  placeholder?: string;
}) {
  const router = useRouter();
  const id = useId();
  return (
    <form
      role="search"
      className={`flex w-full max-w-[830px] ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        const query = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        router.push(query ? `/listings?q=${encodeURIComponent(query)}` : "/listings");
      }}
    >
      <label htmlFor={id} className="sr-only">
        Search listings
      </label>
      <input
        id={id}
        type="search"
        name="q"
        placeholder={placeholder}
        className="h-[52px] min-w-0 flex-1 border-0 bg-white px-4 font-body text-[16px] text-ink placeholder:text-ink/60 focus:outline-none"
        autoComplete="off"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex h-[52px] w-[64px] items-center justify-center bg-primary text-white transition-colors hover:bg-accent hover:text-ink"
      >
        <Search className="h-6 w-6" aria-hidden="true" />
      </button>
    </form>
  );
}
