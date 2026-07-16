import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_10px_28px_-12px_rgba(218,41,28,0.7)] hover:bg-brand-dark hover:shadow-[0_14px_32px_-10px_rgba(218,41,28,0.75)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-ink border border-line shadow-sm hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-white/70 hover:border-line",
  gold:
    "bg-gold text-ink shadow-[0_10px_28px_-12px_rgba(255,199,44,0.8)] hover:brightness-105 hover:-translate-y-0.5",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const sizing =
    size === "lg" ? "px-6 py-3.5 text-base" : "px-5 py-2.5 text-sm";

  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 ${variants[variant]} ${sizing} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
