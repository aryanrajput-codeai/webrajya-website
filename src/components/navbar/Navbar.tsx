"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Menu,
  X,
  Phone,
  Smartphone,
  Tv,
  Shirt,
  Footprints,
  BookOpen,
  Layers,
} from "lucide-react";
import { WebRajyaLogo } from "@/components/brand/WebRajyaLogo";
import { LAUNCH_CONFIG } from "@/config/launch";
import { trackEvent } from "@/lib/analytics";

const PRODUCT_TABS = [
  { label: "Invoice", href: "/invoice" },
  { label: "POS", href: "/pos" },
  { label: "MyGarage", href: "/mygarage" },
] as const;

const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Support", href: "/support" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPathname, setMobileMenuPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileMenuOpen = mobileMenuPathname === pathname;
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const SHOP_LINKS = [
    { name: "Mobile Shops", href: "/industry/mobile-shops", icon: Smartphone },
    { name: "Electronics", href: "/industry/electronics", icon: Tv },
    { name: "Clothing & Garments", href: "/industry/clothing-garments", icon: Shirt },
    { name: "Footwear", href: "/industry/footwear", icon: Footprints },
    { name: "Stationery & Books", href: "/industry/stationery-books", icon: BookOpen },
    { name: "Furniture", href: "/industry/furniture", icon: Layers }
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none transition-colors duration-300">
      <div
        className={`w-full max-w-6xl pointer-events-auto rounded-2xl transition-colors duration-200 flex items-center justify-between gap-4 px-3.5 sm:px-4 relative border border-[var(--track-beige)] bg-[var(--bg-cream)]/95 backdrop-blur-md ${
          scrolled ? "shadow-xs py-2" : "py-2"
        }`}
      >
        {/* Left Cluster: Brand Logo + Segmented Product Switcher */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link
            href="/"
            className="group focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 rounded-xl px-1.5 py-1 shrink-0 flex items-center"
          >
            <WebRajyaLogo size={32} showText={true} />
          </Link>

          <div
            role="navigation"
            aria-label="Products"
            className="hidden lg:inline-flex items-center p-1 rounded-full bg-[var(--track-beige)] border border-[var(--track-beige)]"
          >
            {PRODUCT_TABS.map((tab) => {
              const isActive = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`relative z-10 px-3.5 py-1 rounded-full text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-[var(--ink)] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbarProductPill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 450, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--toggle-active)] shadow-xs -z-10"
                    />
                  )}
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Cluster: Clean Text Links + Utilities + Bordered CTA */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <nav className="flex items-center gap-5" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] transition-colors ${
                    isActive
                      ? "text-[var(--ink)] font-semibold"
                      : "text-[var(--text-muted)] font-medium hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={`tel:${LAUNCH_CONFIG.PHONE}`}
            onClick={() => trackEvent("call_click", { location: "header_nav" })}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--ink-on-lavender)] bg-[var(--accent-lavender)] border-2 border-[var(--ink)] rounded-xl px-3.5 py-1.5 h-9 hover:-translate-y-px transition-transform duration-200"
            title="Call WebRajya Support"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--ink-on-lavender)]" />
            <span>{LAUNCH_CONFIG.PHONE_DISPLAY}</span>
          </a>
        </div>

        {/* Mobile Actions: Hamburger */}
        <div className="flex lg:hidden items-center">
          <button
            onClick={() =>
              setMobileMenuPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="p-2 rounded-xl text-[var(--ink)] hover:bg-[var(--track-beige)]/50 focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 cursor-pointer transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="lg:hidden absolute top-full left-0 right-0 mt-2.5 p-5 rounded-2xl bg-[var(--bg-cream)]/98 border border-[var(--track-beige)] shadow-lg backdrop-blur-xl max-h-[80vh] overflow-y-auto space-y-4 z-50 pointer-events-auto"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-mono text-[var(--text-label)] block font-semibold">
                  Industries
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SHOP_LINKS.map((shop) => (
                    <Link
                      key={shop.href}
                      href={shop.href}
                      className="p-2.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--track-beige)] text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                    >
                      {shop.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--track-beige)] flex flex-col gap-2 text-sm font-semibold text-[var(--ink)]">
                <span className="text-[10px] font-mono text-[var(--text-label)] block font-semibold pt-1">
                  Products
                </span>
                <Link href="/invoice" className="py-1 hover:text-[var(--accent-green)] flex items-center justify-between text-xs">
                  <span>WebRajya Invoice</span>
                  <span className="text-[10px] font-mono text-[var(--ink)] bg-[var(--track-beige)] px-2 py-0.5 rounded-full">Retail</span>
                </Link>
                <Link href="/pos" className="py-1 hover:text-[var(--accent-green)] flex items-center justify-between text-xs">
                  <span>WebRajya POS</span>
                  <span className="text-[10px] font-mono text-[var(--ink-on-lavender)] bg-[var(--accent-lavender)] px-2 py-0.5 rounded-full">Restaurant</span>
                </Link>
                <Link href="/mygarage" className="py-1 hover:text-[var(--accent-green)] flex items-center justify-between text-xs">
                  <span>MyGarage SaaS</span>
                  <span className="text-[10px] font-mono text-[var(--toggle-active)] bg-[var(--accent-green)] px-2 py-0.5 rounded-full">Fleet</span>
                </Link>

                <span className="text-[10px] font-mono text-[var(--text-label)] block font-semibold pt-2 border-t border-[var(--track-beige)]">
                  Navigation
                </span>
                <Link href="/features" className="py-1 hover:text-[var(--accent-green)] text-xs">
                  Verified Features
                </Link>
                <Link href="/pricing" className="py-1 hover:text-[var(--accent-green)] text-xs">
                  Pricing &amp; Plans
                </Link>
                <Link href="/support" className="py-1 hover:text-[var(--accent-green)] text-xs">
                  Support &amp; SLA
                </Link>
              </div>

              <div className="pt-3 border-t border-[var(--track-beige)]">
                <a
                  href={`tel:${LAUNCH_CONFIG.PHONE}`}
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-bold text-[var(--ink-on-lavender)] bg-[var(--accent-lavender)] border-2 border-[var(--ink)] rounded-xl"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--ink-on-lavender)]" />
                  <span>Call {LAUNCH_CONFIG.PHONE_DISPLAY}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
