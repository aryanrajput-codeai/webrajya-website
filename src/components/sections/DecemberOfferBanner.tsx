"use client";

import React from "react";
import { Sparkles, Clock, Flame, ArrowRight } from "lucide-react";
import { LAUNCH_CONFIG } from "@/config/launch";
import { Button } from "@/components/ui/button";

export function DecemberOfferBanner() {
  const remaining = LAUNCH_CONFIG.EARLY_LIFETIME_SLOTS_REMAINING;
  const total = LAUNCH_CONFIG.EARLY_LIFETIME_SLOTS_TOTAL;

  return (
    <div className="w-full bg-[var(--accent-green)] text-[var(--toggle-active)] py-4 px-4 sm:px-6 relative overflow-hidden border-y border-[var(--track-beige)]/30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        {/* Left: Offer text & badge */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border border-[var(--ink)] shrink-0">
            <Flame className="w-3.5 h-3.5 text-[var(--ink-on-lavender)]" />
            {LAUNCH_CONFIG.OFFER_TITLE}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[var(--toggle-active)]">
            <strong className="text-[var(--toggle-active)] font-bold">{LAUNCH_CONFIG.OFFER_TEXT}</strong>{" "}
            <span className="inline-block mt-0.5 sm:mt-0 text-[var(--accent-lavender)] font-mono font-semibold">
              (Early Lifetime: ₹19,999 for first {total} shops)
            </span>
          </p>
        </div>

        {/* Right: Remaining Slots Counter & CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--toggle-active)]/10 border border-[var(--toggle-active)]/25 text-xs font-mono text-[var(--toggle-active)]">
            <Clock className="w-3.5 h-3.5 text-[var(--accent-lavender)]" />
            <span>Valid till {LAUNCH_CONFIG.OFFER_EXPIRY_DISPLAY}</span>
            <span className="hidden sm:inline text-[var(--text-faint)]">•</span>
            <span className="font-bold text-[var(--ink-on-lavender)] bg-[var(--accent-lavender)] px-1.5 py-0.5 rounded text-[11px]">
              {remaining} slots left
            </span>
          </div>

          <Button
            href="/demo?offer=december_launch"
            variant="cta"
            size="xs"
            className="rounded-xl font-bold whitespace-nowrap"
            icon={<ArrowRight className="w-3 h-3" />}
          >
            Claim Offer
          </Button>
        </div>
      </div>
    </div>
  );
}

