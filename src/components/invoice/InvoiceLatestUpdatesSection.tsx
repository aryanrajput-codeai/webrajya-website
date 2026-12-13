import React from "react";
import {
  Sparkles,
  Receipt,
  Split,
  Wallet,
  CalendarDays,
  FolderEdit,
  ShieldCheck,
} from "lucide-react";

const LATEST_UPDATES = [
  {
    badge: "Thermal Receipts",
    title: "MRP & Customer Savings on Thermal Bills",
    description:
      "80mm and 58mm thermal receipts (plus raw ESC/POS prints) now display MRP alongside Selling Rate and a highlighted \"YOU SAVED ON MRP\" total so shoppers immediately see their discount.",
    icon: Receipt,
  },
  {
    badge: "Shift Closing",
    title: "Accurate Partial-Credit & Split-Tender Reconciliation",
    description:
      "Shift closing and logout reports cleanly split partial-credit bills—counting the paid portion under Cash/UPI and only the unpaid balance under Credit Sales (Khata).",
    icon: Split,
  },
  {
    badge: "Petty Cash",
    title: "Shop Expenses & Petty Cash Ledger",
    description:
      "Record daily store outflows (Tea, Transport, Packing, Utilities, Staff Welfare) directly in the Cash Register or Logout screen. Cash expenses auto-deduct from expected closing cash, sync to the cloud, and export to a Shop Expenses sheet in CA Excel reports.",
    icon: Wallet,
  },
  {
    badge: "Staff & HR",
    title: "Employee Calendar & Attendance Tracking",
    description:
      "A dedicated monthly Employee Calendar under Settings → Staff & Roles to mark daily status (Present, Half Day, Absent, Leave, Week Off), log shift timings and notes, and view monthly attendance summaries.",
    icon: CalendarDays,
  },
  {
    badge: "Catalog",
    title: "Inline Category Rename",
    description:
      "Edit or rename product categories inline from Products → Manage Categories, automatically updating every product in that category both locally and in the cloud.",
    icon: FolderEdit,
  },
  {
    badge: "Reliability & Security",
    title: "Tamper-Proof Audit, Offline Outbox & Print Queue",
    description:
      "Append-only PostgreSQL audit & invoice ledger, immutable closed cash sessions, Admin PIN override for reversals, atomic server-side shift close, zero-loss offline outbox, 1-click print retry queue, and automatic JSON shift backup.",
    icon: ShieldCheck,
  },
] as const;

export function InvoiceLatestUpdatesSection() {
  return (
    <section
      id="whats-new"
      className="py-12 sm:py-20 bg-[var(--bg-cream)] border-t border-[var(--track-beige)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border border-[var(--ink)] text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5" /> Latest Updates — What&apos;s New
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-[var(--ink)] tracking-tight">
            Built for Real-World Counter <em className="italic">Accuracy</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            Recent upgrades to WebRajya Invoice POS—from customer savings on thermal receipts to
            petty cash tracking, staff attendance, and tamper-proof shift reconciliation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {LATEST_UPDATES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-4 sm:p-6 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors flex flex-col gap-3 sm:gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border border-[var(--ink)]/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--bg-cream)] border border-[var(--track-beige)] text-[var(--text-label)] font-semibold">
                    {item.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-normal text-[var(--ink)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
