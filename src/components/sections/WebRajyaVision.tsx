"use client";

import React from "react";
import { Layers, ShieldCheck, Cpu } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { FadeIn, BentoCard, StaggerContainer, StaggerItem } from "@/components/ui/motion";

export function WebRajyaVision() {
  return (
    <section className="py-24 bg-[var(--bg-cream)] text-[var(--ink)] border-t border-b border-[var(--ink)]/10 relative font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <FadeIn direction="right" distance={24}>
              <h2 className="text-3xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight leading-tight">
                {COMPANY_INFO.visionTitle}
              </h2>

              <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed font-normal mt-3">
                {COMPANY_INFO.visionDescription}
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-green)]/15 border border-[var(--accent-green)]/30 text-[var(--accent-green)] flex items-center justify-center shrink-0 mt-1">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--ink)] text-sm">Shared Technology Platform</h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Common authentication, consistent design principles, and reliable cloud sync across all WebRajya products.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-green)]/15 border border-[var(--accent-green)]/30 text-[var(--accent-green)] flex items-center justify-center shrink-0 mt-1">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--ink)] text-sm">Pragmatic Product Development</h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      We focus on solving real operational friction for active venue owners and finance managers without unnecessary feature bloat.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Visual Architecture Box */}
          <div className="lg:col-span-6">
            <FadeIn direction="left" distance={24} delay={0.15}>
              <BentoCard glow className="p-6 sm:p-8 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xl space-y-6 relative overflow-hidden">

                <div className="flex items-center justify-between pb-4 border-b border-[var(--ink)]/10">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[var(--toggle-active)] border border-[var(--ink)]/10 p-1 flex items-center justify-center shadow-xs">
                      <img src="/webrajya-logo.svg" alt="WebRajya Logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-bold text-[var(--ink)] font-mono text-sm">WEBRAJYA PLATFORM</span>
                  </div>
                  <span className="text-[10px] text-[var(--accent-green)] font-mono bg-[var(--accent-green)]/15 px-2 py-0.5 rounded border border-[var(--accent-green)]/30 font-semibold">Core System</span>
                </div>

                <StaggerContainer className="space-y-3">
                  <StaggerItem>
                    <div className="p-4 rounded-xl bg-[var(--bg-cream)] border border-[var(--accent-green)]/40 flex items-center justify-between hover:border-[var(--accent-green)] transition-colors shadow-xs">
                      <div>
                        <span className="font-bold text-[var(--ink)] text-sm block">WEBRAJYA POS</span>
                        <span className="text-xs text-[var(--text-muted)]">Restaurant &amp; Food Business POS Operating System</span>
                      </div>
                      <span className="text-xs font-mono text-[var(--toggle-active)] font-semibold px-2.5 py-1 rounded bg-[var(--accent-green)] shadow-xs">Active</span>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="p-4 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/15 flex items-center justify-between hover:border-[var(--ink)]/40 transition-colors shadow-xs">
                      <div>
                        <span className="font-bold text-[var(--ink)] text-sm block">WEBRAJYA INVOICE</span>
                        <span className="text-xs text-[var(--text-muted)]">Financial Billing &amp; Payment Tracking System</span>
                      </div>
                      <span className="text-xs font-mono text-[var(--toggle-active)] font-semibold px-2.5 py-1 rounded bg-[var(--accent-green)] shadow-xs">Active</span>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="p-4 rounded-xl bg-[var(--bg-cream)] border border-[var(--accent-green)]/30 flex items-center justify-between hover:border-[var(--accent-green)] transition-colors shadow-xs">
                      <div>
                        <span className="font-bold text-[var(--ink)] text-sm block">MYGARAGE SAAS</span>
                        <span className="text-xs text-[var(--text-muted)]">Vehicle Locker &amp; Expense Tracking Platform</span>
                      </div>
                      <span className="text-xs font-mono text-[var(--toggle-active)] font-semibold px-2.5 py-1 rounded bg-[var(--accent-green)] shadow-xs">Active</span>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="p-4 rounded-xl bg-[var(--bg-cream)]/60 border border-dashed border-[var(--ink)]/20 hidden md:flex items-center justify-between opacity-75">
                      <div>
                        <span className="font-bold text-[var(--ink)] text-sm block">+ UPCOMING PROJECT MODULE</span>
                        <span className="text-xs text-[var(--text-muted)]">Planned WebRajya business software extension</span>
                      </div>
                      <span className="text-xs font-mono text-[var(--text-muted)] font-semibold px-2.5 py-1 rounded bg-[var(--accent-green)]/10 border border-[var(--ink)]/15">Upcoming Project</span>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="p-4 rounded-xl bg-[var(--bg-cream)]/60 border border-dashed border-[var(--ink)]/20 hidden md:flex items-center justify-between opacity-75">
                      <div>
                        <span className="font-bold text-[var(--ink)] text-sm block">+ UPCOMING PROJECT MODULE</span>
                        <span className="text-xs text-[var(--text-muted)]">Planned WebRajya connected solution</span>
                      </div>
                      <span className="text-xs font-mono text-[var(--text-muted)] font-semibold px-2.5 py-1 rounded bg-[var(--accent-green)]/10 border border-[var(--ink)]/15">Upcoming Project</span>
                    </div>
                  </StaggerItem>
                </StaggerContainer>

                <p className="text-xs text-[var(--text-muted)] font-mono text-center pt-2">
                  Designed to run independently or synchronized together.
                </p>
              </BentoCard>
            </FadeIn>
          </div>

        </div>

      </div>
    </section>
  );
}
