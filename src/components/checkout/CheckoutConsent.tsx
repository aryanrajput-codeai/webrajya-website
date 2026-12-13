"use client";

import React, { useState } from "react";
import Link from "next/link";

interface CheckoutConsentProps {
  isMonthlyAutopay?: boolean;
  onConsentChange?: (valid: boolean, data: { termsAccepted: boolean; autopayConsent: boolean }) => void;
  className?: string;
}

/**
 * Standard Checkout & Sign-Up Consent Component
 * 
 * Enforces legal compliance when PAYMENTS_ENABLED is true:
 * 1. Required unticked checkbox for Terms, Refund Policy, and Subscription Terms.
 * 2. Separate unticked checkbox for Monthly Autopay recurring payments.
 */
export function CheckoutConsent({
  isMonthlyAutopay = false,
  onConsentChange,
  className = ""
}: CheckoutConsentProps) {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [autopayConsent, setAutopayConsent] = useState(false);

  const handleTermsChange = (checked: boolean) => {
    setTermsAccepted(checked);
    const valid = checked && (!isMonthlyAutopay || autopayConsent);
    onConsentChange?.(valid, { termsAccepted: checked, autopayConsent });
  };

  const handleAutopayChange = (checked: boolean) => {
    setAutopayConsent(checked);
    const valid = termsAccepted && checked;
    onConsentChange?.(valid, { termsAccepted, autopayConsent: checked });
  };

  return (
    <div className={`space-y-3 p-4 rounded-xl border border-[var(--track-beige)] bg-[var(--bg-cream)]/70 text-xs ${className}`}>
      {/* 1. Terms, Refund & Subscription Agreement (Always Required) */}
      <div className="flex items-start gap-2.5">
        <input
          id="checkout-terms-consent"
          type="checkbox"
          checked={termsAccepted}
          onChange={(e) => handleTermsChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[var(--track-beige)] text-[var(--accent-green)] focus:ring-[var(--ink)] cursor-pointer"
          required
        />
        <label htmlFor="checkout-terms-consent" className="text-[var(--text-muted)] leading-relaxed cursor-pointer select-none">
          I have read and agree to the{" "}
          <Link href="/terms" target="_blank" className="text-[var(--accent-green)] font-semibold underline hover:text-[var(--accent-green)]">
            Terms and Conditions
          </Link>
          ,{" "}
          <Link href="/refund-policy" target="_blank" className="text-[var(--accent-green)] font-semibold underline hover:text-[var(--accent-green)]">
            Cancellation and Refund Policy
          </Link>
          , and{" "}
          <Link href="/subscription-terms" target="_blank" className="text-[var(--accent-green)] font-semibold underline hover:text-[var(--accent-green)]">
            Subscription and Auto-Renewal Terms
          </Link>
          . <span className="text-[var(--accent-green)] font-bold">*</span>
        </label>
      </div>

      {/* 2. Monthly Autopay Specific Consent (Only when Monthly plan is chosen) */}
      {isMonthlyAutopay && (
        <div className="flex items-start gap-2.5 pt-2 border-t border-[var(--track-beige)]/80">
          <input
            id="checkout-autopay-consent"
            type="checkbox"
            checked={autopayConsent}
            onChange={(e) => handleAutopayChange(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[var(--track-beige)] text-[var(--accent-green)] focus:ring-[var(--ink)] cursor-pointer"
            required
          />
          <label htmlFor="checkout-autopay-consent" className="text-[var(--text-muted)] leading-relaxed cursor-pointer select-none">
            <strong>Auto-renewal consent:</strong> I authorise recurring monthly payments for this subscription until I cancel. I understand I can cancel at any time via WhatsApp or email before the next renewal date, and reminders will be sent 7 days and 2 days before charge. <span className="text-[var(--accent-green)] font-bold">*</span>
          </label>
        </div>
      )}
    </div>
  );
}

