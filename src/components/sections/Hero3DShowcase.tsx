"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Utensils,
  FileText,
  Car,
  ArrowRight,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Printer,
  Sparkles,
  Layers,
  Share2
} from "lucide-react";
import { Tilt3DCard, FloatZ, Motion3DStage } from "@/components/ui/motion3d";

export function Hero3DShowcase() {
  const [activeHoverCard, setActiveHoverCard] = useState<string | null>("invoice");

  return (
    <div className="w-full py-6 md:py-10">
      <Motion3DStage perspective={1400} className="max-w-6xl mx-auto px-4">
        {/* 3D Product Triad Stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          
          {/* ============================================================ */}
          {/* CARD 1: WEBRAJYA POS (ORANGE ACCENT / TILT LEFT) */}
          {/* ============================================================ */}
          <Tilt3DCard
            maxTilt={12}
            scale={1.03}
            onMouseEnter={() => setActiveHoverCard("pos")}
            onMouseLeave={() => setActiveHoverCard(null)}
            className="rounded-3xl cursor-pointer"
          >
            <div className="h-full rounded-3xl bg-[var(--toggle-active)]/95 backdrop-blur-md border border-[var(--ink)]/10 hover:border-[var(--accent-green)] p-6 sm:p-7 shadow-3d-floating transition-colors duration-300 flex flex-col justify-between relative overflow-hidden group">
              
              {/* Dynamic Top Ambient Glow Accent */}
              
              <div className="space-y-4">
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between">
                  <FloatZ z={35}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/10 border border-[var(--accent-green)]/30 text-xs font-mono font-bold text-[var(--accent-green)]">
                      <Utensils className="w-3.5 h-3.5" />
                      WEBRAJYA POS
                    </span>
                  </FloatZ>
                  
                  <FloatZ z={45}>
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-green)] text-[var(--accent-green)] flex items-center justify-center font-bold shadow-md transition-transform">
                      <Utensils className="w-5 h-5" />
                    </div>
                  </FloatZ>
                </div>

                {/* Title & Micro-Copy */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[var(--ink)] tracking-tight group-hover:text-[var(--accent-green)] transition-colors">
                    Zero-Lag Dining &amp; KOT
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                    Sub-second thermal receipt dispatch and keyboard-driven billing for fast-paced kitchens.
                  </p>
                </div>

                {/* 3D FLOATING TACTILE TICKET (REAL TRANSLATE-Z POP-OUT) */}
                <FloatZ z={55} hoverZDelta={18} className="my-3">
                  <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-xl border border-[var(--track-beige)]/10 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono border-b border-[var(--track-beige)]/10 pb-1.5">
                      <span className="flex items-center gap-1 text-[var(--accent-green)] font-bold">
                        <Printer className="w-3.5 h-3.5" /> Table T-04 · KOT #108
                      </span>
                      <span className="text-[var(--accent-lavender)] font-bold bg-[var(--accent-green)]/15 px-2 py-0.5 rounded">0.4s Printed</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-[var(--toggle-active)]/90 font-medium">
                        <span>Butter Chicken Combo</span>
                        <span className="font-mono text-[var(--accent-green)]">₹340</span>
                      </div>
                      <div className="flex justify-between text-[var(--toggle-active)]/70 text-[11px]">
                        <span>Crispy Garlic Naan × 2</span>
                        <span className="font-mono">₹150</span>
                      </div>
                    </div>
                  </div>
                </FloatZ>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["100% Offline Ready", "Multi-KOT Dispatch", "Thermal USB/LAN"].map((cap) => (
                    <span
                      key={cap}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--ink)] bg-[var(--bg-cream)] px-2.5 py-1 rounded-lg border border-[var(--ink)]/10 font-medium"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[var(--accent-green)]" />
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action CTA with 3D Pop */}
              <div className="pt-6 border-t border-[var(--ink)]/10 mt-4 flex items-center justify-between">
                <FloatZ z={40}>
                  <span className="text-xs font-mono text-[var(--text-muted)]">For Cafes &amp; QSRs</span>
                </FloatZ>
                <FloatZ z={60}>
                  <Link
                    href="/pos"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-xs font-bold hover:bg-[var(--accent-green)] transition-colors shadow-md hover:shadow-lg"
                  >
                    <span>Launch POS</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </FloatZ>
              </div>

            </div>
          </Tilt3DCard>

          {/* ============================================================ */}
          {/* CARD 2: WEBRAJYA INVOICE (NAVY ACCENT / CENTER ELEVATED) */}
          {/* ============================================================ */}
          <Tilt3DCard
            maxTilt={12}
            scale={1.05}
            onMouseEnter={() => setActiveHoverCard("invoice")}
            onMouseLeave={() => setActiveHoverCard(null)}
            className="rounded-3xl cursor-pointer md:-translate-y-2"
          >
            <div className="h-full rounded-3xl bg-[var(--accent-green)] text-[var(--toggle-active)] border-2 border-[var(--accent-green)]/40 hover:border-[var(--accent-green)] p-6 sm:p-7 shadow-3d-invoice transition-colors duration-300 flex flex-col justify-between relative overflow-hidden group">
              
              {/* Dynamic Top Ambient Glow Accent */}
              
              <div className="space-y-4">
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between">
                  <FloatZ z={40}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--toggle-active)]/10 border border-[var(--track-beige)]/20 text-xs font-mono font-bold text-[var(--accent-green)]">
                      <FileText className="w-3.5 h-3.5" />
                      WEBRAJYA INVOICE
                    </span>
                  </FloatZ>
                  
                  <FloatZ z={50}>
                    <div className="w-10 h-10 rounded-2xl bg-[var(--toggle-active)] text-[var(--ink)] flex items-center justify-center font-bold shadow-md transition-transform">
                      <FileText className="w-5 h-5 text-[var(--accent-green)]" />
                    </div>
                  </FloatZ>
                </div>

                {/* Title & Micro-Copy */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[var(--toggle-active)] tracking-tight group-hover:text-[var(--accent-green)] transition-colors">
                    GST Billing &amp; PDF Share
                  </h3>
                  <p className="text-xs text-[var(--toggle-active)]/70 mt-1.5 leading-relaxed">
                    Automated tax calculation, payment ledgers, and 1-click WhatsApp PDF sharing for distributors and shops.
                  </p>
                </div>

                {/* 3D FLOATING INVOICE SLAB (REAL TRANSLATE-Z POP-OUT) */}
                <FloatZ z={65} hoverZDelta={22} className="my-3">
                  <div className="p-3.5 rounded-2xl bg-[var(--toggle-active)]/10 backdrop-blur-md text-[var(--toggle-active)] shadow-2xl border border-[var(--track-beige)]/20 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono border-b border-[var(--track-beige)]/10 pb-1.5">
                      <span className="flex items-center gap-1 text-[var(--toggle-active)] font-bold">
                        <Share2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> INV #WR-2026-894
                      </span>
                      <span className="text-[var(--accent-green)] font-bold bg-[var(--accent-green)]/20 px-2 py-0.5 rounded border border-[var(--accent-green)]/30">Auto GST 18%</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-[var(--toggle-active)] font-semibold">
                        <span>Total Due</span>
                        <span className="font-mono text-[var(--accent-lavender)]">₹70,800</span>
                      </div>
                      <div className="flex justify-between text-[var(--toggle-active)]/70 text-[11px]">
                        <span>Client: Acme Enterprise</span>
                        <span className="text-[var(--accent-green)] font-mono">WhatsApp Sent ✓</span>
                      </div>
                    </div>
                  </div>
                </FloatZ>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Auto Tax Breakdown", "Aging Receivables", "WhatsApp PDF Link"].map((cap) => (
                    <span
                      key={cap}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--toggle-active)]/90 bg-[var(--toggle-active)]/10 px-2.5 py-1 rounded-lg border border-[var(--track-beige)]/10 font-medium"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[var(--accent-green)]" />
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action CTA with 3D Pop */}
              <div className="pt-6 border-t border-[var(--track-beige)]/10 mt-4 flex items-center justify-between">
                <FloatZ z={40}>
                  <span className="text-xs font-mono text-[var(--toggle-active)]/70">For Retail &amp; Agencies</span>
                </FloatZ>
                <FloatZ z={70}>
                  <Link
                    href="/invoice"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--toggle-active)] text-[var(--ink)] text-xs font-bold hover:bg-[var(--accent-green)] hover:text-[var(--toggle-active)] transition-colors shadow-lg hover:shadow-xl"
                  >
                    <span>Launch Invoice</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </FloatZ>
              </div>

            </div>
          </Tilt3DCard>

          {/* ============================================================ */}
          {/* CARD 3: MYGARAGE SAAS (SKY BLUE ACCENT / TILT RIGHT) */}
          {/* ============================================================ */}
          <Tilt3DCard
            maxTilt={12}
            scale={1.03}
            onMouseEnter={() => setActiveHoverCard("mygarage")}
            onMouseLeave={() => setActiveHoverCard(null)}
            className="rounded-3xl cursor-pointer"
          >
            <div className="h-full rounded-3xl bg-[var(--toggle-active)]/95 backdrop-blur-md border border-[var(--ink)]/10 hover:border-[var(--accent-green)] p-6 sm:p-7 shadow-3d-floating transition-colors duration-300 flex flex-col justify-between relative overflow-hidden group">
              
              {/* Dynamic Top Ambient Glow Accent */}
              
              <div className="space-y-4">
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between">
                  <FloatZ z={35}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/10 border border-[var(--accent-green)]/30 text-xs font-mono font-bold text-[var(--accent-green)]">
                      <Car className="w-3.5 h-3.5" />
                      MYGARAGE SAAS
                    </span>
                  </FloatZ>
                  
                  <FloatZ z={45}>
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-green)] text-[var(--accent-green)] flex items-center justify-center font-bold shadow-md transition-transform">
                      <Car className="w-5 h-5 text-[var(--accent-green)]" />
                    </div>
                  </FloatZ>
                </div>

                {/* Title & Micro-Copy */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[var(--ink)] tracking-tight group-hover:text-[var(--accent-green)] transition-colors">
                    Vehicle Locker &amp; Expiry
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                    Digital RC, Insurance &amp; PUC countdown ledgers with emergency QR access for owners &amp; fleets.
                  </p>
                </div>

                {/* 3D FLOATING VEHICLE EXPIRY SLAB (REAL TRANSLATE-Z POP-OUT) */}
                <FloatZ z={55} hoverZDelta={18} className="my-3">
                  <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-xl border border-[var(--track-beige)]/10 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono border-b border-[var(--track-beige)]/10 pb-1.5">
                      <span className="flex items-center gap-1 text-[var(--accent-green)] font-bold">
                        <ShieldCheck className="w-3.5 h-3.5" /> MH 12 AB 4920
                      </span>
                      <span className="text-[var(--accent-lavender)] font-bold bg-[var(--accent-green)]/15 px-2 py-0.5 rounded">14 Days PUC</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-[var(--toggle-active)]/90 font-medium">
                        <span>BMW 330i M-Sport</span>
                        <span className="font-mono text-[var(--accent-lavender)]">Insurance Valid</span>
                      </div>
                      <div className="flex justify-between text-[var(--toggle-active)]/70 text-[11px]">
                        <span>Emergency QR Status</span>
                        <span className="text-[var(--accent-green)] font-mono">Active (1-Scan)</span>
                      </div>
                    </div>
                  </div>
                </FloatZ>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Smart Expiry Alarms", "Maintenance Log", "Digital QR Card"].map((cap) => (
                    <span
                      key={cap}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--ink)] bg-[var(--bg-cream)] px-2.5 py-1 rounded-lg border border-[var(--ink)]/10 font-medium"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[var(--accent-green)]" />
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action CTA with 3D Pop */}
              <div className="pt-6 border-t border-[var(--ink)]/10 mt-4 flex items-center justify-between">
                <FloatZ z={40}>
                  <span className="text-xs font-mono text-[var(--text-muted)]">For Car/Bike &amp; Fleets</span>
                </FloatZ>
                <FloatZ z={60}>
                  <Link
                    href="/mygarage"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-xs font-bold hover:bg-[var(--accent-green)] transition-colors shadow-md hover:shadow-lg"
                  >
                    <span>Launch Garage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </FloatZ>
              </div>

            </div>
          </Tilt3DCard>

        </div>

      </Motion3DStage>
    </div>
  );
}
