"use client";

import React from "react";
import { Bell, AlertCircle, Clock, CheckCircle2, ShieldAlert } from "lucide-react";

export function ExpiryAlertsSection() {
  return (
    <section className="py-20 bg-[var(--toggle-active)] border-t border-[var(--ink)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Prioritized Alert Levels with Instant Persistence.
          </h2>
          <p className="text-[var(--text-muted)] text-base leading-relaxed">
            Stay ahead of traffic penalties and lapsed insurance coverage. Smart alert prioritization ranks document urgencies automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[var(--accent-lavender)]/60 p-6 rounded-2xl border border-[var(--track-beige)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-[var(--accent-green)] bg-[var(--accent-lavender)]/80 px-2.5 py-1 rounded">
                High Priority (&lt; 7 Days)
              </span>
              <AlertCircle className="w-5 h-5 text-[var(--accent-green)]" />
            </div>
            <h3 className="text-lg font-bold text-[var(--accent-green)]">Critical Expiry Warning</h3>
            <p className="text-xs text-[var(--accent-green)]/80 leading-relaxed font-normal">
              PUC or Insurance expiring within 7 days. Highlighted red on dashboard to prevent heavy traffic fine penalties.
            </p>
          </div>

          <div className="bg-[var(--accent-lavender)]/60 p-6 rounded-2xl border border-[var(--track-beige)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-[var(--accent-green)] bg-[var(--accent-lavender)]/80 px-2.5 py-1 rounded">
                Medium Priority (&lt; 30 Days)
              </span>
              <Clock className="w-5 h-5 text-[var(--accent-green)]" />
            </div>
            <h3 className="text-lg font-bold text-[var(--accent-green)]">Upcoming Renewal</h3>
            <p className="text-xs text-[var(--accent-green)]/80 leading-relaxed font-normal">
              Document expiring within 30 days. Gives ample time to book insurance policy renewals or schedule PUC test center visits.
            </p>
          </div>

          <div className="bg-[var(--accent-lavender)]/60 p-6 rounded-2xl border border-[var(--track-beige)] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-[var(--accent-green)] bg-[var(--accent-lavender)]/80 px-2.5 py-1 rounded">
                Low Priority (&gt; 30 Days)
              </span>
              <CheckCircle2 className="w-5 h-5 text-[var(--accent-green)]" />
            </div>
            <h3 className="text-lg font-bold text-[var(--accent-green)]">Active &amp; Compliant</h3>
            <p className="text-xs text-[var(--accent-green)]/80 leading-relaxed font-normal">
              All vehicle papers in full compliance. Instant state persistence saves completion status across sessions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
