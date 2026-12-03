import clsx from "clsx";
import type { ReactNode } from "react";

export function SectionHeading({
  children,
  tone = "ink",
  align = "center",
  as: Tag = "h2",
  className,
  underline,
}: {
  children: ReactNode;
  tone?: "ink" | "primary" | "white";
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
  className?: string;
  underline?: boolean;
}) {
  return (
    <Tag
      className={clsx(
        "display text-[34px] leading-[1.15] sm:text-[42px] sm:leading-[63px]",
        tone === "ink" && "text-ink",
        tone === "primary" && "text-primary",
        tone === "white" && "text-white",
        align === "center" ? "text-center" : "text-left",
        underline && "after:mx-auto after:mt-3 after:block after:h-[2px] after:w-16 after:bg-accent after:content-['']",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
