import React from "react";
import { Utensils, Store, Briefcase, Truck, UserCheck, HelpCircle, CheckCircle2 } from "lucide-react";
import { BusinessTypeOption } from "@/lib/demoSubmission";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DemoBusinessStepProps {
  businessType: BusinessTypeOption | string;
  businessName: string;
  errors: Record<string, string>;
  onSelectType: (type: BusinessTypeOption | string) => void;
  onChangeName: (name: string) => void;
}

export function DemoBusinessStep({
  businessType,
  businessName,
  errors,
  onSelectType,
  onChangeName
}: DemoBusinessStepProps) {
  const options: { label: BusinessTypeOption; icon: React.ReactNode }[] = [
    { label: "Restaurant / Café", icon: <Utensils className="w-4 h-4 text-[var(--accent-green)]" /> },
    { label: "Retail / Local Business", icon: <Store className="w-4 h-4 text-[var(--accent-green)]" /> },
    { label: "Agency / Service Business", icon: <Briefcase className="w-4 h-4 text-[var(--accent-green)]" /> },
    { label: "Distributor / B2B Business", icon: <Truck className="w-4 h-4 text-[var(--accent-green)]" /> },
    { label: "Freelancer / Professional", icon: <UserCheck className="w-4 h-4 text-[var(--accent-green)]" /> },
    { label: "Other", icon: <HelpCircle className="w-4 h-4 text-[var(--ink)]" /> }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="space-y-1">
        <span className="text-xs font-mono text-[var(--accent-green)] font-bold block">
          STEP 01 OF 04
        </span>
        <h2 className="text-2xl font-medium text-[var(--ink)]">
          Tell Us About Your Business
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Select your operational business type so we can customize your demo walkthrough.
        </p>
      </div>

      {/* Business Type Selector Grid */}
      <div className="space-y-2">
        <Label className="text-xs font-mono text-[var(--ink)] font-bold block">
          Select Business Type *
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((opt) => {
            const isSelected = businessType === opt.label;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onSelectType(opt.label)}
                className={`p-3.5 rounded-2xl border text-xs font-mono font-bold flex items-center justify-between transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)] ${
                  isSelected
                    ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--accent-green)] shadow-md"
                    : "bg-[var(--bg-cream)] border-[var(--ink)]/10 text-[var(--ink)] hover:border-[var(--accent-green)]/40 hover:bg-[var(--toggle-active)]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[var(--toggle-active)]/10 shrink-0">{opt.icon}</span>
                  <span>{opt.label}</span>
                </div>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" />}
              </button>
            );
          })}
        </div>
        {errors.businessType && (
          <p id="businessType-error" className="text-xs font-mono text-[var(--accent-green)] pt-1">
            {errors.businessType}
          </p>
        )}
      </div>

      {/* Business Name Input */}
      <div className="space-y-2">
        <Label htmlFor="businessName-input" className="text-xs font-mono text-[var(--ink)] font-bold block">
          Business / Venue Name *
        </Label>
        <Input
          id="businessName-input"
          type="text"
          value={businessName}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder="e.g. Royal Feast Cafe or Acme Digital"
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
  );
}
