import React from "react";
import Link from "next/link";
import { ArrowRight, FileText, UtensilsCrossed, Car, WifiOff, Globe, ShieldCheck } from "lucide-react";

const PRODUCTS = [
  {
    name: "WebRajya Invoice",
    tag: "Retail & Wholesale",
    description:
      "Fast billing, barcode inventory, and customer khata that works even without internet.",
    href: "/invoice",
    icon: FileText,
    iconBg: "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)]",
  },
  {
    name: "WebRajya POS",
    tag: "Restaurants & Cafes",
    description:
      "Hotkey billing terminal, kitchen KOT, table management, and instant receipt printing.",
    href: "/pos",
    icon: UtensilsCrossed,
    iconBg: "bg-[var(--accent-green)] text-[var(--toggle-active)]",
  },
  {
    name: "MyGarage",
    tag: "Auto & Fleet",
    description:
      "Vehicle document locker, service history ledger, expiry alerts, and QR/PDF exports.",
    href: "/mygarage",
    icon: Car,
    iconBg: "bg-[var(--toggle-active)] text-[var(--ink)]",
  },
] as const;

const PILLARS = [
  {
    title: "Offline-First Speed",
    description: "Keep billing and managing operations smoothly even when internet drops.",
    icon: WifiOff,
  },
  {
    title: "India & Worldwide",
    description: "Built for local retail and hospitality teams across India and global markets.",
    icon: Globe,
  },
  {
    title: "Transparent Plans",
    description: "Clear monthly, annual, and lifetime options with zero hidden surprises.",
    icon: ShieldCheck,
  },
] as const;

export function MinimalProductsShowcase() {
  return (
    <section className="py-8 sm:py-16 bg-[var(--bg-cream)] text-[var(--ink)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Products Grid */}
        <div className="space-y-3 sm:space-y-4">
          <span className="text-xs font-mono text-[var(--text-label)] block">
            Products
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
            {PRODUCTS.map((product) => {
              const Icon = product.icon;
              return (
                <Link
                  key={product.href}
                  href={product.href}
                  className="group p-4 sm:p-6 rounded-2xl bg-[var(--track-beige)]/55 border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors flex flex-col justify-between gap-4 sm:gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl border border-[var(--ink)]/15 flex items-center justify-center ${product.iconBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--toggle-active)] border border-[var(--track-beige)] text-[var(--text-muted)]">
                        {product.tag}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-2xl font-normal text-[var(--ink)]">
                        {product.name}
                      </h2>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] group-hover:translate-x-0.5 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Minimal 3-Column Principles */}
        <div className="pt-6 border-t border-[var(--track-beige)] grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[var(--toggle-active)] border border-[var(--track-beige)] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[var(--accent-green)]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-normal text-[var(--ink)]">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
