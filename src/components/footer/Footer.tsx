import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Shield, Layers, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { WebRajyaLogo } from "@/components/brand/WebRajyaLogo";
import { LAUNCH_CONFIG } from "@/config/launch";
import { GstNote } from "@/components/ui/GstNote";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-cream)] text-[var(--ink)] border-t border-[var(--track-beige)] pt-10 sm:pt-16 pb-8 sm:pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-10 pb-8 sm:pb-12 border-b border-[var(--track-beige)]">
          
          {/* Brand Col */}
          <div className="col-span-2 lg:col-span-2 space-y-4">
            <Link href="/" className="group inline-block">
              <WebRajyaLogo size={38} showText={true} />
            </Link>

            <div className="space-y-1">
              <span className="font-bold text-[var(--ink)] text-sm block">WebRajya Technologies</span>
              <p className="text-xs text-[var(--text-muted)] max-w-sm leading-relaxed">
                Reliable, easy-to-use business &amp; retail operating software with personal hands-on setup support. Home to WebRajya Invoice, POS, and MyGarage.
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-green)] shrink-0" />
                <span>{LAUNCH_CONFIG.NAGPUR_ADDRESS}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[var(--accent-green)] shrink-0" />
                <a href={`tel:${LAUNCH_CONFIG.PHONE}`} className="hover:text-[var(--ink)] transition-colors">
                  {LAUNCH_CONFIG.PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[var(--accent-green)] shrink-0" />
                <a href={`mailto:${LAUNCH_CONFIG.EMAIL}`} className="hover:text-[var(--ink)] transition-colors">
                  {LAUNCH_CONFIG.EMAIL}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--toggle-active)] text-[var(--ink)] border border-[var(--track-beige)] text-xs font-mono">
                <Shield className="w-3.5 h-3.5 text-[var(--accent-green)]" /> 3-Day Free Trial
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--toggle-active)] text-[var(--ink)] border border-[var(--track-beige)] text-xs font-mono">
                <Layers className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Offline Local-First
              </span>
            </div>
          </div>

          {/* Nagpur Industry Shops Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-[var(--text-label)] font-semibold">
              Industries
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/industry/mobile-shops" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Mobile &amp; Accessories
                </Link>
              </li>
              <li>
                <Link href="/industry/electronics" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Consumer Electronics
                </Link>
              </li>
              <li>
                <Link href="/industry/clothing-garments" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Clothing &amp; Garments
                </Link>
              </li>
              <li>
                <Link href="/industry/footwear" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Footwear &amp; Shoes
                </Link>
              </li>
              <li>
                <Link href="/industry/stationery-books" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Stationery &amp; Books
                </Link>
              </li>
              <li>
                <Link href="/industry/furniture" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Furniture Showrooms
                </Link>
              </li>
            </ul>
          </div>

          {/* Product & Resources Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-[var(--text-label)] font-semibold">
              Products &amp; Support
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/invoice" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors flex items-center gap-1 group">
                  <span>WebRajya Invoice</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/pos" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors flex items-center gap-1 group">
                  <span>WebRajya POS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/mygarage" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors flex items-center gap-1 group">
                  <span>MyGarage SaaS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Transparent Pricing
                </Link>
              </li>
              <li>
                <Link href="/demo" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Book Free Demo
                </Link>
              </li>
              <li>
                <Link href="/features" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Verified Features
                </Link>
              </li>
              <li>
                <Link href="/learn" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Tutorials &amp; Learn
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Support Desk
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  About WebRajya
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column (All 7 Legal Pages + /legal index) */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-[var(--text-label)] font-semibold">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/privacy-policy" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/subscription-terms" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Subscription and Renewal Terms
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Cancellation and Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/lifetime-terms" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Lifetime Licence Terms
                </Link>
              </li>
              <li>
                <Link href="/data-retention" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Data Retention and Deletion
                </Link>
              </li>
              <li>
                <Link href="/support-sla" className="text-[var(--ink)] hover:text-[var(--accent-green)] transition-colors">
                  Support SLA
                </Link>
              </li>
              <li className="pt-1 border-t border-[var(--track-beige)]">
                <Link href="/legal" className="text-[var(--accent-green)] hover:text-[var(--ink)] transition-colors font-semibold">
                  View All Policies &rarr;
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Giant Full-Width Brand Wordmark (Flow-style footer signature) */}
        <div className="py-6 sm:py-14 flex items-center justify-center sm:justify-between gap-3 sm:gap-8 select-none overflow-hidden">
          <div className="w-14 h-14 sm:w-24 sm:h-24 md:w-32 md:h-32 shrink-0 rounded-2xl sm:rounded-3xl bg-[var(--toggle-active)] border-2 border-[var(--ink)] p-2 sm:p-3 flex items-center justify-center">
            <Image
              src="/webrajya-logo.svg"
              alt="WebRajya Emblem"
              width={128}
              height={128}
              className="w-full h-full object-contain"
            />
          </div>
          <span
            aria-hidden="true"
            className="font-sans font-black tracking-tighter leading-[0.88] text-[var(--ink)]"
            style={{ fontSize: "clamp(2.75rem, 11.5vw, 9.75rem)" }}
          >
            WEBRAJYA
          </span>
        </div>

        {/* GST Note directly above bottom copyright bar */}
        <div className="pb-4">
          <GstNote className="text-[var(--text-label)] text-center" />
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)] font-mono border-t border-[var(--track-beige)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p className="text-[var(--ink)] font-semibold">© 2026 WEBRAJYA. All rights reserved.</p>
            <span className="hidden sm:inline text-[var(--text-faint)]">•</span>
            <p>Built in India for businesses worldwide · Invoice, POS &amp; MyGarage.</p>
          </div>
          
          <div className="flex items-center gap-5 text-[var(--ink)] font-medium">
            <a
              href={`https://wa.me/${LAUNCH_CONFIG.WHATSAPP}?text=${encodeURIComponent("Hi WebRajya, I have an enquiry about billing software in Nagpur.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-green)] transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[var(--accent-green)]" /> WhatsApp
            </a>
            <Link href="/demo" className="hover:text-[var(--accent-green)] transition-colors">
              Book Free Demo
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
