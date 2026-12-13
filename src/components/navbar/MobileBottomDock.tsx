"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck, Home, Tag } from "lucide-react";
import { LAUNCH_CONFIG } from "@/config/launch";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";

export function MobileBottomDock() {
  const { t } = useLanguage();

  const handleCallClick = () => {
    trackEvent("call_click", { location: "mobile_bottom_dock" });
  };

  const handleWhatsAppClick = () => {
    trackEvent("whatsapp_click", { location: "mobile_bottom_dock" });
  };

  const whatsappMessage = encodeURIComponent(
    "Hi WebRajya, I want to book a free live demo for my business."
  );
  const whatsappUrl = `https://wa.me/${LAUNCH_CONFIG.WHATSAPP}?text=${whatsappMessage}`;

  return (
    <div className="md:hidden fixed bottom-2.5 left-3 right-3 z-50 pointer-events-none flex justify-center pb-[env(safe-area-inset-bottom,0px)]">
      <nav
        aria-label="Mobile quick action navigation"
        className="pointer-events-auto w-full max-w-md bg-[var(--toggle-active)]/95 backdrop-blur-md border border-[var(--track-beige)] rounded-2xl px-2 py-1.5 flex items-center justify-between shadow-md"
      >
        {/* 1. Home Link */}
        <Link
          href="/"
          className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 min-w-[50px] rounded-xl text-[var(--text-muted)] hover:text-[var(--ink)] transition-colors"
          aria-label="Home"
        >
          <div className="w-7 h-7 rounded-full flex items-center justify-center">
            <Home className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold leading-none">Home</span>
        </Link>

        {/* 2. Direct Call Action */}
        <a
          href={`tel:${LAUNCH_CONFIG.PHONE}`}
          onClick={handleCallClick}
          className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 min-w-[50px] rounded-xl text-[var(--text-muted)] hover:text-[var(--ink)] transition-colors"
          aria-label={`Call WebRajya at ${LAUNCH_CONFIG.PHONE_DISPLAY}`}
        >
          <div className="w-7 h-7 rounded-full bg-[var(--bg-cream)] flex items-center justify-center text-[var(--ink)]">
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold leading-none">Call</span>
        </a>

        {/* 3. Center CTA: Book Demo */}
        <Link
          href="/demo"
          className="flex flex-col items-center justify-center gap-0.5 px-3.5 py-1.5 rounded-xl bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-[1.5px] border-[var(--ink)] active:scale-95 transition-transform"
        >
          <CalendarCheck className="w-4 h-4" />
          <span className="text-[10px] font-semibold leading-none">Demo</span>
        </Link>

        {/* 4. WhatsApp Quick Enquiry */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppClick}
          className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 min-w-[50px] rounded-xl text-[var(--accent-green)] transition-colors"
          aria-label="Enquire via WhatsApp"
        >
          <div className="w-7 h-7 rounded-full bg-[var(--accent-lavender)] flex items-center justify-center text-[var(--accent-green)]">
            <MessageCircle className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold leading-none">WhatsApp</span>
        </a>

        {/* 5. Pricing Link */}
        <Link
          href="/pricing"
          className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 min-w-[50px] rounded-xl text-[var(--text-muted)] hover:text-[var(--ink)] transition-colors"
          aria-label="Pricing"
        >
          <div className="w-7 h-7 rounded-full flex items-center justify-center">
            <Tag className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-semibold leading-none">Pricing</span>
        </Link>
      </nav>
    </div>
  );
}
