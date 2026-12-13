import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GlobalHero() {
  return (
    <section className="pt-22 sm:pt-36 pb-8 sm:pb-20 bg-[var(--bg-cream)] text-[var(--ink)] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-6">
        {/* Compact Mobile Product Quick-Switch */}
        <div className="flex lg:hidden justify-center">
          <div className="inline-flex items-center p-1 rounded-full bg-[var(--track-beige)] border border-[var(--track-beige)]">
            <Link
              href="/invoice"
              className="px-3 py-1 rounded-full text-xs font-medium text-[var(--ink)] bg-[var(--toggle-active)]"
            >
              Invoice
            </Link>
            <Link
              href="/pos"
              className="px-3 py-1 rounded-full text-xs font-medium text-[var(--text-muted)] hover:text-[var(--ink)]"
            >
              POS
            </Link>
            <Link
              href="/mygarage"
              className="px-3 py-1 rounded-full text-xs font-medium text-[var(--text-muted)] hover:text-[var(--ink)]"
            >
              MyGarage
            </Link>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--toggle-active)] border border-[var(--track-beige)] text-[11px] sm:text-xs font-mono text-[var(--text-label)]">
          <span>India &amp; Worldwide</span>
          <span className="text-[var(--text-faint)]">•</span>
          <span>Offline-First Suite</span>
        </div>

        <h1 className="text-3xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] text-[var(--ink)]">
          Software that runs your <em className="italic">business</em>, anywhere.
        </h1>

        <p className="text-sm sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed font-sans">
          Fast retail billing, restaurant POS, and vehicle fleet management—built in India for
          shops, hospitality teams, and operators worldwide.
        </p>

        <div className="pt-1 sm:pt-2 grid grid-cols-2 sm:flex items-center justify-center gap-2.5 sm:gap-3.5">
          <Button
            href="/demo"
            variant="cta"
            size="md"
            className="w-full sm:w-auto sm:h-12 sm:px-6 sm:text-base text-xs sm:text-sm"
            icon={<ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          >
            Book Free Demo
          </Button>

          <Link
            href="/pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center h-10 sm:h-12 px-4 sm:px-6 rounded-xl text-xs sm:text-sm font-semibold text-[var(--ink)] bg-[var(--toggle-active)] border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
