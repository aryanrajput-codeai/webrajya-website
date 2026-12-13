import React from "react";
import Link from "next/link";
import { FileEdit, Share2, ArrowRightCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export function QuotationsSection() {
  const STEPS = [
    {
      title: "Create Professional Estimates",
      desc: "Prepare itemized quotations with products, quantities, rates, and applicable delivery or payment terms.",
      icon: <FileEdit className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Share with Your Customer",
      desc: "Generate clean quotations that can be printed on letterhead or shared electronically with institution buyers.",
      icon: <Share2 className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Convert Approved Quotations",
      desc: "Move accepted quotation details directly into a live bill without re-typing line items manually.",
      icon: <ArrowRightCircle className="w-5 h-5 text-[var(--accent-green)]" />
    }
  ];

  return (
    <section className="py-24 bg-[var(--toggle-active)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            From Quotation to Invoice. <br className="hidden sm:inline" />
            Without Starting Again.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            Preparing a quotation for a school, college, office or wholesale customer shouldn&apos;t mean entering the same products twice. WebRajya Invoice is designed to support a smoother quotation-to-billing workflow.
          </p>
        </div>

        {/* 3 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {STEPS.map(s => (
            <div
              key={s.title}
              className="p-7 rounded-3xl bg-[var(--bg-cream)] border border-[var(--track-beige)] shadow-xs hover:border-[var(--accent-green)]/40 hover:shadow-md transition-colors space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] flex items-center justify-center shadow-xs">
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--ink)]">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
              </div>

              <div className="pt-3 border-t border-[var(--track-beige)] flex items-center gap-1.5 text-xs font-mono text-[var(--accent-green)] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Fast Conversion
              </div>
            </div>
          ))}
        </div>

        {/* Action Link & Note */}
        <div className="text-center space-y-3">
          <Link
            href="/demo?product=invoice&feature=quotations"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <span>Explore Quotations Workflow</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-[11px] font-mono text-[var(--text-label)]">
            *Quotation conversion automatically adjusts inventory upon final invoice confirmation.
          </p>
        </div>

      </div>
    </section>
  );
}
