import type { ReactNode } from "react";

type BadgeVariant = "default" | "accent" | "outline" | "dark" | "learning";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-subtle text-foreground border border-border",
  accent: "bg-accent-soft text-accent-strong border border-accent-border",
  outline: "bg-white text-secondary border border-border",
  dark: "bg-foreground text-white border border-foreground",
  learning:
    "bg-accent-soft/80 text-accent-strong border border-dashed border-accent-border",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
