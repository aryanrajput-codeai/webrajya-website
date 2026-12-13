import React from "react";
import { Utensils, ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PosDemoCta() {
  return (
    <section id="book-demo" className="py-24 bg-[var(--accent-green)] border-t border-[var(--ink)]/10 relative overflow-hidden">
      {/* Background Glow */}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-medium text-[var(--toggle-active)] tracking-tight leading-tight">
          Your restaurant runs every day. <br />
          <span className="text-[var(--accent-green)]">
            Your software should keep up.
          </span>
        </h2>

        <p className="text-[var(--bg-cream)]/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Upgrade your venue operations with WebRajya POS today. Sub-3 second billing, real-time KOT routing, and complete inventory control.
        </p>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            href="/contact?product=pos"
            variant="cta"
            size="xl"
            icon={<ArrowRight className="w-5 h-5" />}
            className="w-full sm:w-auto"
          >
            Get Started
          </Button>

          <Button
            href="/contact?product=pos&demo=true"
            variant="outline"
            size="xl"
            icon={<Play className="w-4 h-4 fill-[var(--accent-green)] text-[var(--accent-green)]" />}
            iconPosition="left"
            className="w-full sm:w-auto text-[var(--toggle-active)] border-[var(--track-beige)]/20 hover:bg-[var(--toggle-active)]/10"
          >
            Book a Demo
          </Button>
        </div>

        <p className="text-xs text-[var(--bg-cream)]/60 font-mono pt-4">
          Setup menus &amp; thermal printers in under 15 minutes • No mandatory lock-in contract
        </p>

      </div>
    </section>
  );
}
