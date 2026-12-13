"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Utensils,
  FileText,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  HelpCircle,
  Clock,
  Flame
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell
} from "@/components/ui/table";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from "@/components/ui/accordion";
import { PRICING_CONFIG, LIFETIME_INCLUSION_STATEMENT } from "@/config/pricing";
import { LAUNCH_CONFIG } from "@/config/launch";
import { GstNote } from "@/components/ui/GstNote";
import { RefundNote } from "@/components/ui/RefundNote";
import { DecemberOfferBanner } from "@/components/sections/DecemberOfferBanner";

function PricingContent() {
  const searchParams = useSearchParams();
  const rawProduct = searchParams.get("product");

  const [manualTab, setManualTab] = useState<"pos" | "invoice" | null>(null);
  const activeTab = manualTab ?? (rawProduct === "pos" ? "pos" : "invoice");
  const setActiveTab = (tab: "pos" | "invoice") => setManualTab(tab);

  const currentProduct = PRICING_CONFIG[activeTab];
  const plans = currentProduct.plans || [];

  const FAQS = [
    {
      id: "faq-renewals",
      question: "How do renewals and advance reminders work?",
      answer:
        "Monthly plans renew every 30 days, and Annual plans renew every 12 months. We send automatic advance renewal notices 7 days and 2 days before expiry via WhatsApp and email so your billing counter never faces unexpected disruption.",
      linkText: "Read Subscription & Auto-Renewal Terms",
      linkHref: "/subscription-terms"
    },
    {
      id: "faq-grace-period",
      question: "What is the 3-day view-only grace period if I stop paying?",
      answer:
        "If your subscription expires before renewal, your software never locks you out of your records. You get an automatic 3-day view-only grace period to view past invoices, customer Khata balances, and export records to Excel. New bill generation resumes immediately upon renewal.",
      linkText: "Read Grace Period Details",
      linkHref: "/subscription-terms"
    },
    {
      id: "faq-upgrade",
      question: "Can I upgrade from Monthly → Annual → Lifetime?",
      answer:
        "Yes, absolutely. Many retailers start on the Monthly plan (₹599/mo) and upgrade to the Annual plan (₹5,999/yr to save ₹1,189) or Early Lifetime (₹19,999 one-time) at any point without losing any customer records or product data."
    },
    {
      id: "faq-early-lifetime",
      question: "What is the Early Lifetime plan for Nagpur?",
      answer:
        `For our December launch in Nagpur, the first ${LAUNCH_CONFIG.EARLY_LIFETIME_SLOTS_TOTAL} customers can secure a Lifetime license for ₹19,999 (saving ₹6,000 off the regular ₹25,999 price). There are currently ${LAUNCH_CONFIG.EARLY_LIFETIME_SLOTS_REMAINING} slots remaining before the price reverts to ₹25,999.`
    },
    {
      id: "faq-lifetime-includes",
      question: "What is included in the Lifetime plan?",
      answer:
        `${LIFETIME_INCLUSION_STATEMENT} You get permanent software operation on your counter with zero monthly or yearly renewal charges.`,
      linkText: "Read Lifetime Terms",
      linkHref: "/lifetime-terms"
    },
    {
      id: "faq-refunds",
      question: "What is your refund policy?",
      answer:
        "We offer a full 3-day free trial on your own counter before any payment is collected. If you experience persistent technical defects that our team cannot resolve within 7 business days, you are eligible for a refund under our policy.",
      linkText: "View Refund Policy",
      linkHref: "/refund-policy"
    },
    {
      id: "faq-gst",
      question: "Are prices inclusive or exclusive of GST?",
      answer:
        "Tax terms are confirmed prior to payment enablement. Invoices with your business GSTIN are provided upon license purchase for input tax credit claims."
    },
    {
      id: "faq-both",
      question: "Can I use both WebRajya Invoice and WebRajya POS together?",
      answer:
        "Yes! Many businesses operating both a retail counter and a dining area or cafe connect WebRajya POS and WebRajya Invoice together. Contact our onboarding team to discuss your multi-counter setup."
    }
  ];

  return (
    <div className="w-full bg-[var(--bg-cream)] text-[var(--ink)] min-h-screen pt-28 pb-20 font-sans relative overflow-hidden">
      {/* December Launch Offer Banner */}
      <div className="mb-8">
        <DecemberOfferBanner />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Simple, Fair Pricing for Your Shop
          </h1>
          <p className="text-[var(--ink)]/80 text-base sm:text-lg leading-relaxed">
            All core features included across every plan. No hidden charges, zero surprise price hikes.
          </p>

          {/* Product Switch Tabs */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex p-1.5 rounded-full bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xs">
              <button
                onClick={() => setActiveTab("invoice")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === "invoice"
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm"
                    : "text-[var(--ink)]/80 hover:text-[var(--ink)]"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>WebRajya Invoice</span>
              </button>
              <button
                onClick={() => setActiveTab("pos")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === "pos"
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm"
                    : "text-[var(--ink)]/80 hover:text-[var(--ink)]"
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span>WebRajya POS</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={`grid grid-cols-2 ${
              activeTab === "invoice" ? "lg:grid-cols-4" : "md:grid-cols-3"
            } gap-3 sm:gap-6 items-stretch`}
          >
            {plans.map((plan) => {
              const isYearly = plan.id === "yearly";
              const isEarlyLifetime = plan.id === "early_lifetime";
              const isLifetime = plan.id === "lifetime";

              return (
                <Card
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
                    <div className="pt-3 sm:pt-4 space-y-2 flex-1">
                      <span className="text-[10px] font-mono text-[var(--text-label)] font-bold block">
                        Included:
                      </span>
                      <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-[var(--text-muted)]">
                        {plan.features.map((feat) => (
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

                  {/* Card CTA pinned to bottom */}
                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[var(--track-beige)]">
                    <Button
                      href={plan.ctaHref(activeTab)}
                      variant={isEarlyLifetime || isYearly ? "cta" : "outline"}
                      size="sm"
                      className="w-full font-semibold text-xs sm:text-sm whitespace-nowrap px-2.5 sm:px-4"
                      icon={<ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                    >
                      <span className="sm:hidden">Book Demo</span>
                      <span className="hidden sm:inline">{plan.ctaLabel}</span>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Compact Comparison Table */}
        <div className="space-y-6 pt-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)]">
              Monthly vs Annual vs Lifetime Comparison
            </h2>
            <p className="text-xs text-[var(--text-muted)] font-mono">
              All core software features are identical across all plans. Only the billing period and savings differ.
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--track-beige)] bg-[var(--toggle-active)] shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-[var(--bg-cream)] font-mono text-[var(--ink)]">
                  <TableHead className="p-4 sm:p-5 font-bold">Feature / Plan Term</TableHead>
                  <TableHead className="p-4 sm:p-5 font-bold">Monthly Plan</TableHead>
                  <TableHead className="p-4 sm:p-5 font-bold text-[var(--accent-green)]">Annual Plan (Best Value)</TableHead>
                  <TableHead className="p-4 sm:p-5 font-bold text-[var(--ink)]">Lifetime License</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="text-xs sm:text-sm">
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">Software Price</TableCell>
                  <TableCell className="p-4 font-mono font-bold">₹599 / month</TableCell>
                  <TableCell className="p-4 font-mono font-bold text-[var(--accent-green)]">₹5,999 / year (~₹500/mo)</TableCell>
                  <TableCell className="p-4 font-mono font-bold text-[var(--accent-green)]">₹19,999 (First 50) / ₹25,999</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">Annual Savings</TableCell>
                  <TableCell className="p-4 font-mono text-[var(--text-muted)]">—</TableCell>
                  <TableCell className="p-4 font-mono font-bold text-[var(--accent-green)]">Saves ₹1,189 / year</TableCell>
                  <TableCell className="p-4 font-mono font-bold text-[var(--accent-green)]">Zero recurring fees forever</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">Fast Counter Billing</TableCell>
                  <TableCell className="p-4">Included</TableCell>
                  <TableCell className="p-4">Included</TableCell>
                  <TableCell className="p-4">Included</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">Inventory &amp; Khata</TableCell>
                  <TableCell className="p-4">Included</TableCell>
                  <TableCell className="p-4">Included</TableCell>
                  <TableCell className="p-4">Included</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">Customer Support SLA</TableCell>
                  <TableCell className="p-4">Standard (Mon-Sat)</TableCell>
                  <TableCell className="p-4 font-semibold text-[var(--accent-green)]">Priority WhatsApp &amp; Remote Desk</TableCell>
                  <TableCell className="p-4">Basic support &amp; bug fixes included</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">3-Day View-Only Grace Period</TableCell>
                  <TableCell className="p-4">3 days</TableCell>
                  <TableCell className="p-4">3 days</TableCell>
                  <TableCell className="p-4 font-mono text-[var(--text-muted)]">Not applicable (Perpetual)</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="p-4 font-semibold text-[var(--ink)]">Advance Renewal Notices</TableCell>
                  <TableCell className="p-4">7 days &amp; 2 days prior</TableCell>
                  <TableCell className="p-4">7 days &amp; 2 days prior</TableCell>
                  <TableCell className="p-4 font-mono text-[var(--text-muted)]">Not applicable (Perpetual)</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Pricing FAQ Section */}
        <div className="space-y-8 max-w-4xl mx-auto pt-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-medium text-[var(--ink)]">
              Frequently Asked Pricing Questions
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Clear answers regarding renewals, 3-day grace period, upgrades, and refunds.
            </p>
          </div>

          <div className="bg-[var(--toggle-active)] rounded-3xl border border-[var(--track-beige)] p-6 sm:p-8 shadow-xs">
            <Accordion className="space-y-4">
              {FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-2xl border border-[var(--track-beige)] p-2 sm:p-3 overflow-hidden"
                >
                  <AccordionTrigger className="font-bold text-sm sm:text-base text-[var(--ink)] px-3 hover:no-underline cursor-pointer">
                    <span className="flex items-center gap-3 text-left">
                      <HelpCircle className="w-5 h-5 text-[var(--accent-green)] shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pt-2 text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed space-y-2 pl-11">
                    <p>{faq.answer}</p>
                    {faq.linkHref && faq.linkText && (
                      <p className="pt-1">
                        <Link
                          href={faq.linkHref}
                          className="text-[var(--accent-green)] hover:text-[var(--ink)] font-semibold underline underline-offset-2 transition-colors"
                        >
                          {faq.linkText} &rarr;
                        </Link>
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Policy Links & Refund Note Banner */}
        <div className="text-center space-y-2 pt-4">
          <RefundNote className="text-center" />
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--text-muted)] pt-2">
            <Link href="/subscription-terms" className="hover:underline">
              Subscription and Renewal Terms
            </Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:underline">
              Cancellation &amp; Refund Policy
            </Link>
            <span>•</span>
            <Link href="/lifetime-terms" className="hover:underline">
              Lifetime Licence Terms
            </Link>
            <span>•</span>
            <Link href="/support-sla" className="hover:underline">
              Support SLA
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-sm font-mono text-[var(--text-muted)]">
          Loading WebRajya Pricing...
        </div>
      }
    >
      <PricingContent />
    </Suspense>
  );
}
