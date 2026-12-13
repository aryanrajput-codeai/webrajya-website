"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_CONFIG, FEATURE_INCLUSION_ASSUMPTION_NOTE } from "@/config/pricing";
import { GstNote } from "@/components/ui/GstNote";
import { LAUNCH_CONFIG } from "@/config/launch";

export function InvoicePricingSection() {
  const invoiceConfig = PRICING_CONFIG.invoice;
  const plans = invoiceConfig.plans || [];

  return (
    <section id="pricing" className="py-24 bg-[var(--bg-cream)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono text-[var(--accent-green)] font-bold">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Simple Plans for WebRajya Invoice
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            All core features included across every plan. Choose the billing period that fits your retail operations.
          </p>
          <p className="text-xs text-[var(--accent-green)] font-mono font-medium">
            {FEATURE_INCLUSION_ASSUMPTION_NOTE}
          </p>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
          {plans.map((plan) => {
            const isYearly = plan.id === "yearly";
            const isEarlyLifetime = plan.id === "early_lifetime";
            const isLifetime = plan.id === "lifetime";

            return (
              <div
                key={plan.id}
                className="rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex flex-col justify-between transition-colors bg-[var(--toggle-active)] border border-[var(--track-beige)] relative"
              >
                <div className="flex-1 flex flex-col">
                  {/* Aligned Badge Slot */}
                  <div className="min-h-6 flex items-center mb-2">
                    {isEarlyLifetime ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[var(--accent-green)] text-[var(--toggle-active)] whitespace-nowrap">
                        <Flame className="w-3 h-3 shrink-0" />
                        <span>{LAUNCH_CONFIG.EARLY_LIFETIME_SLOTS_REMAINING} Slots</span>
                      </span>
                    ) : isYearly ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[var(--accent-green)]/10 text-[var(--accent-green)] border border-[var(--accent-green)]/20 whitespace-nowrap">
                        <Sparkles className="w-3 h-3 shrink-0" /> Popular
                      </span>
                    ) : (
                      <div className="h-6" aria-hidden="true" />
                    )}
                  </div>

                  {/* Aligned Plan Name & Tagline */}
                  <div>
                    <h3 className="text-base sm:text-2xl font-medium text-[var(--ink)] tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-1 line-clamp-2 leading-snug sm:leading-relaxed">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Clean Open Price Section (No heavy box) */}
                  <div className="pt-3 pb-3 sm:pt-4 sm:pb-4 border-b border-[var(--track-beige)] flex flex-col justify-end sm:min-h-[125px]">
                    <div className="h-4 flex items-center">
                      {plan.formattedRegularPrice ? (
                        <span className="text-[10px] sm:text-xs line-through text-[var(--text-label)] tabular-nums">
                          Regular {plan.formattedRegularPrice}
                        </span>
                      ) : (
                        <span className="invisible text-[10px] sm:text-xs">Regular</span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5 my-1">
                      <span className="text-xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight leading-none tabular-nums">
                        {plan.formattedPrice}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-muted)]">
                        {plan.billingPeriod}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mt-1 min-h-6">
                      <span className="text-[11px] sm:text-xs font-bold text-[var(--text-muted)]">
                        {plan.effectiveMonthlyCost}
                      </span>
                      {plan.savingsText && (
                        <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] font-bold bg-[var(--accent-lavender)] text-[var(--accent-green)] border border-[var(--track-beige)] whitespace-nowrap">
                          {isEarlyLifetime ? "Save ₹6,000" : "Save 17%"}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 text-[11px] text-[var(--text-label)]">
                      <GstNote />
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="pt-3 sm:pt-4 space-y-2 flex-1">
                    <span className="text-[10px] font-mono text-[var(--text-label)] font-bold block">
                      Included:
                    </span>
                    <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-[var(--text-muted)]">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 leading-snug">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 text-[var(--accent-green)] mt-0.5"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lifetime Note (Clean subtle note, no heavy dashed box) */}
                  <div className="min-h-[55px] pt-3 flex flex-col justify-end">
                    {plan.lifetimeNote ? (
                      <p className="text-[11px] text-[var(--text-label)] leading-relaxed font-sans italic">
                        {plan.lifetimeNote}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* CTA Button pinned to bottom */}
                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[var(--track-beige)]">
                  <Button
                    href={plan.ctaHref("invoice")}
                    variant={isEarlyLifetime || isYearly ? "cta" : "outline"}
                    size="sm"
                    className="w-full font-semibold text-xs sm:text-sm whitespace-nowrap px-2.5 sm:px-4"
                    icon={<ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                  >
                    <span className="sm:hidden">Book Demo</span>
                    <span className="hidden sm:inline">{plan.ctaLabel}</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Demo & Full Pricing Link */}
        <div className="text-center pt-2">
          <Button href="/pricing?product=invoice" variant="outline" size="lg">
            Compare All Plan Details &rarr;
          </Button>
        </div>

      </div>
    </section>
  );
}
