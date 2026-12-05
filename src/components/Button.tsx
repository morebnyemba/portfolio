import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-foreground text-background hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_24px_-8px_rgba(251,146,60,0.45)]",
  secondary: "border border-border bg-surface/60 text-foreground hover:border-muted/40 hover:bg-surface-hover",
  ghost: "text-muted hover:text-foreground",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${styles[variant]} ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}
