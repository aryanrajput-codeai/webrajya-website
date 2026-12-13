import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INVOICE_PRICING } from "@/config/pricing";

export function InvoiceFinalCta() {
  return (
    <section className="py-24 bg-[var(--accent-green)] border-t border-[var(--track-beige)]/10 relative overflow-hidden text-[var(--toggle-active)]">
      {/* Background Soft Glow */}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-medium text-[var(--toggle-active)] tracking-tight leading-tight">
          Ready to Make <br className="hidden sm:inline" />
          <span className="text-[var(--accent-lavender)]">
            Billing Simpler?
          </span>
        </h2>

        <p className="text-[var(--track-beige)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Spend less time navigating complicated software and more time running your business. Bring your billing, inventory and customer records into one organized workflow with WebRajya Invoice.
        </p>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Button
            href={INVOICE_PRICING.ctaPrimary.href}
            variant="primary"
            size="xl"
            className="bg-[var(--accent-green)] hover:bg-[var(--accent-green)] border-[var(--accent-green)] text-[var(--toggle-active)] shadow-xl"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            Get Started
          </Button>

          <Button
            href={INVOICE_PRICING.ctaSecondary.href}
            variant="outline"
            size="xl"
            className="text-[var(--toggle-active)] border-[var(--track-beige)]/30 hover:bg-[var(--toggle-active)]/10"
          >
            Book a Demo
          </Button>
        </div>

        <div className="pt-6 border-t border-[var(--track-beige)]/10">
          <p className="font-mono text-xs text-[var(--text-label)]">
            <span className="font-bold text-[var(--toggle-active)]">WEBRAJYA</span> · Technology that runs your business.
          </p>
        </div>

      </div>
    </section>
  );
}
