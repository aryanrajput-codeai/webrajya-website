import React from "react";
import type { Metadata } from "next";
import { InvoiceHero } from "@/components/invoice/InvoiceHero";
import { InvoiceLatestUpdatesSection } from "@/components/invoice/InvoiceLatestUpdatesSection";
import { RetailerProblemsSection } from "@/components/invoice/RetailerProblemsSection";
import { KeyFeaturesSection } from "@/components/invoice/KeyFeaturesSection";
import { LocalFirstSection } from "@/components/invoice/LocalFirstSection";
import { BillingSpeedSection } from "@/components/invoice/BillingSpeedSection";
import { InventoryProfitSection } from "@/components/invoice/InventoryProfitSection";
import { QuotationsSection } from "@/components/invoice/QuotationsSection";
import { BarcodeSection } from "@/components/invoice/BarcodeSection";
import { DailyCashManagementSection } from "@/components/invoice/DailyCashManagementSection";
import { InvoicePricingSection } from "@/components/invoice/InvoicePricingSection";
import { WhyWebRajyaSection } from "@/components/invoice/WhyWebRajyaSection";
import { InvoiceFaqSection } from "@/components/invoice/InvoiceFaqSection";
import { InvoiceFinalCta } from "@/components/invoice/InvoiceFinalCta";

export const metadata: Metadata = {
  title: "WebRajya Invoice POS — Offline Billing, Inventory, Khata & CA Reports",
  description: "Fast counter billing with MRP savings on thermal receipts, AI purchase bill scanner, shop expenses ledger, staff attendance calendar, and offline-first cloud sync.",
  alternates: {
    canonical: "https://webrajya.com/invoice",
  },
  keywords: [
    "WebRajya Invoice",
    "WebRajya Invoice POS",
    "Retail Billing Software",
    "AI Purchase Bill Scanner",
    "Barcode Billing Software",
    "GST Retail Billing",
    "Offline Retail POS",
    "Shop Inventory Management",
    "Customer Khata Software",
    "Thermal Receipt Savings"
  ],
  openGraph: {
    title: "WebRajya Invoice POS — Billing That Keeps Your Business Moving",
    description: "Create bills faster, scan supplier bills with AI, track shop expenses & staff attendance, and sync offline-first with WebRajya Invoice.",
    url: "https://webrajya.com/invoice",
  },
};

export default function InvoicePage() {
  return (
    <div className="w-full overflow-hidden bg-[var(--toggle-active)] text-[var(--ink)] font-sans">
      {/* 1. HERO SECTION & LIVE RETAIL COUNTER MOCKUP */}
      <InvoiceHero />

      {/* 1.5. LATEST UPDATES (WHAT'S NEW) */}
      <InvoiceLatestUpdatesSection />

      {/* 2. RETAILER PROBLEM–SOLUTION MATRIX */}
      <RetailerProblemsSection />

      {/* 3. KEY FEATURES (6 CORE MODULES) */}
      <KeyFeaturesSection />

      {/* 4. LOCAL-FIRST TECHNOLOGY SECTION */}
      <LocalFirstSection />

      {/* 5. BILLING SPEED ("SCAN. ADD. BILL. PRINT.") */}
      <BillingSpeedSection />

      {/* 6. INVENTORY & PROFIT VISIBILITY */}
      <InventoryProfitSection />

      {/* 7. QUOTATIONS & ESTIMATES */}
      <QuotationsSection />

      {/* 8. BARCODE GENERATION & PRINTING */}
      <BarcodeSection />

      {/* 9. DAILY CASH MANAGEMENT & RECONCILIATION */}
      <DailyCashManagementSection />

      {/* 10. TRANSPARENT PRICING PLANS (MONTHLY, YEARLY, LIFETIME) */}
      <InvoicePricingSection />

      {/* 11. WHY WEBRAJYA INVOICE COMPARISON */}
      <WhyWebRajyaSection />

      {/* 12. 10 FREQUENTLY ASKED QUESTIONS */}
      <InvoiceFaqSection />

      {/* 13. FINAL CONVERSION CTA */}
      <InvoiceFinalCta />
    </div>
  );
}
