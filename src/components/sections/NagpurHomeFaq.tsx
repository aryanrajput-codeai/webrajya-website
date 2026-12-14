import React from "react";
import Link from "next/link";
import { HelpCircle, Phone, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from "@/components/ui/accordion";
import { LAUNCH_CONFIG } from "@/config/launch";
import { FaqSchema } from "@/components/seo/FaqSchema";

export function NagpurHomeFaq() {
  const FAQS = [
    {
      id: "faq-1",
      question: "How do I get a live demonstration and onboarding?",
      answer:
        "We offer live 20-minute walkthroughs via video call for businesses across India and worldwide, plus hands-on remote or in-person setup assistance so your team is up and running fast."
    },
    {
      id: "faq-2",
      question: "How does the 3-day free trial work?",
      answer:
        "Following your demonstration, we set up WebRajya Invoice, WebRajya POS, or MyGarage for your business. You get 3 full days to test billing, POS hotkeys, or fleet records with zero upfront commitment."
    },
    {
      id: "faq-3",
      question: "Can I use WebRajya without an internet connection?",
      answer:
        "Yes. WebRajya Invoice and WebRajya POS are built around an offline-first architecture. Billing, barcode scanning, KOTs, and receipt printing run smoothly even during internet outages."
    },
    {
      id: "faq-4",
      question: "Will WebRajya work with our existing thermal printer and barcode scanner?",
      answer:
        "Yes. Both WebRajya Invoice and POS support standard 2-inch (58mm) and 3-inch (80mm) thermal receipt printers (USB, Bluetooth, LAN) as well as standard USB/wireless barcode scanners."
    },
    {
      id: "faq-5",
      question: "How do we transfer our existing product or vehicle list?",
      answer:
        "You can import your catalog or fleet records in minutes via Excel/CSV import, and our onboarding team will assist you with formatting and setup."
    }
  ];

  const whatsappMessage = encodeURIComponent(
    "Hi WebRajya, I have a question about WebRajya software for my business."
  );
  const whatsappUrl = `https://wa.me/${LAUNCH_CONFIG.WHATSAPP}?text=${whatsappMessage}`;

  return (
    <section className="py-24 bg-[var(--toggle-active)] border-t border-[var(--ink)]/10 px-4 sm:px-6 lg:px-8">
      <FaqSchema faqs={FAQS} />
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Everything you need to know about WebRajya Invoice, POS, and MyGarage.
          </p>
        </div>

        <div className="bg-[var(--bg-cream)]/60 rounded-3xl border border-[var(--track-beige)] p-6 sm:p-8 shadow-xs">
          <Accordion className="space-y-4">
            {FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-[var(--toggle-active)] rounded-2xl border border-[var(--track-beige)] p-2 sm:p-3 overflow-hidden"
              >
                <AccordionTrigger className="font-bold text-sm sm:text-base text-[var(--ink)] px-3 hover:no-underline cursor-pointer">
                  <span className="flex items-center gap-3 text-left">
                    <HelpCircle className="w-5 h-5 text-[var(--accent-green)] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-3 pt-2 text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed pl-11">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center space-y-3 pt-2">
          <p className="text-xs text-[var(--text-muted)] font-mono">
            Have a different question? Speak with our Nagpur team directly:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-lavender)] text-[var(--accent-green)] border border-[var(--track-beige)] text-xs font-bold hover:bg-[var(--accent-lavender)] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[var(--accent-green)]" />
              <span>Ask on WhatsApp</span>
            </a>
            <a
              href={`tel:${LAUNCH_CONFIG.PHONE}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-cream)] text-[var(--ink)] text-xs font-bold hover:bg-[var(--track-beige)] transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--accent-green)]" />
              <span>Call {LAUNCH_CONFIG.PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

