import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "accent" | "dark" | "outline" | "outline-dark" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "display inline-flex items-center justify-center gap-2 text-center leading-none tracking-[0.06em] transition-colors duration-150 focus-visible:outline-accent";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-accent hover:text-ink",
  accent: "bg-accent text-ink hover:bg-primary hover:text-white",
  dark: "bg-ink text-white hover:bg-primary",
  outline: "border border-white text-white hover:bg-white hover:text-ink",
  "outline-dark": "border border-ink text-ink hover:bg-ink hover:text-white",
  ghost: "text-primary underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[15px]",
  md: "px-5 py-3 text-[18px]",
  lg: "px-7 py-4 text-[20px]",
};

type Props = {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
  block?: boolean;
} & Omit<ComponentProps<"button">, "children" | "className">;

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  block,
  type = "button",
  ...rest
}: Props) {
  const cls = clsx(base, variants[variant], sizes[size], block && "w-full", className);
  if (href) {
    if (external || href.startsWith("http")) {
      return (
        <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}
