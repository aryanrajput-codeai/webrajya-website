"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_CONFIG, FEATURE_INCLUSION_ASSUMPTION_NOTE } from "@/config/pricing";
import { GstNote } from "@/components/ui/GstNote";

export function PosPricingSection() {
  const posConfig = PRICING_CONFIG.pos;
  const plans = posConfig.plans || [];

  return (
    <section id="pricing" className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono text-[var(--accent-green)] font-bold">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Simple Plans for WebRajya POS
          </h2>
          <p className="text-[var(--ink)]/70 text-base sm:text-lg leading-relaxed">
            All core POS features included across every plan. Choose the billing period that fits your restaurant.
          </p>
          <p className="text-xs text-[var(--accent-green)] font-mono font-medium">
            {FEATURE_INCLUSION_ASSUMPTION_NOTE}
          </p>
        </div>

        {/* 3 Plan Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 items-stretch">
          {plans.map((plan) => {
            const isYearly = plan.id === "yearly";
            const isLifetime = plan.id === "lifetime";

            return (
              <div
                key={plan.id}
                className={`rounded-2xl sm:rounded-3xl p-3.5 sm:p-7 flex flex-col justify-between transition-colors relative ${
                  isYearly
                    ? "bg-[var(--toggle-active)] border-2 border-[var(--accent-green)]"
                    : isLifetime
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--track-beige)]/20"
                    : "bg-[var(--toggle-active)] border border-[var(--track-beige)] hover:border-[var(--ink)]"
                }`}
              >
                {/* Badges */}
                {isYearly && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Best Value • Save ₹1,189
                  </span>
                )}
                {isLifetime && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm font-semibold">
                    Pay once, use forever
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className={`text-xl sm:text-2xl font-medium ${isLifetime ? "text-[var(--toggle-active)]" : "text-[var(--ink)]"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-xs mt-1 min-h-[32px] ${isLifetime ? "text-[var(--toggle-active)]" : "text-[var(--ink)]/70"}`}>
                      {plan.tagline}
                    </p>
                  </div>

                  <div
                    className={`p-3 sm:p-5 rounded-xl sm:rounded-2xl font-mono text-center space-y-1 ${
                      isLifetime
                        ? "bg-[var(--toggle-active)]/10 border border-[var(--track-beige)]/15"
                        : "bg-[var(--bg-cream)] border border-[var(--track-beige)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-center gap-1 sm:gap-1.5">
                      <span className={`text-xl sm:text-4xl font-medium tabular-nums ${isLifetime ? "text-[var(--toggle-active)]" : "text-[var(--ink)]"}`}>
                        {plan.formattedPrice}
                      </span>
                      <span className={`text-xs font-semibold ${isLifetime ? "text-[var(--toggle-active)]" : "text-[var(--ink)]/70"}`}>
                        {plan.billingPeriod}
                      </span>
                    </div>

                    <p className={`text-xs font-bold ${isLifetime ? "text-[var(--accent-lavender)]" : "text-[var(--accent-green)]"}`}>
                      {plan.effectiveMonthlyCost}
                    </p>

                    {plan.savingsText && (
                      <p className={`text-[11px] font-medium ${isLifetime ? "text-[var(--accent-lavender)]" : "text-[var(--accent-green)]"}`}>
                        {plan.savingsText}
                      </p>
                    )}
                  </div>

                  {/* Single shared GST Note */}
                  <GstNote className="text-center" />

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 pt-2">
                    <span
                      className={`text-[10px] font-mono block font-bold ${
                        isLifetime ? "text-[var(--toggle-active)]" : "text-[var(--ink)]"
                      }`}
                    >
                      Included Features:
                    </span>
                    <div className="space-y-2 text-xs">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isLifetime ? "text-[var(--accent-lavender)]" : "text-[var(--accent-green)]"
                            }`}
                          />
                          <span className={isLifetime ? "text-[var(--toggle-active)]" : "text-[var(--ink)]/85"}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lifetime Note if applicable */}
                  {plan.lifetimeNote && (
                    <div className={`p-3 rounded-xl text-[11px] leading-relaxed border border-dashed ${
                      isLifetime ? "bg-[var(--toggle-active)]/5 border-[var(--track-beige)]/20 text-[var(--toggle-active)]" : "bg-[var(--bg-cream)] border-[var(--track-beige)] text-[var(--text-muted)]"
                    }`}>
                      {plan.lifetimeNote}
                    </div>
                  )}
                </div>

                {/* Card CTA */}
                <div className="mt-5 sm:mt-8 pt-3 sm:pt-4 border-t border-[var(--track-beige)]/20">
                  <Button
                    href={plan.ctaHref("pos")}
                    variant={isYearly ? "cta" : isLifetime ? "cta" : "outline"}
                    size="sm"
                    className={`w-full font-semibold text-xs sm:text-sm whitespace-nowrap px-2.5 sm:px-4 ${
                      !isYearly && !isLifetime ? "" : ""
                    }`}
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
          <Button href="/pricing?product=pos" variant="outline" size="lg">
            Compare All POS Plans &rarr;
          </Button>
        </div>

      </div>
    </section>
  );
}
