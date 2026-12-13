import React from "react";
import Link from "next/link";
import { Barcode, Tag, Printer, ArrowRight, CheckCircle2 } from "lucide-react";

export function BarcodeSection() {
  const PILLARS = [
    {
      title: "Scan Products Faster",
      desc: "Use compatible USB and wireless barcode scanners for immediate, error-free product lookup at the counter.",
      icon: <Barcode className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Generate Product Labels",
      desc: "Prepare standard barcode labels (Code128 / EAN) with product title, MRP, selling price, and store name.",
      icon: <Tag className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Use Your Existing Printing Setup",
      desc: "Support for multi-label A4 sheets and standard thermal barcode printers reduces the need for expensive proprietary hardware.",
      icon: <Printer className="w-5 h-5 text-[var(--accent-green)]" />
    }
  ];

  return (
    <section className="py-24 bg-[var(--bg-cream)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Your Product Barcodes. <br className="hidden sm:inline" />
            Ready When You Need Them.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            Create and print product barcode labels without making your workflow unnecessarily complicated. WebRajya Invoice is designed to bring product identification and barcode generation into the billing workflow.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PILLARS.map(p => (
            <div
              key={p.title}
              className="p-7 rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-xs hover:border-[var(--accent-green)]/40 hover:shadow-md transition-colors space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent-green)]/10 border border-[var(--accent-green)]/20 flex items-center justify-center">
                  {p.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--ink)]">{p.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{p.desc}</p>
              </div>

              <div className="pt-3 border-t border-[var(--track-beige)] flex items-center gap-1.5 text-xs font-mono text-[var(--accent-green)] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Hardware Flexible
              </div>
            </div>
          ))}
        </div>

        {/* Visual Mock Label Card */}
        <div className="p-8 rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-sm max-w-xl mx-auto space-y-4 text-center">
          <span className="text-xs font-mono text-[var(--text-muted)] font-semibold">Sample Barcode Label Output</span>
          
          <div className="p-4 rounded-2xl bg-[var(--bg-cream)] border-2 border-dashed border-[var(--track-beige)] inline-block font-mono text-xs space-y-1">
            <span className="font-bold text-[var(--ink)] block text-sm">RAJESH STATIONERY</span>
            <span className="text-[var(--text-muted)] block text-xs">Classmate Notebook 200p</span>
            <div className="py-2 flex justify-center">
              {/* Visual simulated barcode bars */}
              <div className="h-10 w-48 flex items-stretch gap-1 bg-[var(--toggle-active)] p-1 border border-[var(--track-beige)]">
                <div className="w-1 bg-[var(--accent-green)]" />
                <div className="w-2 bg-[var(--accent-green)]" />
                <div className="w-0.5 bg-[var(--accent-green)]" />
                <div className="w-3 bg-[var(--accent-green)]" />
                <div className="w-1 bg-[var(--accent-green)]" />
                <div className="w-2 bg-[var(--accent-green)]" />
                <div className="w-1 bg-[var(--accent-green)]" />
                <div className="w-3 bg-[var(--accent-green)]" />
                <div className="w-2 bg-[var(--accent-green)]" />
                <div className="w-1 bg-[var(--accent-green)]" />
                <div className="w-3 bg-[var(--accent-green)]" />
                <div className="w-1 bg-[var(--accent-green)]" />
              </div>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-[var(--ink)] pt-1">
              <span>SKU: STN-101</span>
              <span>MRP: ₹90.00</span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/demo?product=invoice&feature=barcode"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-green)] hover:text-[var(--accent-green)]"
            >
              <span>Explore Barcode Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="text-[11px] font-mono text-[var(--text-label)] italic">
            *Compatible with 1D barcode scanners (HID keyboard emulation mode) and standard A4 label printing.
          </p>
        </div>

      </div>
    </section>
  );
}
