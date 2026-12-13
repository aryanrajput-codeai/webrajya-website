import React from "react";
import { Search, ShoppingCart, CreditCard, Printer, CheckCircle2 } from "lucide-react";
import { StaggerContainer, StaggerItem, BentoCard } from "@/components/ui/motion";

export function BillingSpeedSection() {
  const STEPS = [
    {
      num: "1",
      title: "Find a Product",
      desc: "Search by product name, item code or supported barcode scanner lookup.",
      icon: <Search className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      num: "2",
      title: "Build the Bill",
      desc: "Add products, adjust quantities effortlessly and apply permitted discounts.",
      icon: <ShoppingCart className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      num: "3",
      title: "Collect Payment",
      desc: "Record the payment method (Cash, UPI, Card) and any outstanding amount.",
      icon: <CreditCard className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      num: "4",
      title: "Print or Share",
      desc: "Generate the invoice using a supported printing or paperless sharing workflow.",
      icon: <Printer className="w-5 h-5 text-[var(--accent-green)]" />
    }
  ];

  return (
    <section id="billing-speed" className="py-24 bg-[var(--toggle-active)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Fewer Clicks. Faster Checkout.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            A busy counter needs software that responds to the cashier. WebRajya Invoice is designed to make everyday billing simple, with quick product search, barcode scanning and keyboard-friendly navigation.
          </p>
        </div>

        {/* 4 Steps Row */}
        <div className="space-y-4">

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map(s => (
              <StaggerItem key={s.num}>
                <BentoCard
                  className="p-6 rounded-3xl bg-[var(--bg-cream)] border border-[var(--track-beige)] shadow-xs hover:border-[var(--accent-green)]/40 hover:shadow-md transition-colors space-y-4 relative h-full flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] flex items-center justify-center shadow-xs">
                        {s.icon}
                      </div>
                      <span className="text-2xl font-medium font-mono text-[var(--track-beige)]">0{s.num}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[var(--ink)]">{s.title}</h3>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </BentoCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Workflow Showcase Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--bg-cream)] border border-[var(--track-beige)] grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
              Designed to Keep Queues Moving
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Every detail is tailored to counter ergonomics: rapid item lookup across thousands of stock items, automatic tax computation, instant discount toggle, and direct thermal/A4 printing with one tap or keyboard shortcut.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-[var(--ink)] pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Hotkey-driven actions
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Barcode auto-detection
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Clear totals with round-off
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-sm space-y-3 font-mono text-xs">
            <div className="flex justify-between pb-2 border-b border-[var(--track-beige)]">
              <span className="font-bold text-[var(--ink)]">Counter Performance</span>
              <span className="text-[var(--accent-green)] font-bold">Responsive</span>
            </div>
            <div className="space-y-1.5 text-[11px] text-[var(--text-muted)]">
              <div className="flex justify-between">
                <span>Product Lookup:</span>
                <span className="font-bold text-[var(--ink)]">Instant Local Cache</span>
              </div>
              <div className="flex justify-between">
                <span>Cart Computation:</span>
                <span className="font-bold text-[var(--ink)]">Real-Time Math</span>
              </div>
              <div className="flex justify-between">
                <span>Printing:</span>
                <span className="font-bold text-[var(--ink)]">ESC/POS &amp; Laser</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
