"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, MessageSquare } from "lucide-react";
import {
  DemoLead,
  validateDemoStep,
  processWhatsAppDemoSubmission,
  PlanInterestOption
} from "@/lib/demoSubmission";
import { trackDemoEvent } from "@/lib/analytics";
import { DemoBusinessStep } from "./DemoBusinessStep";
import { DemoProductStep } from "./DemoProductStep";
import { DemoDetailsStep } from "./DemoDetailsStep";
import { DemoScheduleStep } from "./DemoScheduleStep";
import { DemoSuccess } from "./DemoSuccess";

interface DemoFormProps {
  initialProduct?: "pos" | "invoice";
  initialPlan?: PlanInterestOption;
}

export function DemoForm({ initialProduct, initialPlan }: DemoFormProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  const [lead, setLead] = useState<DemoLead>({
    fullName: "",
    businessName: "",
    businessType: "Restaurant / Café",
    productInterest: initialProduct || "pos",
    planInterest: initialPlan || "yearly",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedWhatsAppUrl, setCompletedWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    trackDemoEvent("demo_page_view", { initialProduct, initialPlan });
  }, [initialProduct, initialPlan]);

  useEffect(() => {
    if (initialProduct && (initialProduct === "pos" || initialProduct === "invoice")) {
      setLead(prev => ({ ...prev, productInterest: initialProduct }));
    }
  }, [initialProduct]);

  useEffect(() => {
    if (initialPlan) {
      setLead(prev => ({ ...prev, planInterest: initialPlan }));
    }
  }, [initialPlan]);

  const handleNextStep = () => {
    const stepErrors = validateDemoStep(currentStep, lead);
    setErrors(stepErrors);

    if (Object.keys(stepErrors).length === 0) {
      if (currentStep === 1) {
        trackDemoEvent("demo_business_selected", {
          type: lead.businessType
        });
      } else if (currentStep === 2) {
        trackDemoEvent("demo_product_selected", {
          product: lead.productInterest,
          plan: lead.planInterest
        });
      } else if (currentStep === 3) {
        trackDemoEvent("demo_form_started");
      }

      if (currentStep < 4) {
        setCurrentStep((currentStep + 1) as any);
      }
    }
  };

  const handlePrevStep = () => {
    setErrors({});
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as any);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const stepErrors = validateDemoStep(4, lead);
    setErrors(stepErrors);

    if (Object.keys(stepErrors).length > 0) {
      return;
    }

    // Generate WhatsApp URL and attempt to launch window
    const result = processWhatsAppDemoSubmission(lead);
    setCompletedWhatsAppUrl(result.whatsappUrl);

    if (result.openedSuccessfully) {
      trackDemoEvent("demo_whatsapp_opened", {
        product: lead.productInterest,
        plan: lead.planInterest,
        businessType: lead.businessType
      });
    } else {
      trackDemoEvent("demo_whatsapp_open_failed", {
        product: lead.productInterest,
        plan: lead.planInterest,
        businessType: lead.businessType
      });
    }
  };

  if (completedWhatsAppUrl) {
    return <DemoSuccess lead={lead} whatsappUrl={completedWhatsAppUrl} />;
  }

  const stepsHeader = [
    { num: 1, label: "Business" },
    { num: 2, label: "Product" },
    { num: 3, label: "Details" },
    { num: 4, label: "Schedule" }
  ];

  return (
    <div className="p-6 sm:p-10 rounded-3xl bg-[var(--toggle-active)] border border-[var(--ink)]/10 shadow-xl space-y-8 font-sans relative">
      
      {/* Step Progress Bar */}
      <div className="space-y-3 pb-4 border-b border-[var(--ink)]/10">
        <div className="flex items-center justify-between text-xs font-mono">
          {stepsHeader.map(s => {
            const isActive = currentStep === s.num;
            const isCompleted = currentStep > s.num;
            return (
              <div key={s.num} className="flex items-center gap-1.5">
                <span
                  className={`w-6 h-6 rounded-full text-[11px] flex items-center justify-center font-bold transition-colors ${
                    isActive
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] shadow-sm"
                      : isCompleted
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)]"
                      : "bg-[var(--accent-green)]/10 text-[var(--text-muted)]"
                  }`}
                >
                  {s.num}
                </span>
                <span
                  className={`hidden sm:inline font-semibold ${
                    isActive ? "text-[var(--ink)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full h-1.5 bg-[var(--bg-cream)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent-green)] transition-colors duration-300 rounded-full"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Multi-Step Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {currentStep === 1 && (
          <DemoBusinessStep
            businessType={lead.businessType}
            businessName={lead.businessName}
            errors={errors}
            onSelectType={type => setLead(prev => ({ ...prev, businessType: type }))}
            onChangeName={name => setLead(prev => ({ ...prev, businessName: name }))}
          />
        )}

        {currentStep === 2 && (
          <DemoProductStep
            productInterest={lead.productInterest}
            planInterest={lead.planInterest}
            errors={errors}
            onSelectProduct={prod => setLead(prev => ({ ...prev, productInterest: prod }))}
            onSelectPlan={plan => setLead(prev => ({ ...prev, planInterest: plan }))}
          />
        )}

        {currentStep === 3 && (
          <DemoDetailsStep
            fullName={lead.fullName}
            businessName={lead.businessName}
            phone={lead.phone}
            email={lead.email}
            message={lead.message}
            errors={errors}
            onChangeField={(field, val) => setLead(prev => ({ ...prev, [field]: val }))}
          />
        )}

        {currentStep === 4 && (
          <DemoScheduleStep
            preferredDate={lead.preferredDate}
            preferredTime={lead.preferredTime}
            errors={errors}
            onChangeField={(field, val) => setLead(prev => ({ ...prev, [field]: val }))}
          />
        )}

        {/* Privacy Notice */}
        <div className="pt-2 text-[11px] text-[var(--text-muted)] font-mono leading-relaxed border-t border-[var(--ink)]/10">
          By continuing to WhatsApp, you agree that WebRajya may use the information you provide to respond to your demo request. View our{" "}
          <Link href="/privacy-policy" className="text-[var(--ink)] underline font-semibold hover:text-[var(--accent-green)]">
            Privacy Policy
          </Link>.
        </div>

        {/* Step Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrevStep}
              className="px-5 py-3 rounded-2xl bg-[var(--bg-cream)] border border-[var(--ink)]/10 text-[var(--ink)] text-xs font-mono font-bold hover:bg-[var(--toggle-active)] transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="px-6 py-3 rounded-2xl bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] text-xs font-mono font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)]"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="space-y-2 text-right">
              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-mono font-bold text-xs bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center gap-2 shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)] cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Continue on WhatsApp</span>
              </button>
              <p className="text-[11px] text-[var(--text-muted)] font-mono text-center sm:text-right">
                Your request will open in WhatsApp with the details filled in. Review the message and tap Send.
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
