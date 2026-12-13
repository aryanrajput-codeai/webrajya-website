"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Sliders,
  Network,
  BarChart3,
  ArrowRight,
  ArrowDown,
  Utensils,
  FileText,
  Car,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  Cpu
} from "lucide-react";
import {
  HOW_WEBRJYA_WORKS_HEADER,
  PRODUCT_WORKFLOWS,
  FOUR_STEP_STORY,
  ProductWorkflow,
  FourStepStory
} from "@/data/howWebRajyaWorksData";

export function HowWebRajyaWorks() {
  const [activeProduct, setActiveProduct] = useState<"pos" | "invoice" | "mygarage" | null>(null);
  const [mobileTab, setMobileTab] = useState<"pos" | "invoice" | "mygarage">("pos");

  const iconMap: Record<FourStepStory["iconName"], React.ReactNode> = {
    Layers: <Layers className="w-5 h-5 text-[var(--accent-green)]" />,
    Sliders: <Sliders className="w-5 h-5 text-[var(--accent-green)]" />,
    Network: <Network className="w-5 h-5 text-[var(--ink)]" />,
    BarChart3: <BarChart3 className="w-5 h-5 text-[var(--accent-green)]" />
  };

  const posData = PRODUCT_WORKFLOWS.find(p => p.id === "pos")!;
  const invoiceData = PRODUCT_WORKFLOWS.find(p => p.id === "invoice")!;
  const mygarageData = PRODUCT_WORKFLOWS.find(p => p.id === "mygarage")!;

  return (
    <section
      id="how-webrajya-works"
      className="py-24 bg-[var(--bg-cream)] border-t border-b border-[var(--ink)]/10 relative overflow-hidden font-sans"
      aria-labelledby="how-webrajya-works-title"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">

          <h2
            id="how-webrajya-works-title"
            className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight leading-tight"
          >
            {HOW_WEBRJYA_WORKS_HEADER.headline}
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
            {HOW_WEBRJYA_WORKS_HEADER.supportingCopy}
          </p>
        </div>

        {/* ECOSYSTEM ARCHITECTURE DIAGRAM */}
        <div className="space-y-10">
          
          {/* CENTRAL WEBRAJYA NODE */}
          <div className="flex flex-col items-center justify-center">
            <div
              tabIndex={0}
              role="button"
              aria-label="WebRajya Central Business Software Platform"
              onMouseEnter={() => setActiveProduct(null)}
              onClick={() => setActiveProduct(null)}
              className="group p-5 sm:p-6 rounded-3xl bg-[var(--toggle-active)] text-[var(--ink)] border-2 border-[var(--accent-green)]/40 shadow-xl max-w-md w-full text-center space-y-2 cursor-pointer transition-colors duration-300 hover:border-[var(--accent-green)] hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
            >
              <div className="flex items-center justify-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 p-1 flex items-center justify-center shadow-sm shrink-0">
                  <img
                    src="/webrajya-logo.svg"
                    alt="WebRajya Official Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-xl font-medium tracking-tight text-[var(--ink)] font-sans">
                  {HOW_WEBRJYA_WORKS_HEADER.centralNode.title}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] font-mono tracking-wide">
                {HOW_WEBRJYA_WORKS_HEADER.centralNode.subtitle}
              </p>
              <div className="pt-1 flex justify-center items-center gap-2 text-[10px] font-mono text-[var(--accent-green)] opacity-90">
                <Cpu className="w-3 h-3" /> Unified Authentication &amp; Core Engine
              </div>
            </div>

            {/* Connecting Stem Line for Desktop & Tablet */}
            <div className="hidden lg:flex flex-col items-center my-2">
              <div className="w-0.5 h-6 bg-gradient-to-b from-[var(--accent-green)] to-[var(--accent-green)]/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-green)] shadow-sm" />
            </div>
          </div>

          {/* THREE PRIMARY BRANCHES - DESKTOP LAYOUT */}
          <div className="hidden lg:block relative">
            
            {/* Top Branch Connecting Line */}
            <div className="relative max-w-6xl mx-auto h-8 pointer-events-none mb-6">
              <svg className="w-full h-full" viewBox="0 0 1000 30" preserveAspectRatio="none" overflow="visible">
                <path
                  d="M 500,0 L 500,12 M 166.6,12 L 833.3,12 M 166.6,12 L 166.6,30 M 500,12 L 500,30 M 833.3,12 L 833.3,30"
                  fill="none"
                  stroke={activeProduct ? "var(--accent-green)" : "var(--ink)"}
                  strokeWidth="2"
                  strokeDasharray={activeProduct ? "none" : "4 4"}
                  className="transition-colors duration-300"
                />
              </svg>
            </div>

            {/* Split Grid for 3 Products */}
            <div className="grid grid-cols-3 gap-6 items-stretch">
              
              {/* POS BRANCH CONTAINER */}
              <div
                tabIndex={0}
                role="region"
                aria-label="WebRajya POS Connected Workflow"
                onMouseEnter={() => setActiveProduct("pos")}
                onFocus={() => setActiveProduct("pos")}
                className={`rounded-3xl p-6 bg-[var(--toggle-active)] border-2 transition-colors duration-300 flex flex-col justify-between space-y-6 shadow-sm ${
                  activeProduct === "pos"
                    ? "border-[var(--accent-green)] shadow-xl ring-2 ring-[var(--accent-green)]/20 scale-[1.01]"
                    : "border-[var(--ink)]/10 hover:border-[var(--accent-green)]/60"
                }`}
              >
                <div className="space-y-6">
                  {/* Branch Header Node */}
                  <div className="flex items-start justify-between min-h-[72px]">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 text-[var(--ink)] border border-[var(--accent-green)]/30 text-xs font-mono font-bold">
                        <Utensils className="w-3.5 h-3.5 text-[var(--accent-green)]" /> {posData.title}
                      </span>
                      <h3 className="text-lg font-medium text-[var(--ink)] mt-2">
                        Restaurant Operating System
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">{posData.tagline}</p>
                    </div>

                    <span className="px-2.5 py-1 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px] font-mono font-bold shadow-sm shrink-0">
                      {posData.actionLabel}
                    </span>
                  </div>

                  {/* Capabilities Tags */}
                  <div className="space-y-2 min-h-[90px]">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block font-semibold">
                      Connected POS Modules
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {posData.capabilities.map(cap => (
                        <span
                          key={cap}
                          className={`text-xs px-2 py-1 rounded-lg border font-medium transition-colors ${
                            activeProduct === "pos"
                              ? "bg-[var(--bg-cream)] border-[var(--accent-green)]/40 text-[var(--ink)] font-semibold"
                              : "bg-[var(--bg-cream)]/60 border-[var(--ink)]/10 text-[var(--text-muted)]"
                          }`}
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Operational Flow Pipeline */}
                  <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] space-y-3 shadow-inner overflow-hidden">
                    <span className="text-[10px] font-mono text-[var(--accent-green)] block font-bold flex items-center gap-1.5">
                      <Zap className="w-3 h-3" /> Continuous Floor-to-Kitchen Flow
                    </span>

                    <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                      {posData.sequentialFlow.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span
                            className={`px-2 py-0.5 rounded font-bold shrink-0 transition-colors ${
                              step === "INSIGHTS"
                                ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm"
                                : activeProduct === "pos"
                                ? "bg-[var(--toggle-active)]/15 text-[var(--toggle-active)]"
                                : "bg-[var(--toggle-active)]/10 text-[var(--toggle-active)]"
                            }`}
                          >
                            {step}
                          </span>
                          {idx < posData.sequentialFlow.length - 1 && (
                            <ChevronRight className="w-3 h-3 text-[var(--accent-green)] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--text-muted)]">For food &amp; hospitality</span>
                  <Link
                    href={posData.route}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-green)] hover:text-[var(--ink)] transition-colors focus:outline-none focus:underline"
                  >
                    {posData.ctaText}
                  </Link>
                </div>
              </div>

              {/* INVOICE BRANCH CONTAINER */}
              <div
                tabIndex={0}
                role="region"
                aria-label="WebRajya Invoice Connected Workflow"
                onMouseEnter={() => setActiveProduct("invoice")}
                onFocus={() => setActiveProduct("invoice")}
                className={`rounded-3xl p-6 bg-[var(--toggle-active)] border-2 transition-colors duration-300 flex flex-col justify-between space-y-6 shadow-sm ${
                  activeProduct === "invoice"
                    ? "border-[var(--accent-green)] shadow-xl ring-2 ring-[var(--accent-green)]/20 scale-[1.01]"
                    : "border-[var(--ink)]/10 hover:border-[var(--accent-green)]/60"
                }`}
              >
                <div className="space-y-6">
                  {/* Branch Header Node */}
                  <div className="flex items-start justify-between min-h-[72px]">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 text-[var(--ink)] border border-[var(--accent-green)]/30 text-xs font-mono font-bold">
                        <FileText className="w-3.5 h-3.5 text-[var(--accent-green)]" /> {invoiceData.title}
                      </span>
                      <h3 className="text-lg font-medium text-[var(--ink)] mt-2">
                        Financial Billing Platform
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">{invoiceData.tagline}</p>
                    </div>

                    <span className="px-2.5 py-1 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px] font-mono font-bold shadow-sm shrink-0">
                      {invoiceData.actionLabel}
                    </span>
                  </div>

                  {/* Capabilities Tags */}
                  <div className="space-y-2 min-h-[90px]">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block font-semibold">
                      Connected Billing Modules
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {invoiceData.capabilities.map(cap => (
                        <span
                          key={cap}
                          className={`text-xs px-2 py-1 rounded-lg border font-medium transition-colors ${
                            activeProduct === "invoice"
                              ? "bg-[var(--bg-cream)] border-[var(--accent-green)]/40 text-[var(--ink)] font-semibold"
                              : "bg-[var(--bg-cream)]/60 border-[var(--ink)]/10 text-[var(--text-muted)]"
                          }`}
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Operational Flow Pipeline */}
                  <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] space-y-3 shadow-inner overflow-hidden">
                    <span className="text-[10px] font-mono text-[var(--accent-green)] block font-bold flex items-center gap-1.5">
                      <TrendingUp className="w-3 h-3" /> Continuous Invoice-to-Cash Flow
                    </span>

                    <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                      {invoiceData.sequentialFlow.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span
                            className={`px-2 py-0.5 rounded font-bold shrink-0 transition-colors ${
                              step === "UNDERSTAND"
                                ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm"
                                : activeProduct === "invoice"
                                ? "bg-[var(--toggle-active)]/15 text-[var(--toggle-active)]"
                                : "bg-[var(--toggle-active)]/10 text-[var(--toggle-active)]"
                            }`}
                          >
                            {step}
                          </span>
                          {idx < invoiceData.sequentialFlow.length - 1 && (
                            <ChevronRight className="w-3 h-3 text-[var(--accent-green)] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--text-muted)]">For client invoicing</span>
                  <Link
                    href={invoiceData.route}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-green)] hover:text-[var(--ink)] transition-colors focus:outline-none focus:underline"
                  >
                    {invoiceData.ctaText}
                  </Link>
                </div>
              </div>

              {/* MYGARAGE BRANCH CONTAINER */}
              <div
                tabIndex={0}
                role="region"
                aria-label="MyGarage SaaS Connected Workflow"
                onMouseEnter={() => setActiveProduct("mygarage")}
                onFocus={() => setActiveProduct("mygarage")}
                className={`rounded-3xl p-6 bg-[var(--toggle-active)] border-2 transition-colors duration-300 flex flex-col justify-between space-y-6 shadow-sm ${
                  activeProduct === "mygarage"
                    ? "border-[var(--accent-green)] shadow-xl ring-2 ring-[var(--accent-green)]/20 scale-[1.01]"
                    : "border-[var(--ink)]/10 hover:border-[var(--accent-green)]/60"
                }`}
              >
                <div className="space-y-6">
                  {/* Branch Header Node */}
                  <div className="flex items-start justify-between min-h-[72px]">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 text-[var(--ink)] border border-[var(--accent-green)]/30 text-xs font-mono font-bold">
                        <Car className="w-3.5 h-3.5 text-[var(--accent-green)]" /> {mygarageData.title}
                      </span>
                      <h3 className="text-lg font-medium text-[var(--ink)] mt-2">
                        Automotive SaaS Platform
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">{mygarageData.tagline}</p>
                    </div>

                    <span className="px-2.5 py-1 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px] font-mono font-bold shadow-sm shrink-0">
                      {mygarageData.actionLabel}
                    </span>
                  </div>

                  {/* Capabilities Tags */}
                  <div className="space-y-2 min-h-[90px]">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] block font-semibold">
                      Connected Vehicle Modules
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {mygarageData.capabilities.map(cap => (
                        <span
                          key={cap}
                          className={`text-xs px-2 py-1 rounded-lg border font-medium transition-colors ${
                            activeProduct === "mygarage"
                              ? "bg-[var(--bg-cream)] border-[var(--accent-green)]/40 text-[var(--ink)] font-semibold"
                              : "bg-[var(--bg-cream)]/60 border-[var(--ink)]/10 text-[var(--text-muted)]"
                          }`}
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Operational Flow Pipeline */}
                  <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] space-y-3 shadow-inner overflow-hidden">
                    <span className="text-[10px] font-mono text-[var(--accent-green)] block font-bold flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-[var(--accent-green)]" /> Continuous Vehicle-to-Locker Flow
                    </span>

                    <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                      {mygarageData.sequentialFlow.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span
                            className={`px-2 py-0.5 rounded font-bold shrink-0 transition-colors ${
                              step === "EXPORT"
                                ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm"
                                : activeProduct === "mygarage"
                                ? "bg-[var(--toggle-active)]/15 text-[var(--toggle-active)]"
                                : "bg-[var(--toggle-active)]/10 text-[var(--toggle-active)]"
                            }`}
                          >
                            {step}
                          </span>
                          {idx < mygarageData.sequentialFlow.length - 1 && (
                            <ChevronRight className="w-3 h-3 text-[var(--accent-green)] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--text-muted)]">For vehicle owners &amp; fleets</span>
                  <Link
                    href={mygarageData.route}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-green)] hover:text-[var(--ink)] transition-colors focus:outline-none focus:underline"
                  >
                    {mygarageData.ctaText}
                  </Link>
                </div>
              </div>

            </div>

          </div>

          {/* TAB SWITCHER & CONCISE CARD FOR MOBILE & TABLET (< lg) */}
          <div className="lg:hidden space-y-4">
            
            {/* 1-Touch Segmented Tab Control */}
            <div className="flex rounded-2xl bg-[var(--accent-green)]/5 p-1 border border-[var(--ink)]/10">
              <button
                onClick={() => setMobileTab("pos")}
                className={`flex-1 py-2.5 px-2 rounded-xl text-xs font-mono font-bold transition-colors flex items-center justify-center gap-1.5 ${
                  mobileTab === "pos"
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-md"
                    : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <Utensils className={`w-3.5 h-3.5 ${mobileTab === "pos" ? "text-[var(--accent-green)]" : ""}`} />
                POS
              </button>

              <button
                onClick={() => setMobileTab("invoice")}
                className={`flex-1 py-2.5 px-2 rounded-xl text-xs font-mono font-bold transition-colors flex items-center justify-center gap-1.5 ${
                  mobileTab === "invoice"
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-md"
                    : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <FileText className={`w-3.5 h-3.5 ${mobileTab === "invoice" ? "text-[var(--accent-green)]" : ""}`} />
                Invoice
              </button>

              <button
                onClick={() => setMobileTab("mygarage")}
                className={`flex-1 py-2.5 px-2 rounded-xl text-xs font-mono font-bold transition-colors flex items-center justify-center gap-1.5 ${
                  mobileTab === "mygarage"
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-md"
                    : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <Car className={`w-3.5 h-3.5 ${mobileTab === "mygarage" ? "text-[var(--accent-green)]" : ""}`} />
                MyGarage
              </button>
            </div>

            {/* Active Mobile Product Workflow Card */}
            {mobileTab === "pos" && (
              <div className="rounded-3xl p-5 sm:p-6 bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 text-[var(--ink)] border border-[var(--accent-green)]/30 text-xs font-mono font-bold">
                    <Utensils className="w-3.5 h-3.5 text-[var(--accent-green)]" /> {posData.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px] font-mono font-bold">
                    {posData.actionLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-[var(--ink)]">Restaurant Operating System</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">{posData.tagline}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {posData.capabilities.slice(0, 4).map(cap => (
                    <span key={cap} className="text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--ink)]/10 text-[var(--ink)] font-medium">
                      {cap}
                    </span>
                  ))}
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] space-y-2">
                  <span className="text-[10px] font-mono text-[var(--accent-green)] block font-bold">
                    Workflow Sequence:
                  </span>
                  <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                    {posData.sequentialFlow.map((step, idx) => (
                      <React.Fragment key={step}>
                        <span className={`px-2 py-0.5 rounded font-bold ${step === "INSIGHTS" ? "bg-[var(--accent-green)] text-[var(--toggle-active)]" : "bg-[var(--toggle-active)]/10 text-[var(--toggle-active)]"}`}>
                          {step}
                        </span>
                        {idx < posData.sequentialFlow.length - 1 && <span className="text-[var(--accent-green)]">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--text-muted)]">For food outlets</span>
                  <Link href={posData.route} className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-green)] hover:underline">
                    {posData.ctaText} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {mobileTab === "invoice" && (
              <div className="rounded-3xl p-5 sm:p-6 bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 text-[var(--ink)] border border-[var(--accent-green)]/30 text-xs font-mono font-bold">
                    <FileText className="w-3.5 h-3.5 text-[var(--accent-green)]" /> {invoiceData.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px] font-mono font-bold">
                    {invoiceData.actionLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-[var(--ink)]">Financial Billing Platform</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">{invoiceData.tagline}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {invoiceData.capabilities.slice(0, 4).map(cap => (
                    <span key={cap} className="text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--ink)]/10 text-[var(--ink)] font-medium">
                      {cap}
                    </span>
                  ))}
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] space-y-2">
                  <span className="text-[10px] font-mono text-[var(--accent-green)] block font-bold">
                    Workflow Sequence:
                  </span>
                  <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                    {invoiceData.sequentialFlow.map((step, idx) => (
                      <React.Fragment key={step}>
                        <span className={`px-2 py-0.5 rounded font-bold ${step === "UNDERSTAND" ? "bg-[var(--accent-green)] text-[var(--toggle-active)]" : "bg-[var(--toggle-active)]/10 text-[var(--toggle-active)]"}`}>
                          {step}
                        </span>
                        {idx < invoiceData.sequentialFlow.length - 1 && <span className="text-[var(--accent-green)]">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--text-muted)]">For client invoicing</span>
                  <Link href={invoiceData.route} className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-green)] hover:underline">
                    {invoiceData.ctaText} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {mobileTab === "mygarage" && (
              <div className="rounded-3xl p-5 sm:p-6 bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 text-[var(--ink)] border border-[var(--accent-green)]/30 text-xs font-mono font-bold">
                    <Car className="w-3.5 h-3.5 text-[var(--accent-green)]" /> {mygarageData.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[var(--accent-green)] text-[var(--toggle-active)] text-[10px] font-mono font-bold">
                    {mygarageData.actionLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-[var(--ink)]">Automotive SaaS Platform</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">{mygarageData.tagline}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {mygarageData.capabilities.slice(0, 4).map(cap => (
                    <span key={cap} className="text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--ink)]/10 text-[var(--ink)] font-medium">
                      {cap}
                    </span>
                  ))}
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] space-y-2">
                  <span className="text-[10px] font-mono text-[var(--accent-green)] block font-bold">
                    Workflow Sequence:
                  </span>
                  <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                    {mygarageData.sequentialFlow.map((step, idx) => (
                      <React.Fragment key={step}>
                        <span className={`px-2 py-0.5 rounded font-bold ${step === "EXPORT" ? "bg-[var(--accent-green)] text-[var(--toggle-active)]" : "bg-[var(--toggle-active)]/10 text-[var(--toggle-active)]"}`}>
                          {step}
                        </span>
                        {idx < mygarageData.sequentialFlow.length - 1 && <span className="text-[var(--accent-green)]">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--text-muted)]">For vehicle fleets</span>
                  <Link href={mygarageData.route} className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-green)] hover:underline">
                    {mygarageData.ctaText} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* VISUAL THREE-STAGE WORKFLOW STRIP (FRIENDLY UNDRAW ILLUSTRATIONS) */}
        <div className="pt-6 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono text-[var(--accent-green)] font-bold">
              Simple 3-Stage Workflow
            </span>
            <h3 className="text-2xl sm:text-3xl font-medium text-[var(--ink)] tracking-tight">
              From Counter Setup to Daily Revenue Insights
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xs hover:border-[var(--accent-green)]/40 transition-colors text-center space-y-4">
              <div className="w-full h-44 rounded-2xl bg-[var(--bg-cream)] p-3 flex items-center justify-center">
                <img
                  src="/illustrations/quick-setup.svg"
                  alt="Plug and play hardware connection"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[var(--accent-green)] font-bold">Stage 01</span>
                <h4 className="text-base font-bold text-[var(--ink)]">1. Plug &amp; Play Setup</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Connect your barcode scanner and thermal receipt printer (58mm or 80mm). Ready in under 10 minutes.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xs hover:border-[var(--accent-green)]/40 transition-colors text-center space-y-4">
              <div className="w-full h-44 rounded-2xl bg-[var(--bg-cream)] p-3 flex items-center justify-center">
                <img
                  src="/illustrations/instant-billing.svg"
                  alt="Sub-3 second billing and thermal invoice dispatch"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[var(--accent-green)] font-bold">Stage 02</span>
                <h4 className="text-base font-bold text-[var(--ink)]">2. Sub-3s Zero-Lag Invoicing</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Fast keyboard shortcuts, instant barcode scanning, and split-second thermal receipt or KOT dispatch.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xs hover:border-[var(--accent-green)]/40 transition-colors text-center space-y-4">
              <div className="w-full h-44 rounded-2xl bg-[var(--bg-cream)] p-3 flex items-center justify-center">
                <img
                  src="/illustrations/business-growth.svg"
                  alt="Customer Khata and automated business reports"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[var(--accent-green)] font-bold">Stage 03</span>
                <h4 className="text-base font-bold text-[var(--ink)]">3. Khata &amp; Daily Growth Pulse</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Customer credit tracking, inventory balance updates, and automated daily sales summaries.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FOUR STEP STORY SECTION */}
        <div className="pt-10 space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-medium text-[var(--ink)] tracking-tight">
              Four Steps to Connected Operations
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_STEP_STORY.map(step => (
              <div
                key={step.number}
                className="group p-6 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm hover:border-[var(--accent-green)] hover:shadow-md transition-colors duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-medium font-mono text-[var(--ink)]/20 group-hover:text-[var(--accent-green)] transition-colors">
                      {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center justify-center transition-transform">
                      {iconMap[step.iconName]}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base font-medium text-[var(--ink)] group-hover:text-[var(--accent-green)] transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-2">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span>Step {step.number}</span>
                  <span className="text-[var(--ink)] font-semibold group-hover:text-[var(--accent-green)] transition-colors">
                    Retail Workflow
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
