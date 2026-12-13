"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import QRCode from "qrcode";
import {
  X,
  QrCode,
  Download,
  Copy,
  Check,
  Printer,
  Sparkles,
  Smartphone,
  Star,
  ExternalLink,
} from "lucide-react";
import { WebRajyaLogo } from "@/components/brand/WebRajyaLogo";

interface ReviewQrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReviewQrModal({ isOpen, onClose }: ReviewQrModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [reviewUrl, setReviewUrl] = useState<string>("https://webrajya.com/review");
  const [copied, setCopied] = useState<boolean>(false);
  const standeeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Use current window origin + /review?action=write for full portability across localhost, local network IP, and prod domain
      const target = `${window.location.origin}/#reviews?action=write`;
      setReviewUrl(target);

      QRCode.toDataURL(target, {
        width: 480,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "var(--ink)",
          light: "var(--toggle-active)",
        },
      })
        .then((url) => setQrDataUrl(url))
        .catch((err) => console.error("Failed to generate QR code", err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(reviewUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--ink)]/70 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="bg-[var(--toggle-active)] rounded-3xl shadow-2xl border border-[var(--ink)]/10 w-full max-w-lg overflow-hidden relative p-6 sm:p-8 text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[var(--bg-cream)] hover:bg-[var(--accent-green)]/10 flex items-center justify-center transition-colors text-[var(--text-muted)] z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1.5 pb-5 border-b border-[var(--ink)]/10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-green)]/15 border border-[var(--accent-green)]/30 text-[var(--accent-green)] text-xs font-mono font-semibold">
            <QrCode className="w-3.5 h-3.5" /> Customer Review QR
          </div>
          <h3 className="text-2xl font-medium tracking-tight text-[var(--ink)]">
            Scan to Leave a Review
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Show this on your screen or print it for your billing counter.
          </p>
        </div>

        {/* Printable Standee Card */}
        <div className="py-6 flex justify-center">
          <div
            ref={standeeRef}
            className="w-full max-w-xs bg-gradient-to-b from-[var(--accent-green)] via-[var(--accent-green)] to-[var(--accent-green)] p-5 sm:p-6 rounded-3xl shadow-xl text-center text-[var(--toggle-active)] border border-[var(--track-beige)]/15 relative overflow-hidden"
          >
            {/* Top Amber Glow */}

            {/* Logo */}
            <div className="flex items-center justify-center mb-3">
              <WebRajyaLogo size={32} showText={true} whiteContainer={true} />
            </div>

            {/* Title & 5 Stars */}
            <h4 className="text-base font-medium tracking-tight text-[var(--toggle-active)] mb-1">
              Rate Your Experience
            </h4>

            <div className="flex items-center justify-center gap-1 text-[var(--accent-lavender)] mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            {/* Scannable QR Container */}
            <div className="bg-[var(--toggle-active)] p-3 sm:p-4 rounded-2xl shadow-inner mx-auto inline-block border-2 border-[var(--track-beige)]/20">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="Scan to review WebRajya"
                  className="w-48 h-48 sm:w-52 sm:h-52 object-contain rounded-lg"
                />
              ) : (
                <div className="w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center text-[var(--text-label)] text-xs">
                  Generating QR...
                </div>
              )}
            </div>

            {/* Scan Prompt Instruction */}
            <div className="mt-4 pt-3 border-t border-[var(--track-beige)]/10 flex items-center justify-center gap-2 text-xs font-semibold text-[var(--toggle-active)]/90">
              <Smartphone className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
              <span>Point any phone camera to scan</span>
            </div>

            <p className="text-[10px] text-[var(--toggle-active)]/60 font-mono mt-1">
              Takes 30 seconds • Directly opens review form
            </p>
          </div>
        </div>

        {/* Link Bar */}
        <div className="bg-[var(--bg-cream)] rounded-2xl p-3 border border-[var(--ink)]/10 flex items-center justify-between gap-2 mb-5">
          <div className="truncate text-xs font-mono text-[var(--text-muted)] select-all pl-1">
            {reviewUrl}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--ink)]/15 hover:border-[var(--ink)] text-xs font-bold text-[var(--ink)] shrink-0 transition-colors cursor-pointer shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--accent-green)]" />
                <span className="text-[var(--accent-green)]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>

        {/* Action Buttons: Download & Print */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {qrDataUrl ? (
            <a
              href={qrDataUrl}
              download="webrajya-review-qr.png"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] text-xs sm:text-sm font-bold shadow-md transition-colors text-center"
            >
              <Download className="w-4 h-4 text-[var(--accent-green)]" />
              <span>Download QR</span>
            </a>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[var(--ink)]/20 bg-[var(--toggle-active)] hover:bg-[var(--accent-green)]/5 text-[var(--ink)] text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[var(--text-muted)]" />
            <span>Print Standee</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
