import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[var(--track-beige)] text-[var(--ink)] border border-[var(--track-beige)]",
        brand: "bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--accent-green)]",
        pos: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border border-[var(--ink)]",
        invoice: "bg-[var(--toggle-active)] text-[var(--ink)] border border-[var(--track-beige)]",
        mygarage: "bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/30",
        neutral: "bg-[var(--toggle-active)] text-[var(--text-muted)] border border-[var(--track-beige)]",
        outline: "bg-transparent text-[var(--ink)] border border-[var(--ink)]",
        secondary: "bg-[var(--track-beige)] text-[var(--ink)] border border-[var(--track-beige)]",
        destructive: "bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--ink)]"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
}

export function Badge({
  className,
  variant = "default",
  icon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props}>
      {icon && <span className="w-3.5 h-3.5 shrink-0">{icon}</span>}
      {children}
    </span>
  );
}

