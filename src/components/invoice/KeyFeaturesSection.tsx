import React from "react";
import Link from "next/link";
import {
  FileText,
  Boxes,
  Users,
  Wallet,
  CloudOff,
  ShieldCheck,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export function KeyFeaturesSection() {
  const FEATURES = [
    {
      num: "01",
      title: "Fast Counter Billing & GST Compliance",
      desc: "Keyboard-driven billing with dual GST Tax Invoices & Simple Cash Memos, Quotations, and Credit Notes (CN-).",
      icon: <FileText className="w-5 h-5 text-[var(--accent-green)]" />,
      bullets: [
        "CGST/SGST or IGST with HSN codes & integer round-off",
        "Tax-inclusive (MRP) & tax-exclusive (B2B) pricing",
        "Shortcuts: F4/F8 settle, F9 settle & print, F10 hold",
        "Split payments (Cash + UPI + Credit/Khata)",
        "Promotions & Offers Engine + scheme discounts"
      ],
      ctaText: "Explore Billing",
      ctaHref: "#billing-speed"
    },
    {
      num: "02",
      title: "Smart Inventory, Batches & AI Bill Scanning",
      desc: "Snap paper or Tally supplier bills with AI, track multi-batch MRPs, expiry, and 22-digit Code 128 serials.",
      icon: <Boxes className="w-5 h-5 text-[var(--accent-green)]" />,
      bullets: [
        "AI Purchase Bill Scanner for instant stock inward",
        "Batch, mfg/expiry dates & multi-batch MRP tracking",
        "Inline category rename synced locally & to cloud",
        "Physical Stock Take & stock adjustment logs",
        "Low-stock alerts, valuation & Reorder PO generation"
      ],
      ctaText: "Explore Inventory",
      ctaHref: "#inventory-profit"
    },
    {
      num: "03",
      title: "Customer Khata & WhatsApp Engagement",
      desc: "Track customer credit balances, dues, advances, and share bills or payment reminders in 1 click.",
      icon: <Users className="w-5 h-5 text-[var(--accent-green)]" />,
      bullets: [
        "Digital Khata & Wallet for dues and advances",
        "Accurate partial-credit & split-tender tracking",
        "1-click WhatsApp digital bill sharing",
        "WhatsApp Khata payment reminders",
        "Customer-wise sales & collection ledgers"
      ],
      ctaText: "Manage Customers",
      ctaHref: "/demo?product=invoice&feature=customers"
    },
    {
      num: "04",
      title: "Daily Cash Register & CA-Ready Reports",
      desc: "Denomination-wise shift open/close, Shop Expenses & petty cash ledger, and 1-click CA Excel & PDF exports.",
      icon: <Wallet className="w-5 h-5 text-[var(--accent-green)]" />,
      bullets: [
        "Denomination-wise cash counting at login & logout",
        "Shop Expenses ledger auto-deducted from closing cash",
        "Atomic server-side shift reconciliation",
        "GSTR-1 Table 13, Sales/Purchase & Tax Matrix exports",
        "Khata, Stock Valuation & Shop Expenses Excel sheets"
      ],
      ctaText: "Explore Cash Register",
      ctaHref: "#daily-cash"
    },
    {
      num: "05",
      title: "Offline-First Cloud Sync & Hardware Ready",
      desc: "Powered by local IndexedDB (Dexie) with real-time Supabase multi-counter sync, Windows .exe & Web/PWA.",
      icon: <CloudOff className="w-5 h-5 text-[var(--accent-green)]" />,
      bullets: [
        "Works without internet with zero-loss offline outbox",
        "0-click silent thermal printing (80mm/58mm USB & BT)",
        "Local Print Bridge, ESC/POS & A5/A4 formats",
        "MRP & \"YOU SAVED ON MRP\" on thermal receipts",
        "1-click print retry queue & JSON shift backup"
      ],
      ctaText: "Explore Offline Sync",
      ctaHref: "#local-first"
    },
    {
      num: "06",
      title: "Staff Roles, Attendance & Security",
      desc: "Granular RBAC permissions, monthly Employee Calendar attendance, Admin PIN overrides, and append-only logs.",
      icon: <ShieldCheck className="w-5 h-5 text-[var(--accent-green)]" />,
      bullets: [
        "Admin, Manager, Salesperson & Cashier RBAC + PIN locks",
        "Employee Calendar: Present, Half Day, Absent, Leave, Week Off",
        "Shift timings, notes & monthly attendance summaries",
        "Admin PIN override for invoice cancellations",
        "Tamper-proof append-only audit & invoice ledger"
      ],
      ctaText: "Book a Demo",
      ctaHref: "/demo?product=invoice&feature=security"
    }
  ];

  return (
    <section id="key-features" className="py-12 sm:py-20 bg-[var(--bg-cream)] border-t border-[var(--track-beige)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Everything Your Shop Needs. <br className="hidden sm:inline" />
            All in One Place.
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg leading-relaxed">
            From your first bill of the day to your closing report, WebRajya Invoice helps simplify everyday retail operations.
          </p>
        </div>

        {/* 6 Core Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {FEATURES.map(f => (
            <div
              key={f.num}
              className="p-7 rounded-3xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-xs hover:border-[var(--accent-green)]/40 hover:shadow-lg transition-colors flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--accent-green)]/10 border border-[var(--accent-green)]/20 flex items-center justify-center">
                    {f.icon}
                  </div>
                  <span className="text-sm font-mono font-bold text-[var(--text-muted)] bg-[var(--track-beige)] px-2.5 py-1 rounded-lg">
                    {f.num}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[var(--ink)]">{f.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{f.desc}</p>
                </div>

                {/* Bullets */}
                <div className="space-y-2 pt-2 border-t border-[var(--track-beige)]">
                  {f.bullets.map(b => (
                    <div key={b} className="flex items-start gap-2 text-xs text-[var(--ink)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--track-beige)]">
                <Link
                  href={f.ctaHref}
                  className="text-xs font-bold text-[var(--accent-green)] hover:text-[var(--accent-green)] flex items-center gap-1.5 group"
                >
                  <span>{f.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
