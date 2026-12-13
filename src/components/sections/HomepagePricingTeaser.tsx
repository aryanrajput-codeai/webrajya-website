"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Utensils, CheckCircle2, ArrowRight, Sparkles, Flame, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PRICING_CONFIG, LIFETIME_INCLUSION_STATEMENT } from "@/config/pricing";
import { LAUNCH_CONFIG } from "@/config/launch";
import { GstNote } from "@/components/ui/GstNote";

export function HomepagePricingTeaser() {
  const [selectedProduct, setSelectedProduct] = useState<"invoice" | "pos">("invoice");
  const productConfig = PRICING_CONFIG[selectedProduct];
  const plans = productConfig.plans || [];

  return (
    <section id="pricing" className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Fair Pricing. Zero Surprise Hikes.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg">
            Choose your billing solution. All core features included across every plan.
          </p>

          {/* Product Toggle (Invoice | POS, default Invoice) */}
          <div className="pt-2 flex justify-center">
            <div className="p-1.5 rounded-full bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xs flex items-center gap-2 max-w-md w-full relative">
              <button
                type="button"
                onClick={() => setSelectedProduct("invoice")}
                className={`relative flex-1 py-2 px-4 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer z-10 ${
                  selectedProduct === "invoice"
                    ? "text-[var(--toggle-active)]"
                    : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {selectedProduct === "invoice" && (
                  <motion.div
                    layoutId="homepageActiveProductTab"
                    className="absolute inset-0 bg-[var(--accent-green)] rounded-full shadow-xs -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  />
                )}
                <FileText className="w-4 h-4" /> WebRajya Invoice
              </button>

              <button
                type="button"
                onClick={() => setSelectedProduct("pos")}
                className={`relative flex-1 py-2 px-4 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer z-10 ${
                  selectedProduct === "pos"
                    ? "text-[var(--toggle-active)]"
                    : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {selectedProduct === "pos" && (
                  <motion.div
                    layoutId="homepageActiveProductTab"
                    className="absolute inset-0 bg-[var(--accent-green)] rounded-full shadow-xs -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  />
                )}
                <Utensils className="w-4 h-4" /> WebRajya POS
              </button>
            </div>
          </div>
        </div>

        {/* Plan Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProduct}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`grid grid-cols-2 ${
              selectedProduct === "invoice" ? "lg:grid-cols-4" : "md:grid-cols-3"
            } gap-3 sm:gap-6 items-stretch`}
          >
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

                    {/* Features List */}
                    <div className="pt-4 space-y-2.5 flex-1">
                      <span className="text-[10px] font-mono text-[var(--text-label)] font-bold block">
                        Included:
                      </span>
                      <ul className="space-y-2 text-xs text-[var(--text-muted)] min-h-[130px]">
                        {plan.features.slice(0, 4).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 leading-snug">
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--accent-green)] mt-0.5" />
                            <span>{feat}</span>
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

                  {/* Card CTA */}
                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[var(--track-beige)]">
                    <Button
                      href={plan.ctaHref(selectedProduct)}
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
          </motion.div>
        </AnimatePresence>

        {/* View Full Pricing & FAQ Link */}
        <div className="text-center pt-2">
          <Button
            href={`/pricing?product=${selectedProduct}`}
            variant="outline"
            size="lg"
            className="rounded-full"
          >
            Compare Full Details &amp; Read FAQs &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
}
