import React from "react";
import type { Metadata } from "next";
import { GlobalHero } from "@/components/sections/GlobalHero";
import { MinimalProductsShowcase } from "@/components/sections/MinimalProductsShowcase";
import { CustomerMarquee } from "@/components/sections/CustomerMarquee";
import { HomepagePricingTeaser } from "@/components/sections/HomepagePricingTeaser";
import { NagpurHomeFaq } from "@/components/sections/NagpurHomeFaq";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "WebRajya — Retail Billing, Restaurant POS & Fleet Software",
  description:
    "Offline-first business software for retail, restaurants, and vehicle fleets across India and worldwide. Explore WebRajya Invoice, WebRajya POS, and MyGarage.",
  keywords: [
    "Business Billing Software",
    "Retail Billing Software India",
    "Restaurant POS Software",
    "Fleet Management SaaS",
    "WebRajya Invoice",
    "WebRajya POS",
    "MyGarage SaaS",
    "Offline Thermal Billing"
  ],
  alternates: {
    canonical: "https://webrajya.com",
  },
  openGraph: {
    title: "WebRajya — Retail Billing, Restaurant POS & Fleet Software",
    description:
      "Offline-first software built in India for businesses worldwide. Explore WebRajya Invoice, POS, and MyGarage.",
    url: "https://webrajya.com",
    siteName: "WebRajya",
    locale: "en_IN",
    type: "website"
  }
};

export default function HomePage() {
  return (
    <div className="w-full overflow-hidden">
      <GlobalHero />
      <MinimalProductsShowcase />
      <CustomerMarquee />
      <HomepagePricingTeaser />
      <NagpurHomeFaq />
      <FinalCTA />
    </div>
  );
}
