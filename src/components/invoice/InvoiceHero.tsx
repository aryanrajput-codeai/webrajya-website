"use client";

import React from "react";
import { ArrowRight, Keyboard, Boxes, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvoiceCounterMockup } from "@/components/invoice/InvoiceCounterMockup";
import { INVOICE_PRICING } from "@/config/pricing";
import { Isometric3DStage } from "@/components/ui/Isometric3DStage";
import { Canvas3DScene } from "@/components/ui/Canvas3DScene";

export function InvoiceHero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[var(--bg-cream)]">
      {/* 3D Constellation Mesh Background */}
      <Canvas3DScene className="absolute inset-0 pointer-events-none w-full h-full z-0 opacity-60" />

      {/* Background Soft Glow */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium text-[var(--ink)] tracking-tight leading-[1.08]">
            Billing That Keeps Your <br />
            <span className="text-[var(--accent-green)]">
              Business Moving.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed font-normal">
            Create bills faster, manage your inventory, track customer payments and stay in control of your business—all from one simple platform.
          </p>

          <p className="text-xs sm:text-sm font-semibold text-[var(--ink)] bg-[var(--toggle-active)] inline-block px-4 py-2 rounded-2xl border border-[var(--track-beige)] shadow-xs">
            Designed for Indian retailers, stationery shops, wholesalers and growing businesses.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              href={INVOICE_PRICING.ctaPrimary.href}
              variant="primary"
              size="xl"
              className="bg-[var(--accent-green)] hover:bg-[var(--accent-green)] border-[var(--accent-green)] text-[var(--toggle-active)] shadow-lg"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Get Started
            </Button>
            
            <Button
              href={INVOICE_PRICING.ctaSecondary.href}
              variant="outline"
              size="xl"
              className="border-[var(--ink)]/20 hover:bg-[var(--accent-green)]/5 text-[var(--ink)]"
            >
              Book a Demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-[var(--ink)]/80 font-mono">
            <span className="flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-[var(--accent-green)]" /> Fast, keyboard-friendly billing
            </span>
            <span className="flex items-center gap-2">
              <Boxes className="w-4 h-4 text-[var(--accent-green)]" /> Integrated inventory management
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)]" /> GST &amp; non-GST billing options
            </span>
          </div>
        </div>

        {/* Hero Visual: 3D Realistic Counter Mockup */}
        <div className="pt-4 max-w-6xl mx-auto">
          <Isometric3DStage
            title="Live Retail Billing Counter Interface"
            badge="Interactive 3D Cash Desk"
            accentColor="invoice"
          >
            <InvoiceCounterMockup />
          </Isometric3DStage>
        </div>

      </div>
    </section>
  );
}

