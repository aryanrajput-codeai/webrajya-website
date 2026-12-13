import React from "react";
import { Sparkles, Utensils, FileText, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export function DemoHero() {
  return (
    <div className="space-y-6 font-sans">
      <div className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight leading-tight">
          See WebRajya in action.
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          Tell us a little about your business and we&apos;ll help you explore the WebRajya product that fits your workflow.
        </p>
      </div>

      {/* Product Highlights */}
      <div className="space-y-4 pt-4 border-t border-[var(--ink)]/10">
        <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-[var(--ink)] font-bold text-sm">
            <Utensils className="w-4 h-4 text-[var(--accent-green)]" />
            <span>WebRajya POS</span>
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Billing, orders, kitchen KDS, payments and restaurant inventory management.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-[var(--ink)] font-bold text-sm">
            <FileText className="w-4 h-4 text-[var(--accent-green)]" />
            <span>WebRajya Invoice</span>
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Professional invoicing, customer directory, payment tracking and receivables.
          </p>
        </div>
      </div>

      {/* Trust Callouts */}
      <div className="pt-2 space-y-2 font-mono text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
          <span>Tailored 1-on-1 walkthrough with software specialists</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[var(--ink)] shrink-0" />
          <span>No credit card required • Dedicated setup guidance</span>
        </div>
      </div>
    </div>
  );
}
