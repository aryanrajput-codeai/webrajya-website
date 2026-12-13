import React from "react";
import { Sparkles, Zap, Network, ShieldCheck, Building2, Sliders } from "lucide-react";
import { WEBRAJYA_PRINCIPLES } from "@/data/company";

export function WhyWebRajya() {
  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-5 h-5 text-[var(--accent-green)]" />,
    Zap: <Zap className="w-5 h-5 text-[var(--accent-green)]" />,
    Network: <Network className="w-5 h-5 text-[var(--ink)]" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[var(--accent-green)]" />,
    Building2: <Building2 className="w-5 h-5 text-[var(--ink)]" />,
    Sliders: <Sliders className="w-5 h-5 text-[var(--accent-green)]" />
  };

  return (
    <section id="why-webrajya" className="py-24 relative overflow-hidden bg-[var(--bg-cream)]">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight">
            Why WebRajya?
          </h2>
          <p className="text-[var(--text-muted)] text-base">
            Every line of code and UI component in WebRajya is crafted around six fundamental engineering principles.
          </p>
        </div>

        {/* 6 Principles Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WEBRAJYA_PRINCIPLES.map((principle, index) => (
            <div
              key={principle.title}
              className="group p-6 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 hover:border-[var(--accent-green)] shadow-sm hover:shadow-md transition-colors duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center justify-center transition-transform">
                  {iconMap[principle.icon]}
                </div>
                <h3 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent-green)] transition-colors">
                  {principle.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>Principle #{index + 1}</span>
                <span className="text-[var(--ink)] font-semibold group-hover:text-[var(--accent-green)] transition-colors">Core Standard</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
