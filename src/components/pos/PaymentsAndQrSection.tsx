import React from "react";
import { CreditCard, QrCode, Smartphone, CheckCircle2, Zap, ShieldCheck, DollarSign } from "lucide-react";

export function PaymentsAndQrSection() {
  return (
    <section className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Payments Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Integrated Payments &amp; Contactless QR Ordering
          </h2>
          <p className="text-[var(--text-muted)] text-base sm:text-lg">
            Accept all payment modes seamlessly at the counter or enable guest self-ordering directly from their smartphone table QR codes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Box 1: Payments */}
          <div className="p-8 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold">
                <CreditCard className="w-6 h-6 text-[var(--toggle-active)]" />
              </div>

              <h3 className="text-2xl font-bold text-[var(--ink)]">Multi-Mode Payment Terminal</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Seamlessly settle bills with cash, card terminals, dynamic UPI QR codes, or split payments across multiple guests.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[var(--ink)] pt-2 font-semibold">
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Dynamic UPI QR
                </span>
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Card Terminals
                </span>
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Cash Management
                </span>
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Digital Receipts
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--track-beige)]/10 text-xs font-mono flex items-center justify-between gap-2">
              <span className="text-[var(--toggle-active)]">Payment Settlement Speed:</span>
              <span className="text-[var(--accent-lavender)] font-bold">Fast Settlement</span>
            </div>
          </div>

          {/* Box 2: QR Ordering */}
          <div className="p-8 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold">
                <QrCode className="w-6 h-6 text-[var(--toggle-active)]" />
              </div>

              <h3 className="text-2xl font-bold text-[var(--ink)]">Contactless Table QR Ordering</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Guests scan table QR codes to view high-resolution digital menus, place orders, request waiter calls, or pay directly from their phones.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[var(--ink)] pt-2 font-semibold">
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> No App Download
                </span>
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Direct POS &amp; KOT Sync
                </span>
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Faster Table Turns
                </span>
                <span className="p-2.5 rounded-xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Higher Order Value
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--track-beige)]/10 text-xs font-mono flex items-center justify-between gap-2">
              <span className="text-[var(--toggle-active)]">Average Order Value Impact:</span>
              <span className="text-[var(--accent-lavender)] font-bold">Enhanced Upselling</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
