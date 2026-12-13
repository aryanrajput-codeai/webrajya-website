import React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center font-semibold transition-transform duration-200 cursor-pointer rounded-xl focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-2 border-[var(--ink)] hover:-translate-y-px active:translate-y-px",
        primary: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-2 border-[var(--ink)] hover:-translate-y-px active:translate-y-px",
        cta: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-2 border-[var(--ink)] hover:-translate-y-px active:translate-y-px",
        secondary: "bg-[var(--toggle-active)] text-[var(--ink)] border border-[var(--track-beige)] hover:-translate-y-px active:translate-y-px",
        outline: "bg-transparent text-[var(--ink)] border-2 border-[var(--ink)] hover:-translate-y-px active:translate-y-px",
        ghost: "text-[var(--ink)] hover:bg-[var(--track-beige)]/40",
        pos: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-2 border-[var(--ink)] hover:-translate-y-px",
        invoice: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-2 border-[var(--ink)] hover:-translate-y-px",
        destructive: "bg-[var(--accent-green)] text-[var(--toggle-active)] border-2 border-[var(--ink)] hover:-translate-y-px",
        link: "text-[var(--ink)] underline-offset-4 hover:underline"
      },
      size: {
        default: "text-sm px-4 py-2 gap-2 min-h-10 h-auto",
        xs: "text-xs px-2.5 py-1 gap-1 min-h-7 h-auto rounded-lg",
        sm: "text-xs px-3.5 py-1.5 gap-1.5 min-h-8.5 h-auto rounded-lg",
        md: "text-sm px-4 py-2.5 gap-2 min-h-10 h-auto rounded-xl",
        lg: "text-base px-6 py-3 gap-2.5 min-h-12 h-auto rounded-xl",
        xl: "text-lg px-7 py-3.5 gap-3 min-h-14 h-auto rounded-2xl",
        icon: "h-9 w-9 p-0 rounded-lg",
        "icon-xs": "h-6 w-6 p-0 rounded-md",
        "icon-sm": "h-7 w-7 p-0 rounded-md",
        "icon-lg": "h-11 w-11 p-0 rounded-xl"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  target?: string;
  rel?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children?: React.ReactNode;
}

export function Button({
  className,
  variant = "default",
  size = "default",
  href,
  target,
  rel,
  icon,
  iconPosition = "right",
  children,
  ...props
}: ButtonProps) {
  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5 shrink-0">
          {icon}
        </span>
      )}
      {children && <span>{children}</span>}
      {icon && iconPosition === "right" && (
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
          {icon}
        </span>
      )}
    </>
  );

  const combinedClass = cn(buttonVariants({ variant, size, className }));

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={combinedClass}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {content}
    </button>
  );
}

