"use client";

import React, { useState } from "react";
import { TrendingUp, Download, Share2, Printer, Clock, FileText, CheckCircle2, PieChart, BarChart3, SlidersHorizontal } from "lucide-react";

export function ReceivablesAndReportsSection() {
  const [period, setPeriod] = useState<"This Month" | "Quarter" | "Year">("This Month");

  return (
    <section className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Receivables & Reports Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Receivables &amp; Business Intelligence
          </h2>
          <p className="text-[var(--ink)]/80 text-base sm:text-lg">
            Monitor aging receivables, total revenue, invoice counts, and collection performance in one unified executive dashboard.
          </p>
        </div>

        {/* Dashboard Visualizer */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 space-y-6 shadow-xl text-[var(--ink)]">
          
          <div className="flex items-center justify-between pb-4 border-b border-[var(--ink)]/10 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold shadow-sm">
                <PieChart className="w-4 h-4" />
              </div>
              <span className="font-bold text-[var(--ink)] text-base">Executive Financial Summary</span>
            </div>

            <div className="flex items-center gap-1 font-mono text-xs">
              {(["This Month", "Quarter", "Year"] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                    period === p
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--accent-green)] font-bold shadow-sm"
                      : "bg-[var(--toggle-active)] text-[var(--ink)] border-[var(--ink)]/10 hover:bg-[var(--accent-green)]/5"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block">Total Billed Revenue</span>
              <span className="text-2xl font-bold text-[var(--accent-green)] block">₹8,45,000</span>
              <span className="text-[10px] text-[var(--text-muted)]">GST Tax Compliant</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block">Invoices Generated</span>
              <span className="text-2xl font-bold text-[var(--ink)] block">44 Invoices</span>
              <span className="text-[10px] text-[var(--text-muted)]">Avg ₹19,200/bill</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block">Collections Received</span>
              <span className="text-2xl font-bold text-[var(--ink)] block">₹8,10,000</span>
              <span className="text-[10px] text-[var(--accent-green)] font-semibold">95.8% Collection Rate</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block">Total Receivables</span>
              <span className="text-2xl font-bold text-[var(--accent-green)] block">₹35,000</span>
              <span className="text-[10px] text-[var(--text-muted)]">1 Client Pending</span>
            </div>
          </div>

          {/* Aging Receivables Breakdown */}
          <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-3 font-mono text-xs shadow-xs">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5 text-[var(--ink)] font-semibold font-sans">
                <Clock className="w-4 h-4 text-[var(--accent-green)]" /> Aging Receivables Breakdown
              </span>
              <span>1 Overdue Invoice</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
              <div className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10">
                <span className="text-[10px] text-[var(--text-muted)] block">Current (0-15 Days)</span>
                <span className="font-bold text-[var(--ink)] text-sm">₹0.00</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10">
                <span className="text-[10px] text-[var(--text-muted)] block">16-30 Days</span>
                <span className="font-bold text-[var(--accent-green)] text-sm">₹35,000</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10">
                <span className="text-[10px] text-[var(--text-muted)] block">31-60 Days</span>
                <span className="font-bold text-[var(--ink)] text-sm">₹0.00</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10">
                <span className="text-[10px] text-[var(--text-muted)] block">60+ Days Overdue</span>
                <span className="font-bold text-[var(--accent-green)] text-sm">₹0.00</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
