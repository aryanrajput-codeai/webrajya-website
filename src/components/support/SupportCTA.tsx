import React from "react";
import Link from "next/link";
import { MessageCircle, Phone, Monitor, Video, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LAUNCH_CONFIG } from "@/config/launch";

export function SupportCTA() {
  const whatsappUrl = `https://wa.me/${LAUNCH_CONFIG.WHATSAPP}?text=${encodeURIComponent(
    "Hi WebRajya, I need support with WebRajya Invoice."
  )}`;

  return (
    <div className="p-8 sm:p-12 rounded-3xl bg-[var(--accent-green)] text-[var(--toggle-active)] border border-[var(--accent-green)]/30 space-y-8 shadow-xl text-center max-w-4xl mx-auto relative overflow-hidden font-sans">
      {/* Background Glow */}

      <div className="space-y-3 relative z-10">
        <span className="text-xs font-mono text-[var(--accent-lavender)] font-bold">
          Customer Care &amp; Technical Desk
        </span>
        <h2 className="text-2xl sm:text-4xl font-medium text-[var(--toggle-active)] tracking-tight">
          Direct Human Support for Your Shop
        </h2>
        <p className="text-sm sm:text-base text-[var(--toggle-active)] max-w-xl mx-auto leading-relaxed">
          No automated loops. Reach real technical specialists via WhatsApp, direct phone call, or
          remote screen sharing.
        </p>
      </div>

      {/* 4 Support Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left relative z-10">
        <div className="p-4 rounded-2xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/10 space-y-1">
          <div className="flex items-center gap-2 text-[var(--accent-lavender)] font-bold text-xs font-mono">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </div>
          <p className="text-[11px] text-[var(--toggle-active)]">Quick question &amp; bill formatting queries</p>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/10 space-y-1">
          <div className="flex items-center gap-2 text-[var(--accent-lavender)] font-bold text-xs font-mono">
            <Phone className="w-4 h-4" /> Phone Desk
          </div>
          <p className="text-[11px] text-[var(--toggle-active)]">{LAUNCH_CONFIG.PHONE_DISPLAY}</p>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/10 space-y-1">
          <div className="flex items-center gap-2 text-[var(--accent-lavender)] font-bold text-xs font-mono">
            <Monitor className="w-4 h-4" /> Remote Desktop
          </div>
          <p className="text-[11px] text-[var(--toggle-active)]">AnyDesk / TeamViewer printer setup</p>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/10 space-y-1">
          <div className="flex items-center gap-2 text-[var(--accent-lavender)] font-bold text-xs font-mono">
            <Video className="w-4 h-4" /> Tutorials
          </div>
          <p className="text-[11px] text-[var(--toggle-active)]">Hindi &amp; English step-by-step videos</p>
        </div>
      </div>

      {/* Operating Hours & Response Target Note */}
      <div className="p-4 rounded-2xl bg-[var(--toggle-active)]/5 border border-[var(--track-beige)]/10 text-xs text-[var(--toggle-active)] space-y-1 font-mono text-center relative z-10 max-w-2xl mx-auto">
        <p className="text-[var(--toggle-active)] font-bold flex items-center justify-center gap-1.5">
          <Clock className="w-4 h-4 text-[var(--accent-lavender)]" /> Support Desk Hours:
        </p>
        <p>{LAUNCH_CONFIG.OPERATING_HOURS.weekdays}</p>
        <p className="text-[var(--accent-lavender)]">{LAUNCH_CONFIG.OPERATING_HOURS.sunday}</p>
        <p className="text-[11px] text-[var(--text-label)] pt-1 italic font-sans">
          All response times are managed as performance targets (aiming for sub-2 hours on counter
          issues), not contractual financial guarantees.
        </p>
      </div>

      <div className="pt-2 flex flex-wrap justify-center gap-4 relative z-10">
        <Button
          href={whatsappUrl}
          variant="cta"
          size="md"
          target="_blank"
          rel="noopener noreferrer"
          icon={<MessageCircle className="w-4 h-4" />}
          className="bg-[var(--accent-green)] hover:bg-[var(--accent-green)]"
        >
          Message on WhatsApp
        </Button>

        <Button
          href={`tel:${LAUNCH_CONFIG.PHONE}`}
          variant="outline"
          size="md"
          className="text-[var(--toggle-active)] border-[var(--track-beige)]/20 hover:bg-[var(--toggle-active)]/10 font-mono"
          icon={<Phone className="w-4 h-4" />}
        >
          Call {LAUNCH_CONFIG.PHONE_DISPLAY}
        </Button>

        <Button
          href="/learn"
          variant="secondary"
          size="md"
          icon={<Video className="w-4 h-4" />}
        >
          Watch Video Guides
        </Button>
      </div>
    </div>
  );
}
