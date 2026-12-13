"use client";

import React from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { INITIAL_REVIEWS } from "@/data/reviews";

export function CustomerMarquee() {
  const verifiedReviews = INITIAL_REVIEWS.filter((r) => r.verified);

  return (
    <section className="py-12 bg-[var(--toggle-active)]/60 border-y border-[var(--ink)]/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 text-center space-y-1">
        <span className="text-xs font-mono text-[var(--accent-green)] font-bold">
          Trusted Across India &amp; Worldwide
        </span>
        <h3 className="text-lg sm:text-xl font-normal text-[var(--ink)]">
          Powering Retail Counters, Restaurants &amp; Fleet Teams
        </h3>
      </div>

      <div className="relative w-full flex flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:35s]">
          {verifiedReviews.map((review) => (
            <div
              key={review.id}
              className="mx-3 p-4 rounded-2xl bg-[var(--toggle-active)] border border-[var(--track-beige)] hover:border-[var(--ink)] transition-colors flex flex-col justify-between w-72 sm:w-80 shrink-0"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating ? "text-[var(--accent-green)] fill-[var(--accent-green)]" : "text-[var(--track-beige)]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-cream)] border border-[var(--track-beige)] text-[var(--ink)] font-semibold">
                    {review.product}
                  </span>
                </div>

                <p className="text-sm font-serif text-[var(--ink)] leading-snug line-clamp-2 italic">
                  &ldquo;{review.title}&rdquo;
                </p>
              </div>

              <div className="pt-3 mt-2 border-t border-[var(--ink)]/5 flex items-center justify-between text-[11px]">
                <div className="truncate pr-2">
                  <span className="font-bold text-[var(--ink)] block truncate">{review.business}</span>
                  <span className="text-[var(--text-muted)] text-[10px] truncate block">{review.city}</span>
                </div>
                <div className="flex items-center gap-1 text-[var(--accent-green)] font-medium shrink-0 text-[10px]">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </Marquee>

        {/* Gradient fade on edges for smooth visual cutoff */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[var(--bg-cream)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[var(--bg-cream)] to-transparent" />
      </div>
    </section>
  );
}
