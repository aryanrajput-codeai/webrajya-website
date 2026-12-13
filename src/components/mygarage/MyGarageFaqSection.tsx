"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";

export function MyGarageFaqSection() {
  const mygarageProduct = PRODUCTS.find((p) => p.id === "mygarage");
  const faqs = mygarageProduct?.faqs || [];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-[var(--toggle-active)] border-t border-[var(--ink)]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-medium text-[var(--ink)] tracking-tight">
            Everything You Need to Know About MyGarage SaaS.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[var(--bg-cream)] rounded-xl border border-[var(--ink)]/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 text-left font-bold text-base text-[var(--ink)] flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[var(--accent-green)] shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--text-muted)] transition-transform ${
                      isOpen ? "rotate-180 text-[var(--accent-green)]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-[var(--text-muted)] text-sm leading-relaxed border-t border-[var(--ink)]/5 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
