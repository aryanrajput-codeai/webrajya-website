import React from "react";
import { Printer, Wifi, ShieldCheck, Zap, HardDrive, Smartphone, Laptop, RefreshCw } from "lucide-react";

export function HardwareReliabilitySection() {
  return (
    <section className="py-24 bg-[var(--bg-cream)] border-t border-[var(--ink)]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Thermal Printing */}
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight">
              High-Speed Thermal Printing &amp; Universal Hardware Compatibility
            </h2>

            <p className="text-[var(--text-muted)] text-base leading-relaxed">
              Connect thermal printers via USB, Ethernet (LAN), Wi-Fi, or Bluetooth. Customize tax headers, footer promo codes, and print duplicate bills directly.
            </p>

            <div className="space-y-3 pt-2 font-mono text-xs text-[var(--ink)]">
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Thermal KOT Dispatch Speed:</span>
                <span className="text-[var(--accent-green)] font-bold">Sub-Second Dispatch</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Supported Printer Brands:</span>
                <span className="text-[var(--ink)] font-semibold">Epson, Star, Citizen, TVS, Generic ESC/POS</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-sm flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Receipt Customization:</span>
                <span className="text-[var(--ink)] font-semibold">Logo, Tax ID, QR Payment Code, Wi-Fi Pass</span>
              </div>
            </div>
          </div>

          {/* Connectivity / Reliability */}
          <div className="p-8 rounded-3xl bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--track-beige)]/10 shadow-xl space-y-6 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold">
              <Wifi className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-[var(--accent-green)] font-semibold">Offline-First Architecture</span>
              <h3 className="text-2xl font-bold text-[var(--toggle-active)]">Keep Billing Even When Internet Drops</h3>
              <p className="text-sm text-[var(--bg-cream)]/80 leading-relaxed">
                Peak dinner rushes cannot wait for ISP connectivity. WebRajya POS operates completely offline over local Wi-Fi. Orders, bills, and KOT prints continue working without interruption and auto-sync to the cloud once online.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono text-[var(--toggle-active)] pt-2">
              <div className="p-3 rounded-xl bg-[var(--accent-green)] border border-[var(--track-beige)]/10 flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-lavender)] shrink-0" /> Local Database Backup
              </div>
              <div className="p-3 rounded-xl bg-[var(--accent-green)] border border-[var(--track-beige)]/10 flex items-center gap-2 font-semibold">
                <RefreshCw className="w-4 h-4 text-[var(--accent-lavender)] shrink-0" /> Auto Cloud Sync
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
