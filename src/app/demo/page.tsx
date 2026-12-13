import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck, MapPin, Store, MessageCircle, Phone, Loader2 } from "lucide-react";
import { NagpurRetailDemoForm } from "@/components/demo/NagpurRetailDemoForm";
import { LAUNCH_CONFIG } from "@/config/launch";

export const metadata: Metadata = {
  title: "Book a Free Live Demo | WebRajya (Invoice, POS & MyGarage)",
  description:
    "Schedule a 20-minute live demonstration of WebRajya Invoice, POS, or MyGarage from anywhere in India or worldwide. 3-day free trial with personal onboarding.",
  alternates: {
    canonical: "https://webrajya.com/demo",
  },
  keywords: [
    "WebRajya Free Demo",
    "Billing Software Live Demo",
    "Restaurant POS Demo",
    "Fleet Software Trial"
  ],
  openGraph: {
    title: "Book a Free Live Demo | WebRajya",
    description: "3-day free trial after live demo. Personal onboarding support for India and worldwide.",
    url: "https://webrajya.com/demo",
    siteName: "WebRajya",
    locale: "en_IN",
    type: "website"
  }
};

export default function DemoPage() {
  return (
    <div className="w-full bg-[var(--bg-cream)] text-[var(--ink)] min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glow */}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Nagpur Launch Value & Trust */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight leading-tight">
                See WebRajya on Your Counter.
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
                Affordable, easy-to-use, complete billing and inventory software with personal customer support.
              </p>
              <p className="text-xs font-mono font-bold text-[var(--accent-green)] bg-[var(--accent-lavender)] px-3 py-2 rounded-xl border border-[var(--track-beige)] inline-block">
                3-day free trial after live demo. Personal setup help.
              </p>
            </div>

            {/* Target Shop Types */}
            <div className="bg-[var(--toggle-active)] rounded-3xl p-6 border border-[var(--track-beige)] shadow-sm space-y-4">
              <span className="text-xs font-mono text-[var(--text-muted)] font-bold block">
                Targeted Retail Workflows:
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[var(--ink)]">
                <span className="flex items-center gap-1.5 p-2 rounded-lg bg-[var(--bg-cream)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Mobile Shops
                </span>
                <span className="flex items-center gap-1.5 p-2 rounded-lg bg-[var(--bg-cream)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Electronics
                </span>
                <span className="flex items-center gap-1.5 p-2 rounded-lg bg-[var(--bg-cream)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Clothing / Garments
                </span>
                <span className="flex items-center gap-1.5 p-2 rounded-lg bg-[var(--bg-cream)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Footwear Stores
                </span>
                <span className="flex items-center gap-1.5 p-2 rounded-lg bg-[var(--bg-cream)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Stationery &amp; Books
                </span>
                <span className="flex items-center gap-1.5 p-2 rounded-lg bg-[var(--bg-cream)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Furniture Stores
                </span>
              </div>
            </div>

            {/* Local Trust Badges */}
            <div className="space-y-3 text-xs text-[var(--text-muted)] font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
                <span>Global Onboarding: Live online demos across India &amp; worldwide</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
                <span>Call our desk directly: {LAUNCH_CONFIG.PHONE_DISPLAY}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
                <span>Zero deposit, zero credit card requirement during evaluation</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Converting Demo Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="p-12 rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] flex items-center justify-center text-xs font-mono text-[var(--text-muted)] gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-green)]" />
                  <span>Loading Demo Booking Form...</span>
                </div>
              }
            >
              <NagpurRetailDemoForm />
            </Suspense>
          </div>

        </div>
      </div>
    </div>
  );
}
