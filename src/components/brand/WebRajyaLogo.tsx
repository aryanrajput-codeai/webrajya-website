"use client";

import React from "react";
import Image from "next/image";

interface WebRajyaLogoProps {
  size?: number; // size in pixels for icon width/height
  showText?: boolean;
  className?: string;
  lightText?: boolean;
  whiteContainer?: boolean; // wraps emblem + text in a crisp white pill bar
}

export function WebRajyaLogo({
  size = 40,
  showText = true,
  className = "",
  lightText = false,
  whiteContainer = false,
}: WebRajyaLogoProps) {
  const content = (
    <div className="flex items-center gap-3">
      {/* WR Emblem Icon in crisp white box for 100% visibility */}
      <div
        className="relative flex items-center justify-center shrink-0 bg-[var(--toggle-active)] p-1 rounded-xl border border-[var(--ink)]/10 shadow-xs transition-transform duration-300"
        style={{ width: size, height: size }}
      >
        <Image
          src="/webrajya-logo.svg"
          alt="WebRajya Logo Emblem"
          width={size}
          height={size}
          className="w-full h-full object-contain"
          priority
        />
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <span
            className={`font-sans font-medium tracking-tight leading-none ${
              whiteContainer || !lightText ? "text-[var(--ink)]" : "text-[var(--toggle-active)]"
            } group-hover:text-[var(--accent-green)] transition-colors`}
            style={{ fontSize: `${Math.max(16, size * 0.45)}px` }}
          >
            WEBRAJYA
          </span>
          <span
            className={`font-medium mt-0.5 ${
              whiteContainer || !lightText ? "text-[var(--text-muted)]" : "text-[var(--bg-cream)]/70"
            }`}
            style={{ fontSize: `${Math.max(9, size * 0.22)}px` }}
          >
            Business Tech
          </span>
        </div>
      )}
    </div>
  );

  if (whiteContainer) {
    return (
      <div className={`inline-flex items-center bg-[var(--toggle-active)] px-3.5 py-2 rounded-2xl border border-[var(--ink)]/10 shadow-md ${className}`}>
        {content}
      </div>
    );
  }

  return <div className={className}>{content}</div>;
}
