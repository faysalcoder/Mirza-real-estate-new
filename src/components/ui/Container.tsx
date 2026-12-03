import clsx from "clsx";
import type { ReactNode } from "react";

export function Container({
  children,
  width = "wide",
  className,
}: {
  children: ReactNode;
  width?: "wide" | "narrow" | "tight";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-5 sm:px-8",
        width === "wide" && "max-w-site",
        width === "narrow" && "max-w-narrow",
        width === "tight" && "max-w-3xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
