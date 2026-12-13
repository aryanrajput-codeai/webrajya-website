"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, UtensilsCrossed, Car, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type PreviewKey = "invoice" | "pos" | "mygarage";

const PREVIEW_TABS: { key: PreviewKey; label: string; href: string }[] = [
  { key: "invoice", label: "Invoice", href: "/invoice" },
  { key: "pos", label: "POS", href: "/pos" },
  { key: "mygarage", label: "MyGarage", href: "/mygarage" },
];

export function GlobalHero() {
  const [activeTab, setActiveTab] = useState<PreviewKey>("invoice");

  return (
    <section className="pt-22 sm:pt-36 pb-10 sm:pb-20 bg-[var(--bg-cream)] text-[var(--ink)] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
          {/* Compact Mobile Product Quick-Switch */}
          <div className="flex lg:hidden justify-center">
            <div className="inline-flex items-center p-1 rounded-full bg-[var(--track-beige)] border border-[var(--track-beige)]">
              <Link
                href="/invoice"
                className="px-3 py-1 rounded-full text-xs font-medium text-[var(--ink)] bg-[var(--toggle-active)]"
              >
                Invoice
              </Link>
              <Link
                href="/pos"
                className="px-3 py-1 rounded-full text-xs font-medium text-[var(--text-muted)] hover:text-[var(--ink)]"
              >
                POS
              </Link>
              <Link
                href="/mygarage"
                className="px-3 py-1 rounded-full text-xs font-medium text-[var(--text-muted)] hover:text-[var(--ink)]"
              >
                MyGarage
              </Link>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--toggle-active)] border border-[var(--track-beige)] text-[11px] sm:text-xs font-mono text-[var(--text-label)]">
            <span>India &amp; Worldwide</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>Offline-First Suite</span>
          </div>

          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.06] text-[var(--ink)]">
            Software that runs your <em className="italic">business</em>, anywhere.
          </h1>

          <p className="text-sm sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed font-sans">
            Fast retail billing, restaurant POS, and vehicle fleet management—built in India for
            shops, hospitality teams, and operators worldwide.
          </p>

          <div className="pt-1 sm:pt-2 grid grid-cols-2 sm:flex items-center justify-center gap-2.5 sm:gap-3.5">
            <Button
              href="/demo"
              variant="cta"
              size="md"
              className="w-full sm:w-auto sm:min-h-12 sm:px-6 sm:text-base text-xs sm:text-sm"
              icon={<ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            >
              Book Free Demo
            </Button>

            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-10 sm:min-h-12 px-4 sm:px-6 rounded-xl text-xs sm:text-sm font-semibold text-[var(--ink)] bg-[var(--toggle-active)] border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>

        {/* Framed Interactive 3-Product Preview Window */}
        <div className="rounded-2xl sm:rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] overflow-hidden shadow-xs">
          {/* Window Bar */}
          <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[var(--bg-cream)] border-b border-[var(--track-beige)] flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex items-center p-1 rounded-full bg-[var(--track-beige)]">
              {PREVIEW_TABS.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3 sm:px-4 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--toggle-active)] text-[var(--ink)] font-semibold shadow-xs"
                        : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link
              href={PREVIEW_TABS.find((t) => t.key === activeTab)?.href ?? "/invoice"}
              className="text-xs font-mono font-semibold text-[var(--accent-green)] hover:text-[var(--ink)] inline-flex items-center gap-1 transition-colors"
            >
              <span>Open {PREVIEW_TABS.find((t) => t.key === activeTab)?.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Preview Body */}
          <div className="p-4 sm:p-6">
            {activeTab === "invoice" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                <div className="md:col-span-7 space-y-2.5 text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-green)] font-semibold">
                    <FileText className="w-4 h-4" />
                    <span>Counter Billing &amp; Thermal MRP Savings</span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Dual GST &amp; Cash Memo billing with F4/F9 shortcuts, AI purchase bill scanning,
                    and highlighted <strong className="text-[var(--ink)]">YOU SAVED ON MRP</strong> on 80mm/58mm receipts.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">Offline IndexedDB</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">Shop Expenses</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">CA Excel Exports</span>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl bg-[var(--bg-cream)] border border-[var(--track-beige)] p-3.5 font-mono text-xs space-y-2 tabular-nums">
                  <div className="flex items-center justify-between border-b border-[var(--track-beige)] pb-1.5 text-[11px] text-[var(--text-label)]">
                    <span>80mm Thermal Preview</span>
                    <span className="text-[var(--accent-green)] font-semibold">Paid · UPI</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink)]">Classmate Notebook ×2</span>
                    <span className="text-[var(--ink)] font-semibold">₹171</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                    <span>MRP ₹190 · Discount</span>
                    <span>-₹19</span>
                  </div>
                  <div className="pt-1.5 border-t border-dashed border-[var(--track-beige)] flex items-center justify-between text-[var(--ink-on-lavender)] bg-[var(--accent-lavender)] px-2.5 py-1.5 rounded-lg font-semibold">
                    <span>YOU SAVED ON MRP</span>
                    <span>₹19.00</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "pos" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                <div className="md:col-span-7 space-y-2.5 text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-green)] font-semibold">
                    <UtensilsCrossed className="w-4 h-4" />
                    <span>High-Speed Restaurant &amp; QSR Terminal</span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Keyboard-driven ordering, instant Kitchen KOT routing, live table floor plans,
                    and split tender settlement that keeps running during internet drops.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">&lt; 1ms Hotkeys</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">Kitchen KDS</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">Table QR Ordering</span>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] p-3.5 font-mono text-xs space-y-2 tabular-nums">
                  <div className="flex items-center justify-between border-b border-[var(--toggle-active)]/15 pb-1.5 text-[11px]">
                    <span className="text-[var(--accent-lavender)] font-semibold">KOT #104 • Table T-04</span>
                    <span className="text-[var(--toggle-active)]/80">Dine-In</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2× Artisanal Pizza (14&quot;)</span>
                    <span>₹840</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2× Cold Brew Shake</span>
                    <span>₹420</span>
                  </div>
                  <div className="pt-1.5 border-t border-[var(--toggle-active)]/15 flex items-center justify-between text-[var(--accent-lavender)] font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Kitchen Printed
                    </span>
                    <span>Total ₹1,260</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "mygarage" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                <div className="md:col-span-7 space-y-2.5 text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-green)] font-semibold">
                    <Car className="w-4 h-4" />
                    <span>Vehicle Document Locker &amp; Fleet Ledger</span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Organize RC, insurance, PUC, service history, and expense analytics for personal
                    vehicles or commercial fleets—with automated expiry alerts and QR/PDF sharing.
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">Expiry Alerts</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">Service Ledger</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)]">QR / PDF Export</span>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl bg-[var(--bg-cream)] border border-[var(--track-beige)] p-3.5 font-mono text-xs space-y-2 tabular-nums">
                  <div className="flex items-center justify-between border-b border-[var(--track-beige)] pb-1.5 text-[11px]">
                    <span className="font-semibold text-[var(--ink)]">Fleet Unit #08</span>
                    <span className="px-2 py-0.5 rounded bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px]">Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Insurance Status</span>
                    <span className="text-[var(--ink)] font-semibold">Renews in 14d</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Last Service</span>
                    <span className="text-[var(--ink)]">42,500 km · ₹3,450</span>
                  </div>
                  <div className="pt-1.5 border-t border-[var(--track-beige)] flex items-center justify-between text-[var(--accent-green)] font-semibold">
                    <span>Document Locker</span>
                    <span>4 / 4 Verified</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
