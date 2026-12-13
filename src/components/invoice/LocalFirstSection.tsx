import React from "react";
import { HardDrive, RefreshCw, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INVOICE_PRICING } from "@/config/pricing";

export function LocalFirstSection() {
  const PILLARS = [
    {
      title: "Local-First Workflows",
      desc: "Search and work with locally stored data without requiring a server request for every supported operation.",
      icon: <HardDrive className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Background Synchronization",
      desc: "Queue supported changes locally and synchronize them with the cloud when connectivity returns.",
      icon: <RefreshCw className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Business Data Protection",
      desc: "Use supported backup and export tools to help protect important business records.",
      icon: <ShieldCheck className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Responsive Billing",
      desc: "Keep the cashier's workflow focused on creating bills, recording payments and serving customers.",
      icon: <Zap className="w-5 h-5 text-[var(--accent-green)]" />
    }
  ];

  return (
    <section className="py-24 bg-[var(--accent-green)] text-[var(--toggle-active)] border-t border-[var(--track-beige)]/10 relative overflow-hidden">
      {/* Background radial highlight */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--toggle-active)] tracking-tight">
            Your Billing Shouldn&apos;t Depend on a <br className="hidden sm:inline" />
            Perfect Internet Connection.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-label)] font-mono font-medium">
            Built for real-world retail conditions.
          </p>
          <p className="text-[var(--track-beige)] text-base leading-relaxed max-w-2xl mx-auto">
            WebRajya Invoice uses a local-first architecture to keep supported operational data available on your device while synchronizing with cloud services when connectivity permits. The result is a billing experience designed around speed, continuity and dependable data handling.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map(p => (
            <div
              key={p.title}
              className="p-6 rounded-3xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/10 backdrop-blur-sm space-y-3 hover:border-[var(--accent-green)]/60 hover:bg-[var(--toggle-active)]/8 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-green)]/20 border border-[var(--accent-green)]/40 flex items-center justify-center">
                {p.icon}
              </div>
              <h3 className="text-base font-bold text-[var(--toggle-active)]">{p.title}</h3>
              <p className="text-xs text-[var(--text-label)] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Section CTA Card with Qualified Claim Note */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/15 max-w-3xl mx-auto text-center space-y-6 shadow-xl backdrop-blur-md">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[var(--toggle-active)]">Keep Your Counter Moving.</h3>
            <p className="text-xs sm:text-sm text-[var(--track-beige)] max-w-xl mx-auto leading-relaxed">
              Explore a billing workflow designed for businesses that cannot afford unnecessary interruptions.
            </p>
          </div>

          <div>
            <Button
              href={INVOICE_PRICING.ctaSecondary.href}
              variant="primary"
              size="lg"
              className="bg-[var(--accent-green)] hover:bg-[var(--accent-green)] border-[var(--accent-green)] text-[var(--toggle-active)]"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Book a Demo
            </Button>
          </div>

          <p className="text-[11px] font-mono text-[var(--text-label)] pt-2 border-t border-[var(--track-beige)]/10 italic">
            *Offline availability depends on the supported feature, device setup and successful synchronization configuration.
          </p>
        </div>

      </div>
    </section>
  );
}
