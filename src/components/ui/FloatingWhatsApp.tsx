"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { WEBRAJYA_WHATSAPP_NUMBER } from "@/config/whatsapp";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function FloatingWhatsApp() {
  const cleanNumber = WEBRAJYA_WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
  const defaultMessage = encodeURIComponent(
    "Hello WebRajya, I'm interested in learning more about your business software."
  );
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${defaultMessage}`;

  return (
    <div className="hidden md:block fixed bottom-6 right-5 z-40">
      <Tooltip>
        <TooltipTrigger
          render={
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with WebRajya on WhatsApp"
              className="group flex items-center justify-center w-13 h-13 rounded-full bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] border-2 border-[var(--ink)] shadow-sm hover:-translate-y-px transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 cursor-pointer relative"
            >
              <span className="sr-only">Chat with WebRajya on WhatsApp</span>
              <MessageCircle className="w-6 h-6 text-[var(--ink-on-lavender)] transition-transform" />
            </a>
          }
        />
        <TooltipContent side="left" className="bg-[var(--accent-green)] text-[var(--toggle-active)] text-xs font-medium px-3 py-1.5 rounded-lg">
          Chat with us on WhatsApp
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
