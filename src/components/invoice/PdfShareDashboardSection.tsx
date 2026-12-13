import React from "react";
import { Download, Share2, Printer, Sliders, ShieldCheck, CheckCircle2, FileText, Globe } from "lucide-react";

export function PdfShareDashboardSection() {
  return (
    <section className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* PDF & Sharing */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight">
              High-Resolution PDF &amp; Direct WhatsApp Share
            </h2>

            <p className="text-[var(--ink)]/80 text-base leading-relaxed">
              Export clean vector PDF invoices with high-DPI logo branding, or share live billing web links directly to your clients via WhatsApp or email.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono text-[var(--ink)] pt-2">
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" /> One-Click Vector PDF
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" /> WhatsApp Direct Link
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" /> Embedded UPI &amp; Bank QR
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" /> Thermal &amp; A4 Print
              </div>
            </div>
          </div>

          {/* Settings & Branding */}
          <div className="p-8 rounded-3xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 space-y-6 relative overflow-hidden shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold shadow-sm">
              <Sliders className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-[var(--accent-green)] font-bold">Business Profile Customization</span>
              <h3 className="text-2xl font-bold text-[var(--ink)]">Full Brand Customization &amp; Settings</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Upload your company logo, set your business address, define tax IDs, customize terms &amp; conditions, and choose default payment instructions.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 space-y-2 text-xs font-mono text-[var(--text-muted)] shadow-xs">
              <div className="flex justify-between">
                <span>Company Logo Upload:</span>
                <span className="text-[var(--accent-green)] font-semibold">PNG / SVG / JPG</span>
              </div>
              <div className="flex justify-between">
                <span>Default Currency Rules:</span>
                <span className="text-[var(--ink)] font-bold">INR (₹), USD ($), EUR (€), AED</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Terms Presets:</span>
                <span className="text-[var(--ink)] font-bold">Due On Receipt, Net 15, Net 30</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
