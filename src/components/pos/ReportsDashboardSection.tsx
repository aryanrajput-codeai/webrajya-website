"use client";

import React, { useState } from "react";
import { TrendingUp, PieChart, BarChart3, Utensils, DollarSign, ArrowUpRight, Award, ShoppingBag } from "lucide-react";

export function ReportsDashboardSection() {
  const [timeframe, setTimeframe] = useState<"Today" | "Week" | "Month">("Today");

  const STATS = {
    Today: { revenue: "₹48,920", orders: 142, avgCheck: "₹344", foodCost: "26.4%", topItem: "Butter Chicken" },
    Week: { revenue: "₹3,42,150", orders: 980, avgCheck: "₹349", foodCost: "25.8%", topItem: "Woodfired Pizza" },
    Month: { revenue: "₹14,85,000", orders: 4210, avgCheck: "₹352", foodCost: "26.1%", topItem: "Butter Chicken" }
  };

  const activeStats = STATS[timeframe];

  return (
    <section className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Reports &amp; Live Financial Analytics
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg">
            100% local timezone revenue synchronization (`isDateToday()`) preventing midnight UTC date-dropping. Track hourly sales, dish popularity, and payment settlements with zero discrepancy.
          </p>
        </div>

        {/* Dashboard Mockup Component */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-cream)] text-[var(--ink)] border border-[var(--ink)]/10 shadow-xl space-y-6">
          
          {/* Header Timeframe Switcher */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-[var(--ink)]/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold shadow-sm">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="font-bold text-[var(--ink)] text-base">WebRajya Owner Pulse</span>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-xs">
              {(["Today", "Week", "Month"] as const).map(tf => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer font-bold ${
                    timeframe === tf
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--accent-green)] shadow-sm"
                      : "bg-[var(--toggle-active)] text-[var(--ink)] border-[var(--ink)]/10 hover:bg-[var(--accent-green)]/5"
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Stat Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 font-mono shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block font-semibold">Total Sales</span>
              <span className="text-xl sm:text-2xl font-bold text-[var(--accent-green)] block">{activeStats.revenue}</span>
              <span className="text-[10px] text-[var(--accent-green)] flex items-center gap-0.5 font-semibold">
                <ArrowUpRight className="w-3 h-3" /> +14.2% vs prev
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 font-mono shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block font-semibold">Total Orders</span>
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block">{activeStats.orders}</span>
              <span className="text-[10px] text-[var(--text-muted)]">Completed</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 font-mono shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block font-semibold">Average Ticket</span>
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block">{activeStats.avgCheck}</span>
              <span className="text-[10px] text-[var(--text-muted)]">Per Table</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 font-mono shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block font-semibold">Food Cost %</span>
              <span className="text-xl sm:text-2xl font-bold text-[var(--accent-green)] block">{activeStats.foodCost}</span>
              <span className="text-[10px] text-[var(--accent-green)] font-semibold">Optimal Target</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-1 font-mono col-span-2 lg:col-span-1 shadow-xs">
              <span className="text-[10px] text-[var(--text-muted)] block font-semibold">Top Grossing Item</span>
              <span className="text-sm font-bold text-[var(--accent-green)] block truncate">{activeStats.topItem}</span>
              <span className="text-[10px] text-[var(--text-muted)]">Highest Volume</span>
            </div>
          </div>

          {/* Payment & Category Breakdown Visualizer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-3 shadow-xs">
              <span className="text-xs font-mono text-[var(--ink)] flex items-center gap-1.5 font-semibold">
                <PieChart className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Payment Mode Breakdown
              </span>
              
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[var(--ink)] pb-1 font-semibold">
                    <span>UPI QR Payments</span>
                    <span>58% (₹28,370)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--accent-green)]/10 overflow-hidden">
                    <div className="h-full bg-[var(--accent-green)] rounded-full w-[58%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[var(--ink)] pb-1 font-semibold">
                    <span>Credit / Debit Cards</span>
                    <span>28% (₹13,690)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--accent-green)]/10 overflow-hidden">
                    <div className="h-full bg-[var(--accent-green)] rounded-full w-[28%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[var(--ink)] pb-1 font-semibold">
                    <span>Cash</span>
                    <span>14% (₹6,860)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[var(--accent-green)]/10 overflow-hidden">
                    <div className="h-full bg-[var(--accent-green)] rounded-full w-[14%]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-3 shadow-xs">
              <span className="text-xs font-mono text-[var(--ink)] flex items-center gap-1.5 font-semibold">
                <BarChart3 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Best-Selling Menu Items
              </span>

              <div className="space-y-2 text-xs font-mono">
                {[
                  { name: "Paneer Butter Masala", sales: "84 Portion Orders", rev: "₹28,560" },
                  { name: "Woodfired Pizza", sales: "62 Portion Orders", rev: "₹26,040" },
                  { name: "Cold Brew Espresso", sales: "110 Portion Orders", rev: "₹23,100" }
                ].map(item => (
                  <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-[var(--bg-cream)] border border-[var(--ink)]/10">
                    <div>
                      <span className="font-semibold text-[var(--ink)] block">{item.name}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">{item.sales}</span>
                    </div>
                    <span className="font-bold text-[var(--accent-green)]">{item.rev}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
