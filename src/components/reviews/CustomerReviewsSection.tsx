"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Star,
  CheckCircle2,
  ThumbsUp,
  MessageSquarePlus,
  Building2,
  MapPin,
  Sparkles,
  Filter,
  QrCode,
} from "lucide-react";
import { FadeIn, BentoCard } from "@/components/ui/motion";
import { INITIAL_REVIEWS, ReviewItem } from "@/data/reviews";
import { WriteReviewModal } from "@/components/reviews/WriteReviewModal";
import { ReviewQrModal } from "@/components/reviews/ReviewQrModal";

export function CustomerReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [selectedProduct, setSelectedProduct] = useState<string>("All");
  const [onlyFiveStars, setOnlyFiveStars] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [helpfulLiked, setHelpfulLiked] = useState<Record<string, boolean>>({});
  const [justSubmittedId, setJustSubmittedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Load reviews from API and LocalStorage on mount
  useEffect(() => {
    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews");
        const data = await res.json();
        if (data.success && Array.isArray(data.reviews) && data.reviews.length > 0) {
          // Merge with any local reviews
          const localStored = localStorage.getItem("webrajya_user_reviews");
          if (localStored) {
            try {
              const localList: ReviewItem[] = JSON.parse(localStored);
              // deduplicate by id
              const merged = [...localList, ...data.reviews];
              const unique = Array.from(
                new Map(merged.map((item) => [item.id, item])).values()
              );
              setReviews(unique);
              return;
            } catch {
              // ignore
            }
          }
          setReviews(data.reviews);
        }
      } catch {
        // Fallback to local storage if API is slow or offline
        const localStored = localStorage.getItem("webrajya_user_reviews");
        if (localStored) {
          try {
            const localList: ReviewItem[] = JSON.parse(localStored);
            setReviews([...localList, ...INITIAL_REVIEWS]);
          } catch {
            // ignore
          }
        }
      }
    }
    loadReviews();

    // Auto-open review modal if customer scanned QR or visited via review link
    if (typeof window !== "undefined") {
      const search = window.location.search;
      const hash = window.location.hash;
      if (
        search.includes("action=write") ||
        search.includes("write=true") ||
        search.includes("review=true") ||
        hash.includes("action=write") ||
        hash.includes("write=true")
      ) {
        setIsModalOpen(true);
        const section = document.getElementById("reviews");
        if (section) {
          setTimeout(() => {
            section.scrollIntoView({ behavior: "smooth" });
          }, 200);
        }
      }
    }
  }, []);

  const handleReviewSubmitted = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev.filter((r) => r.id !== newReview.id)]);
    setJustSubmittedId(newReview.id);
    setSelectedProduct("All");
    setOnlyFiveStars(false);
  };

  const handleHelpfulClick = (id: string) => {
    if (helpfulLiked[id]) return;

    setHelpfulLiked((prev) => ({ ...prev, [id]: true }));
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r
      )
    );
  };

  // Filter reviews
  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (selectedProduct !== "All" && r.product !== selectedProduct) {
        return false;
      }
      if (onlyFiveStars && r.rating < 5) {
        return false;
      }
      return true;
    });
  }, [reviews, selectedProduct, onlyFiveStars]);

  // Dynamic rating metrics calculations from actual review items
  const totalReviewsCount = reviews.length;
  const starCounts = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length,
  };

  const avgRating =
    totalReviewsCount > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviewsCount
        ).toFixed(1)
      : "5.0";

  const starPercentages = {
    5: totalReviewsCount > 0 ? Math.min(100, Math.round((starCounts[5] / totalReviewsCount) * 100)) : 0,
    4: totalReviewsCount > 0 ? Math.min(100, Math.round((starCounts[4] / totalReviewsCount) * 100)) : 0,
    3: totalReviewsCount > 0 ? Math.min(100, Math.round((starCounts[3] / totalReviewsCount) * 100)) : 0,
    2: totalReviewsCount > 0 ? Math.min(100, Math.round((starCounts[2] / totalReviewsCount) * 100)) : 0,
    1: totalReviewsCount > 0 ? Math.min(100, Math.round((starCounts[1] / totalReviewsCount) * 100)) : 0,
  };

  const positiveReviewsCount = reviews.filter((r) => r.rating >= 4).length;
  const positiveRecommendationRate =
    totalReviewsCount > 0
      ? Math.round((positiveReviewsCount / totalReviewsCount) * 100)
      : 100;

  return (
    <section id="reviews" className="py-24 bg-[var(--bg-cream)] text-[var(--ink)] relative overflow-hidden border-t border-[var(--ink)]/10">
      {/* Background Glow Accents */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* SECTION HEADER */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-[var(--ink)] leading-tight">
              Verified Feedback from Everyday Store Owners
            </h2>

            <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Real store owners, restaurateurs, and fleet managers sharing their daily billing speed, inventory control, and operational impact.
            </p>
          </div>
        </FadeIn>

        {/* OVERALL RATING SCORECARD & WRITE REVIEW CTA */}
        <FadeIn direction="up" delay={0.1}>
          <BentoCard glow className="bg-[var(--toggle-active)] rounded-3xl border border-[var(--ink)]/10 p-6 sm:p-10 shadow-lg shadow-[var(--ink)]/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Big Score Summary */}
            <div className="lg:col-span-4 text-center lg:text-left space-y-3 lg:border-r border-[var(--ink)]/10 lg:pr-8">
              <div className="flex items-baseline justify-center lg:justify-start gap-2">
                <span className="text-5xl sm:text-6xl font-medium text-[var(--ink)]">{avgRating}</span>
                <span className="text-xl sm:text-2xl font-bold text-[var(--text-muted)]">/ 5.0</span>
              </div>

            <div className="flex items-center justify-center lg:justify-start gap-1 text-[var(--accent-green)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Based on <span className="font-bold text-[var(--ink)]">{totalReviewsCount} verified reviews</span> across retail, dining &amp; automotive sectors.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-lavender)] text-[var(--accent-green)] border border-[var(--track-beige)] text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> {positiveRecommendationRate}% Positive Recommendation
              </span>
            </div>
          </div>

          {/* Rating Breakdown Bars */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="flex items-center gap-3 text-xs">
              <span className="w-12 font-mono font-semibold text-[var(--ink)]">5 Star</span>
              <div className="flex-1 h-2.5 bg-[var(--bg-cream)] rounded-full overflow-hidden border border-[var(--ink)]/5">
                <div
                  className="h-full bg-[var(--accent-green)] rounded-full"
                  style={{ width: `${starPercentages[5]}%` }}
                />
              </div>
              <span className="w-10 text-right font-mono text-[var(--text-muted)]">{starPercentages[5]}%</span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="w-12 font-mono font-semibold text-[var(--ink)]">4 Star</span>
              <div className="flex-1 h-2.5 bg-[var(--bg-cream)] rounded-full overflow-hidden border border-[var(--ink)]/5">
                <div
                  className="h-full bg-[var(--accent-green)] rounded-full"
                  style={{ width: `${starPercentages[4]}%` }}
                />
              </div>
              <span className="w-10 text-right font-mono text-[var(--text-muted)]">{starPercentages[4]}%</span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="w-12 font-mono font-semibold text-[var(--ink)]">3 Star</span>
              <div className="flex-1 h-2.5 bg-[var(--bg-cream)] rounded-full overflow-hidden border border-[var(--ink)]/5">
                <div className="h-full bg-[var(--accent-lavender)] rounded-full" style={{ width: `${starPercentages[3]}%` }} />
              </div>
              <span className="w-10 text-right font-mono text-[var(--text-muted)]">{starPercentages[3]}%</span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="w-12 font-mono font-semibold text-[var(--ink)]">2 Star</span>
              <div className="flex-1 h-2.5 bg-[var(--bg-cream)] rounded-full overflow-hidden border border-[var(--ink)]/5">
                <div className="h-full bg-[var(--track-beige)] rounded-full" style={{ width: `${starPercentages[2]}%` }} />
              </div>
              <span className="w-10 text-right font-mono text-[var(--text-muted)]">{starPercentages[2]}%</span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="w-12 font-mono font-semibold text-[var(--ink)]">1 Star</span>
              <div className="flex-1 h-2.5 bg-[var(--bg-cream)] rounded-full overflow-hidden border border-[var(--ink)]/5">
                <div className="h-full bg-[var(--track-beige)] rounded-full" style={{ width: `${starPercentages[1]}%` }} />
              </div>
              <span className="w-10 text-right font-mono text-[var(--text-muted)]">{starPercentages[1]}%</span>
            </div>
          </div>

          {/* Write A Review & Show QR Triggers */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center text-center space-y-3 lg:border-l border-[var(--ink)]/10 lg:pl-8 pt-4 lg:pt-0">
            <p className="text-xs text-[var(--text-muted)]">
              Are you using WebRajya in your daily business?
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-colors duration-200 cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4 text-[var(--accent-green)]" />
                <span>Write a Review</span>
              </button>

              <button
                type="button"
                onClick={() => setIsQrModalOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[var(--bg-cream)] hover:bg-[var(--toggle-active)] text-[var(--ink)] border border-[var(--ink)]/15 hover:border-[var(--accent-green)] text-xs sm:text-sm font-bold shadow-sm transition-colors duration-200 cursor-pointer group"
              >
                <QrCode className="w-4 h-4 text-[var(--accent-green)] transition-transform" />
                <span>Show Customer QR</span>
              </button>
            </div>
            <span className="text-[11px] text-[var(--text-muted)]/80 font-mono">
              Scan from phone or print standee
            </span>
          </div>
        </BentoCard>
      </FadeIn>

        {/* JUST SUBMITTED NOTIFICATION BANNER */}
        {justSubmittedId && (
          <div className="p-4 rounded-2xl bg-[var(--accent-green)]/10 border border-[var(--ink)]/30 text-[var(--accent-green)] flex items-center justify-between gap-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--accent-green)] shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                <strong>Thank you!</strong> Your review has been added and is displayed at the top of the list below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setJustSubmittedId(null)}
              className="text-xs font-semibold text-[var(--accent-green)] hover:text-[var(--accent-green)] underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {/* Product Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-[var(--text-muted)] flex items-center gap-1.5 mr-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>

            {["All", "WebRajya Invoice", "WebRajya POS", "MyGarage"].map((p) => {
              const count =
                p === "All"
                  ? reviews.length
                  : reviews.filter((r) => r.product === p).length;
              const isSelected = selectedProduct === p;

              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedProduct(p)}
                  className={`relative text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer z-10 ${
                    isSelected
                      ? "text-[var(--toggle-active)]"
                      : "text-[var(--text-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeReviewProductPill"
                      className="absolute inset-0 bg-[var(--accent-green)] rounded-xl shadow-xs -z-10"
                      transition={{ type: "spring", stiffness: 450, damping: 30 }}
                    />
                  )}
                  {!isSelected && (
                    <span className="absolute inset-0 bg-[var(--toggle-active)] border border-[var(--ink)]/10 rounded-xl -z-20 hover:border-[var(--ink)]/30" />
                  )}
                  {p} ({count})
                </button>
              );
            })}
          </div>

          {/* 5-Star Only Toggle */}
          <button
            type="button"
            onClick={() => setOnlyFiveStars(!onlyFiveStars)}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded-xl border transition-colors flex items-center gap-1.5 cursor-pointer ${
              onlyFiveStars
                ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--ink)]"
                : "bg-[var(--toggle-active)] text-[var(--text-muted)] border-[var(--ink)]/10 hover:border-[var(--ink)]"
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyFiveStars ? "fill-[var(--toggle-active)]" : "fill-[var(--accent-green)] text-[var(--accent-green)]"}`} />
            <span>5 Stars Only</span>
          </button>
        </div>

        {/* REVIEWS GRID */}
        {filteredReviews.length === 0 ? (
          <div className="text-center py-16 bg-[var(--toggle-active)] rounded-3xl border border-[var(--ink)]/10 space-y-3">
            <p className="text-base text-[var(--text-muted)]">No reviews match this filter.</p>
            <button
              onClick={() => {
                setSelectedProduct("All");
                setOnlyFiveStars(false);
              }}
              className="text-xs font-bold text-[var(--accent-green)] underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredReviews.slice(0, visibleCount).map((review) => {
                const isJustAdded = review.id === justSubmittedId;
                const hasLiked = helpfulLiked[review.id];

                return (
                  <motion.div
                    key={review.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className={`bg-[var(--toggle-active)] rounded-3xl p-6 border transition-shadow duration-300 flex flex-col justify-between space-y-5 hover:-translate-y-1 hover:shadow-xl ${
                      isJustAdded
                        ? "border-[var(--ink)] shadow-emerald-500/10 ring-2 ring-[var(--ink)]/20"
                        : "border-[var(--ink)]/10 hover:border-[var(--accent-green)]/40 shadow-sm"
                    }`}
                  >
                  {/* Top Row: User & Verification */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      {/* Avatar initials with gradient */}
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${review.avatarColor || "from-[var(--accent-green)] to-[var(--accent-green)]"} text-[var(--toggle-active)] font-bold text-sm flex items-center justify-center shadow-sm shrink-0`}
                      >
                        {review.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-sm text-[var(--ink)] leading-tight">
                            {review.name}
                          </h4>
                          {review.verified && (
                            <span
                              title="Verified Business User"
                              className="inline-flex text-[var(--accent-green)]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 fill-[var(--accent-green)]" />
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] pt-0.5">
                          <Building2 className="w-3 h-3 text-[var(--text-muted)]/70 shrink-0" />
                          <span className="truncate max-w-[220px]" title={review.business}>
                            {review.business}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]/80 font-mono">
                          <MapPin className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate max-w-[220px]">{review.city}</span>
                        </div>
                      </div>
                    </div>

                    {/* Star Rating & Date */}
                    <div className="flex items-center justify-between text-xs pt-1">
                      <div className="flex items-center gap-0.5 text-[var(--accent-lavender)]">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? "fill-current" : "text-[var(--toggle-active)]"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {review.date}
                      </span>
                    </div>

                    {/* Headline Title */}
                    <h5 className="font-bold text-sm sm:text-base text-[var(--ink)] leading-snug">
                      &ldquo;{review.title}&rdquo;
                    </h5>

                    {/* Review Comment */}
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {review.comment}
                    </p>
                  </div>

                  {/* Bottom Helpful Bar */}
                  <div className="pt-3 border-t border-[var(--ink)]/10 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[var(--text-muted)] font-mono">
                      {review.role} · <span className="font-semibold text-[var(--ink)]">{review.product}</span>
                    </span>

                      <button
                        type="button"
                        onClick={() => handleHelpfulClick(review.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                          hasLiked
                            ? "bg-[var(--accent-lavender)] text-[var(--accent-green)] font-bold"
                            : "text-[var(--text-muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-cream)]"
                        }`}
                      >
                        <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? "fill-[var(--accent-green)] text-[var(--accent-green)]" : ""}`} />
                        <span>{hasLiked ? "Helpful" : "Helpful"} ({review.helpfulCount})</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Load More Button */}
        {filteredReviews.length > visibleCount && (
          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-6 py-2.5 rounded-xl border border-[var(--ink)]/20 bg-[var(--toggle-active)] hover:bg-[var(--accent-green)] hover:text-[var(--toggle-active)] text-xs sm:text-sm font-semibold transition-colors shadow-sm"
            >
              Show More Reviews ({filteredReviews.length - visibleCount} more)
            </button>
          </div>
        )}
      </div>

      {/* WRITE REVIEW MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <WriteReviewModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onReviewSubmitted={handleReviewSubmitted}
          />
        )}
      </AnimatePresence>

      {/* CUSTOMER QR STANDEE MODAL */}
      <AnimatePresence>
        {isQrModalOpen && (
          <ReviewQrModal
            isOpen={isQrModalOpen}
            onClose={() => setIsQrModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
