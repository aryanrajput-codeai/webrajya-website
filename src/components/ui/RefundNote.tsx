import React from "react";
import Link from "next/link";
import { LAUNCH_CONFIG } from "@/config/launch";

interface RefundNoteProps {
  className?: string;
  showLink?: boolean;
  light?: boolean;
}

/**
 * Shared Refund Note Component
 * 
 * STRICT COMPLIANCE:
 * Does NOT use blanket "no refund" claims.
 * Renders the central LAUNCH_CONFIG.REFUND_TEXT with an explicit link to /refund.
 */
export function RefundNote({ className = "", showLink = true, light = false }: RefundNoteProps) {
  return (
    <p
      className={`text-xs leading-relaxed ${
        light ? "text-[var(--toggle-active)]/85" : "text-[var(--text-muted)]"
      } ${className}`}
    >
      {LAUNCH_CONFIG.REFUND_TEXT}{" "}
      {showLink && (
        <Link
          href="/refund-policy"
          className={`underline underline-offset-2 transition-colors font-medium ${
            light
              ? "text-[var(--accent-lavender)] hover:text-[var(--toggle-active)]"
              : "text-[var(--accent-green)] hover:text-[var(--ink)]"
          }`}
        >
          View Refund Policy &rarr;
        </Link>
      )}
    </p>
  );
}

