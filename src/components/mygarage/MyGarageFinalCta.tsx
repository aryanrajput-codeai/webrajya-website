"use client";

import React from "react";
import { Car, ShieldCheck } from "lucide-react";

export function MyGarageFinalCta() {
  return (
    <section className="py-20 bg-[var(--accent-green)] text-[var(--toggle-active)] relative overflow-hidden">
      {/* Background Cyan Glow */}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="w-16 h-16 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center mx-auto shadow-lg">
          <Car className="w-8 h-8" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-medium tracking-tight max-w-3xl mx-auto leading-tight">
          Take Full Control of Your Vehicles Today with MyGarage SaaS.
        </h2>

        <p className="text-[var(--toggle-active)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Start tracking RC, Insurance, PUC expiries, service ledgers, and maintenance expenses in one sleek digital dashboard.
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--text-label)] font-mono">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-green)]" /> Production Ready v1.0.0
          </span>
          <span>•</span>
          <span>Developed by WebRajya Technologies</span>
        </div>
      </div>
    </section>
  );
}
