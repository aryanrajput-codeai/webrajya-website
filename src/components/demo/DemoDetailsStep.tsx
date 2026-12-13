import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DemoDetailsStepProps {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  message?: string;
  errors: Record<string, string>;
  onChangeField: (field: string, value: string) => void;
}

export function DemoDetailsStep({
  fullName,
  businessName,
  phone,
  email,
  message,
  errors,
  onChangeField
}: DemoDetailsStepProps) {
  return (
    <div className="space-y-6 font-sans">
      <div className="space-y-1">
        <span className="text-xs font-mono text-[var(--accent-green)] font-bold block">
          STEP 03 OF 04
        </span>
        <h2 className="text-2xl font-medium text-[var(--ink)]">
          Your Contact Details
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Enter your contact information so our team can coordinate your walkthrough.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <Label htmlFor="fullName-input" className="text-xs font-mono text-[var(--ink)] font-bold">
              Full Name *
            </Label>
            <Input
              id="fullName-input"
              type="text"
              value={fullName}
              onChange={(e) => onChangeField("fullName", e.target.value)}
              placeholder="e.g. Rajesh Patel"
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={`h-11 rounded-xl bg-[var(--bg-cream)] border ${
                errors.fullName ? "border-[var(--ink)] bg-[var(--accent-lavender)]/60" : "border-[var(--ink)]/15"
              }`}
            />
            {errors.fullName && (
              <p id="fullName-error" className="text-xs font-mono text-[var(--accent-green)]">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Business Name */}
          <div className="space-y-1.5">
            <Label htmlFor="businessName-input" className="text-xs font-mono text-[var(--ink)] font-bold">
              Business Name *
            </Label>
            <Input
              id="businessName-input"
              type="text"
              value={businessName}
              onChange={(e) => onChangeField("businessName", e.target.value)}
              placeholder="e.g. Om Sai Mart"
              aria-invalid={!!errors.businessName}
              aria-describedby={errors.businessName ? "businessName-error" : undefined}
              className={`h-11 rounded-xl bg-[var(--bg-cream)] border ${
                errors.businessName ? "border-[var(--ink)] bg-[var(--accent-lavender)]/60" : "border-[var(--ink)]/15"
              }`}
            />
            {errors.businessName && (
              <p id="businessName-error" className="text-xs font-mono text-[var(--accent-green)]">
                {errors.businessName}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Phone Number */}
          <div className="space-y-1.5">
            <Label htmlFor="phone-input" className="text-xs font-mono text-[var(--ink)] font-bold">
              Phone Number (WhatsApp) *
            </Label>
            <Input
              id="phone-input"
              type="tel"
              value={phone}
              onChange={(e) => onChangeField("phone", e.target.value)}
              placeholder="+91 98765 43210"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={`h-11 rounded-xl bg-[var(--bg-cream)] border ${
                errors.phone ? "border-[var(--ink)] bg-[var(--accent-lavender)]/60" : "border-[var(--ink)]/15"
              }`}
            />
            {errors.phone && (
              <p id="phone-error" className="text-xs font-mono text-[var(--accent-green)]">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <Label htmlFor="email-input" className="text-xs font-mono text-[var(--ink)] font-bold">
              Email Address *
            </Label>
            <Input
              id="email-input"
              type="email"
              value={email}
              onChange={(e) => onChangeField("email", e.target.value)}
              placeholder="rajesh@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`h-11 rounded-xl bg-[var(--bg-cream)] border ${
                errors.email ? "border-[var(--ink)] bg-[var(--accent-lavender)]/60" : "border-[var(--ink)]/15"
              }`}
            />
            {errors.email && (
              <p id="email-error" className="text-xs font-mono text-[var(--accent-green)]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Optional Notes */}
        <div className="space-y-1.5">
          <Label htmlFor="notes-input" className="text-xs font-mono text-[var(--ink)] font-bold">
            Operational Requirements or Questions (Optional)
          </Label>
          <textarea
            id="notes-input"
            rows={3}
            value={message || ""}
            onChange={(e) => onChangeField("message", e.target.value)}
            placeholder="Tell us about your counter setup, number of billing lanes, or printer models..."
            className="w-full bg-[var(--bg-cream)] border border-[var(--ink)]/15 rounded-xl px-4 py-2.5 text-[var(--ink)] text-sm focus:outline-none focus:border-[var(--accent-green)] focus:ring-2 focus:ring-[var(--accent-green)]/20 resize-none transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
