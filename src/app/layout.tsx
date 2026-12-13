import type { Metadata } from "next";
import { Figtree, EB_Garamond, Noto_Sans_Devanagari, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { MobileBottomDock } from "@/components/navbar/MobileBottomDock";
import { JsonLd } from "@/components/seo/JsonLd";
import { NagpurLocalBusinessSchema } from "@/components/seo/NagpurLocalBusinessSchema";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { LaunchOfferModal } from "@/components/ui/LaunchOfferModal";
import { LanguageProvider } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const figtree = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webrajya.com"),
  alternates: {
    canonical: "/",
  },
  title: "WebRajya — Retail Billing, Restaurant POS & Fleet Software",
  description: "Offline-first business software for retail, hospitality, and vehicle fleets across India and worldwide. Explore WebRajya Invoice, WebRajya POS, and MyGarage.",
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
  authors: [{ name: "WebRajya Platform" }],
  openGraph: {
    title: "WebRajya — Retail Billing, Restaurant POS & Fleet Software",
    description: "Offline-first software built in India for businesses worldwide. Start your 3-day free trial with live onboarding support.",
    url: "https://webrajya.com",
    siteName: "WebRajya",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebRajya — Retail Billing, Restaurant POS & Fleet Software",
    description: "Offline-first billing, POS, and fleet software for India and worldwide.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        "scroll-smooth",
        figtree.variable,
        ebGaramond.variable,
        notoSansDevanagari.variable,
        jetbrainsMono.variable
      )}
    >
      <head>
        <JsonLd />
        <NagpurLocalBusinessSchema />
      </head>
      <body className="bg-[var(--bg-cream)] text-[var(--ink)] min-h-screen flex flex-col font-sans antialiased selection:bg-[var(--accent-lavender)] selection:text-[var(--ink-on-lavender)] pb-16 md:pb-0">
        <LanguageProvider>
          <TooltipProvider delay={150}>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <FloatingWhatsApp />
            <MobileBottomDock />
            <CookieConsent />
            <LaunchOfferModal />
          </TooltipProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
