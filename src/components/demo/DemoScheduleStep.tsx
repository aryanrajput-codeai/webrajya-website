import React from "react";
import { Calendar, Clock, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DemoScheduleStepProps {
  preferredDate: string;
  preferredTime: string;
  errors: Record<string, string>;
  onChangeField: (field: string, value: string) => void;
}

export function DemoScheduleStep({
  preferredDate,
  preferredTime,
  errors,
  onChangeField
}: DemoScheduleStepProps) {
  const todayStr = new Date().toISOString().split("T")[0];

  const timeOptions = [
    "Morning (10:00 AM – 1:00 PM IST)",
    "Afternoon (2:00 PM – 5:00 PM IST)",
    "Evening (5:00 PM – 7:00 PM IST)"
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="space-y-1">
        <span className="text-xs font-mono text-[var(--accent-green)] font-bold block">
          STEP 04 OF 04
        </span>
        <h2 className="text-2xl font-medium text-[var(--ink)]">
          Preferred Demo Schedule
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          We&apos;ll use your preference when arranging the demo walkthrough.
        </p>
      </div>

      <div className="space-y-5">
        {/* Preferred Date Input */}
        <div className="space-y-1.5">
          <Label htmlFor="preferredDate-input" className="text-xs font-mono text-[var(--ink)] font-bold flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Preferred Demo Date *
          </Label>
          <Input
            id="preferredDate-input"
            type="date"
            min={todayStr}
            value={preferredDate}
            onChange={(e) => onChangeField("preferredDate", e.target.value)}
            aria-invalid={!!errors.preferredDate}
            aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
            className={`h-11 rounded-xl bg-[var(--bg-cream)] font-mono ${
              errors.preferredDate ? "border-[var(--ink)] bg-[var(--accent-lavender)]/60" : "border-[var(--ink)]/15"
            }`}
          />
          {errors.preferredDate && (
            <p id="preferredDate-error" className="text-xs font-mono text-[var(--accent-green)]">
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Preferred Time Window */}
        <div className="space-y-2">
          <Label className="text-xs font-mono text-[var(--ink)] font-bold flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[var(--accent-green)]" /> Preferred Time Window *
          </Label>
          <div className="space-y-2">
            {timeOptions.map((time) => {
              const isSelected = preferredTime === time;
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => onChangeField("preferredTime", time)}
                  className={`w-full p-3.5 rounded-xl border text-xs font-mono flex items-center justify-between transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)] ${
                    isSelected
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--accent-green)] font-bold shadow-sm"
                      : "bg-[var(--bg-cream)] border-[var(--ink)]/10 text-[var(--ink)] hover:border-[var(--accent-green)]/40 hover:bg-[var(--toggle-active)]"
                  }`}
                >
                  <span>{time}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)] shrink-0" />}
                </button>
              );
            })}
          </div>
          {errors.preferredTime && (
            <p id="preferredTime-error" className="text-xs font-mono text-[var(--accent-green)] pt-1">
              {errors.preferredTime}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
