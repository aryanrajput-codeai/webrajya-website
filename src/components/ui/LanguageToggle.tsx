"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className = "" }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium tracking-wide border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 ${
        language === "hi"
          ? "bg-[var(--toggle-active)] border-[var(--ink)] text-[var(--ink)]"
          : "bg-[var(--toggle-active)] border-[var(--track-beige)] text-[var(--text-muted)] hover:text-[var(--ink)] hover:border-[var(--ink)]"
      } ${className}`}
      aria-label="Toggle language between English and Hindi"
      title="Change language / भाषा बदलें"
    >
      <Globe className="w-3.5 h-3.5 text-[var(--ink)]" />
      <span className="font-mono text-[11px]">
        {language === "en" ? "EN | हिंदी" : "हिंदी | EN"}
      </span>
    </button>
  );
}

