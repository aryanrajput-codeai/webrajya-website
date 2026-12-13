import React from "react";
import { CalendarCheck, PlayCircle, Settings, Store, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function FourStepFlow() {
  const STEPS = [
    {
      step: "01",
      title: "Book Free Demo",
      description:
        "Schedule a quick 20-minute live demonstration. Our team visits your shop in Nagpur or joins via video call.",
      icon: CalendarCheck
    },
    {
      step: "02",
      title: "3-Day Free Trial",
      description:
        "Test billing on your own counter with your products and thermal printer. Zero upfront fee or payment deposit.",
      icon: PlayCircle
    },
    {
      step: "03",
      title: "Setup With Our Help",
      description:
        "We assist with Excel catalog import, barcode scanner pairing, printer margins, and 10-minute staff training.",
      icon: Settings
    },
    {
      step: "04",
      title: "Start Fast Billing",
      description:
        "Settle customer bills in seconds, track inventory live, and keep customer Khata ledgers completely organized.",
      icon: Store
    }
  ];

  return (
    <section className="py-24 bg-[var(--bg-cream)] px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            From Demo to Live Billing in 4 Simple Steps
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg">
            No technical hurdles. Our local Nagpur onboarding team ensures a completely smooth transition.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-[var(--toggle-active)] rounded-3xl p-6 sm:p-8 border border-[var(--track-beige)]/90 shadow-sm relative flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--accent-lavender)] text-[var(--accent-green)] flex items-center justify-center border border-[var(--track-beige)]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-medium font-mono text-[var(--toggle-active)]">
                      {item.step}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-[var(--ink)]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-xs font-mono font-medium text-[var(--text-muted)]">
                  {index === 0 && "Step 1 of 4 • Online or In-Shop"}
                  {index === 1 && "Step 2 of 4 • Zero Risk"}
                  {index === 2 && "Step 3 of 4 • Local Nagpur Support"}
                  {index === 3 && "Step 4 of 4 • Live Counter"}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Callout */}
        <div className="text-center pt-2">
          <Button href="/demo" variant="cta" size="xl">
            Book Your Free Demo Today &rarr;
          </Button>
          <p className="text-xs text-[var(--text-muted)] font-mono mt-3">
            3-day free trial after live demo • Free personal setup help in Nagpur
          </p>
        </div>
      </div>
    </section>
  );
}

