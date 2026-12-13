"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Banknote, Calculator, ReceiptText, CheckCircle2, ArrowRight } from "lucide-react";

export function DailyCashManagementSection() {
  const [denominations, setDenominations] = useState<{ [key: number]: number }>({
    500: 14,
    200: 25,
    100: 42,
    50: 16
  });

  const [shopExpense, setShopExpense] = useState(250);

  const countedTotal = Object.entries(denominations).reduce(
    (acc, [val, count]) => acc + (Number(val) * count),
    0
  );

  const grossCashSales = 17250;
  const expectedCash = grossCashSales - shopExpense;
  const difference = countedTotal - expectedCash;

  const PILLARS = [
    {
      title: "Shop Expenses & Petty Cash Ledger",
      desc: "Log daily store outflows (Tea, Transport, Packing, Utilities, Staff Welfare) in Cash Register or Logout—auto-deducted from expected cash and exported to CA Excel.",
      icon: <ReceiptText className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Count Cash by Denomination",
      desc: "Enter note quantities at shift open and close with real-time payment distribution across Cash, UPI, and Credit.",
      icon: <Banknote className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Partial-Credit & Split-Tender Reconciliation",
      desc: "Cleanly splits partial-credit bills—counting the paid portion under Cash/UPI and only the unpaid balance under Credit Sales (Khata).",
      icon: <Calculator className="w-5 h-5 text-[var(--accent-green)]" />
    },
    {
      title: "Atomic Shift Close & CA Exports",
      desc: "Immutable server-side shift close with automatic JSON backup and 1-click CA Excel/PDF exports (GSTR-1 Table 13, Tax Matrix & Shop Expenses).",
      icon: <CheckCircle2 className="w-5 h-5 text-[var(--accent-green)]" />
    }
  ];

  return (
    <section id="daily-cash" className="py-12 sm:py-20 bg-[var(--toggle-active)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            End the Day Knowing Where Your Money Went.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            Daily closing shouldn&apos;t require manually matching every bill against a pile of cash. WebRajya Invoice&apos;s cash-management workflow brings sales, payment records and cash counting together.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {PILLARS.map(p => (
            <div
              key={p.title}
              className="p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[var(--bg-cream)] border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors space-y-2 sm:space-y-3"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] flex items-center justify-center">
                {p.icon}
              </div>
              <h3 className="text-sm sm:text-base font-medium text-[var(--ink)] leading-snug">{p.title}</h3>
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Denomination Counter Preview */}
        <div className="p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-cream)] border border-[var(--track-beige)] max-w-3xl mx-auto space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--track-beige)] flex-wrap gap-2">
            <div>
              <h3 className="text-lg font-bold text-[var(--ink)]">Denomination Cash Counter Tool</h3>
              <p className="text-xs text-[var(--text-muted)]">Simulate end-of-day cash drawer reconciliation</p>
            </div>
            <span className="text-xs font-mono font-bold text-[var(--accent-green)] bg-[var(--accent-green)]/10 px-3 py-1 rounded-full">
              Cash Drawer Mode
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            {([500, 200, 100, 50] as const).map(denom => (
              <div key={denom} className="p-3.5 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] space-y-1">
                <span className="text-[var(--text-muted)] text-[10px] block">₹{denom} Notes</span>
                <input
                  type="number"
                  min="0"
                  value={denominations[denom]}
                  onChange={(e) => {
                    const val = Math.max(0, parseInt(e.target.value) || 0);
                    setDenominations({ ...denominations, [denom]: val });
                  }}
                  className="w-full text-base font-bold text-[var(--ink)] bg-transparent border-b border-[var(--track-beige)] focus:outline-none focus:border-[var(--accent-green)]"
                />
                <span className="text-[10px] text-[var(--text-muted)] block pt-1">
                  = ₹{(denom * (denominations[denom] || 0)).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          {/* Shop Expenses Petty Cash Strip */}
          <div className="p-3.5 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="font-semibold text-[var(--ink)] block">Shop Expenses (Petty Cash Outflow)</span>
              <span className="text-[11px] text-[var(--text-muted)]">Auto-deducted from expected drawer cash</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {[0, 150, 250, 500].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setShopExpense(amt)}
                  className={`px-2.5 py-1 rounded-lg border text-xs tabular-nums transition-colors cursor-pointer ${
                    shopExpense === amt
                      ? "bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-[var(--ink)] font-semibold"
                      : "bg-[var(--bg-cream)] text-[var(--text-muted)] border-[var(--track-beige)] hover:border-[var(--ink)]"
                  }`}
                >
                  {amt === 0 ? "₹0" : `-₹${amt}`}
                </button>
              ))}
            </div>
          </div>

          {/* Reconciliation Box */}
          <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] font-mono text-xs flex flex-col sm:flex-row items-center justify-between gap-4 tabular-nums">
            <div>
              <span className="text-[var(--text-muted)] text-[11px] block">Calculated Counter Cash:</span>
              <span className="text-xl font-medium text-[var(--ink)]">
                ₹{countedTotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div>
              <span className="text-[var(--text-muted)] text-[11px] block">Expected (Sales − Expenses):</span>
              <span className="text-base font-bold text-[var(--text-muted)]">
                ₹{expectedCash.toLocaleString("en-IN")}
              </span>
            </div>

            <div>
              <span className="text-[var(--text-muted)] text-[11px] block">Reconciliation Diff:</span>
              <span className={`text-base font-bold ${difference >= 0 ? "text-[var(--accent-green)]" : "text-[var(--ink)]"}`}>
                {difference >= 0 ? `+₹${difference}` : `-₹${Math.abs(difference)}`} {difference === 0 ? "(Exact Match)" : ""}
              </span>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/demo?product=invoice&feature=cash-management"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-green)] hover:text-[var(--accent-green)]"
            >
              <span>Explore Cash Management</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="text-[11px] font-mono text-center text-[var(--text-label)] italic">
            *Cash management workflows integrate directly with daily sales closing records.
          </p>
        </div>

      </div>
    </section>
  );
}
