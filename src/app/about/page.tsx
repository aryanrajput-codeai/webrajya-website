import React from "react";
import type { Metadata } from "next";
import { Sparkles, ShieldCheck, Layers, Cpu, CheckCircle2, ArrowRight, MapPin } from "lucide-react";
import { COMPANY_INFO, WEBRAJYA_PRINCIPLES } from "@/data/company";
import { LAUNCH_CONFIG } from "@/config/launch";
import { Button } from "@/components/ui/button";
import { NagpurLocationMap } from "@/components/ui/NagpurLocationMap";

export const metadata: Metadata = {
  title: "About WebRajya — Affordable, Complete Retail Billing Software",
  description:
    "WebRajya engineers fast, offline-first billing, POS, and fleet management software for businesses across India and worldwide.",
  alternates: {
    canonical: "https://webrajya.com/about",
  },
  openGraph: {
    title: "About WebRajya — Retail Technology Platform",
    description: "Built in India for businesses worldwide with hands-on onboarding support.",
    url: "https://webrajya.com/about",
    siteName: "WebRajya",
    locale: "en_IN",
    type: "website"
  }
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[var(--bg-cream)] text-[var(--ink)] min-h-screen pt-32 pb-24 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        
        {/* HERO Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Software Built for Real Everyday Operations
          </h1>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            Positioning: &ldquo;Affordable, easy-to-use, complete billing and inventory software with
            personal customer support.&rdquo; Built for Indian retailers, wholesalers, and small
            businesses.
          </p>
        </div>

        {/* MISSION & VISION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-lavender)] text-[var(--accent-green)] border border-[var(--track-beige)] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-[var(--ink)]">The WebRajya Vision</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Business billing shouldn&apos;t feel complicated or require expensive consultants. We
              create software tools that eliminate counter friction, prevent stock errors, and give
              shop owners complete control over their store finances.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-lavender)] text-[var(--accent-green)] border border-[var(--track-beige)] flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-[var(--ink)]">Personal Onboarding Support</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Software is only as good as the onboarding behind it. Our team supports businesses across India and worldwide with live remote setup, scanner and printer configuration, data migration, and staff training.
            </p>
          </div>
        </div>

        {/* PRINCIPLES */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono text-[var(--accent-green)] font-bold">
              Engineering Commitments
            </span>
            <h2 className="text-3xl font-medium text-[var(--ink)]">Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEBRAJYA_PRINCIPLES.map((p) => (
              <div key={p.title} className="p-6 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-sm space-y-2">
                <h3 className="font-bold text-[var(--ink)] text-base">{p.title}</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* NAGPUR ONBOARDING HUB LOCATION MAP */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono text-[var(--accent-green)] font-bold">
              Local Presence
            </span>
            <h2 className="text-3xl font-medium text-[var(--ink)]">Headquarters &amp; Support Hub</h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl mx-auto">
              {LAUNCH_CONFIG.NAGPUR_ADDRESS}
            </p>
          </div>
          <NagpurLocationMap />
        </div>

        {/* BOTTOM CTA */}
        <div className="p-10 rounded-3xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-center space-y-6 shadow-xl">
          <h2 className="text-3xl font-medium text-[var(--toggle-active)]">Experience WebRajya Invoice</h2>
          <p className="text-[var(--toggle-active)] text-sm max-w-lg mx-auto">
            Book a 20-minute live demonstration. Test it free for 3 days on your own counter.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/demo" variant="cta" size="md">
              Book Free In-Shop Demo
            </Button>
            <Button
              href="/pricing"
              variant="outline"
              size="md"
              className="text-[var(--toggle-active)] border-[var(--track-beige)]/20 hover:bg-[var(--toggle-active)]/10"
            >
              View Transparent Plans
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
