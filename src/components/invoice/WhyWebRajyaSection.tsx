import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INVOICE_PRICING } from "@/config/pricing";

export function WhyWebRajyaSection() {
  const COMPARISONS = [
    { need: "Faster counter billing", help: "Quick search and keyboard-friendly workflows" },
    { need: "Organized products", help: "Product catalog and category management" },
    { need: "Better stock visibility", help: "Inventory tracking and stock reports" },
    { need: "Clear customer records", help: "Payment history and outstanding balances" },
    { need: "Flexible invoicing", help: "Supported GST and non-GST billing options" },
    { need: "Less repetitive work", help: "Connected billing and inventory workflows" },
    { need: "More informed decisions", help: "Sales and stock reports" },
    { need: "Affordable software", help: "One simple introductory annual price" }
  ];

  return (
    <section className="py-24 bg-[var(--toggle-active)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Designed Around the Way <br className="hidden sm:inline" />
            Indian Retailers Work.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            Retail software shouldn&apos;t force you to change how your store operates. It should make your everyday routine simpler, faster, and more dependable.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl border border-[var(--track-beige)] bg-[var(--bg-cream)] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 bg-[var(--accent-green)] text-[var(--toggle-active)] p-4 sm:p-5 font-mono text-xs font-bold">
            <span className="hidden md:inline">What Your Business Needs</span>
            <span>How WebRajya Invoice Helps</span>
          </div>

          <div className="divide-y divide-[var(--track-beige)]">
            {COMPARISONS.map((row, idx) => (
              <div
                key={row.need}
                className={`grid grid-cols-1 md:grid-cols-2 p-4 sm:p-5 text-xs sm:text-sm transition-colors ${
                  idx % 2 === 0 ? "bg-[var(--toggle-active)]" : "bg-[var(--bg-cream)]"
                }`}
              >
                <div className="font-semibold text-[var(--ink)] pb-1 md:pb-0 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--track-beige)] md:hidden" />
                  <span>{row.need}</span>
                </div>
                <div className="text-[var(--accent-green)] font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
                  <span className="text-[var(--ink)]">{row.help}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-center space-y-6 shadow-xl relative overflow-hidden">

          <div className="space-y-3 relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-medium text-[var(--toggle-active)]">
              Your Shop. Your Workflow. One Connected Platform.
            </h3>
            <p className="text-sm sm:text-base text-[var(--track-beige)] leading-relaxed">
              WebRajya Invoice brings essential retail operations together in one focused billing solution.
            </p>
          </div>

          <div className="relative z-10 pt-2">
            <Button
              href={INVOICE_PRICING.ctaPrimary.href}
              variant="primary"
              size="xl"
              className="bg-[var(--accent-green)] hover:bg-[var(--accent-green)] border-[var(--accent-green)] text-[var(--toggle-active)] shadow-lg"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Get Started with WebRajya Invoice
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
