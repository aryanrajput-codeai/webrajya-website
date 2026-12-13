import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface DemoErrorProps {
  message?: string;
  onRetry: () => void;
}

export function DemoError({
  message = "Something went wrong while sending your request.",
  onRetry
}: DemoErrorProps) {
  return (
    <div className="p-4 rounded-2xl bg-[var(--accent-green)]/10 border border-[var(--ink)]/30 text-[var(--accent-green)] text-xs font-mono space-y-3">
      <div className="flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-green)]" />
        <div className="space-y-1">
          <p className="font-bold text-sm text-[var(--accent-green)]">{message}</p>
          <p className="text-xs text-[var(--accent-green)] font-sans">
            Please try again. Your entered form details have been kept intact.
          </p>
        </div>
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={onRetry}
          className="px-3.5 py-1.5 rounded-xl bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] font-mono font-bold flex items-center gap-1.5 transition-colors text-xs cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Try Again
        </button>
      </div>
    </div>
  );
}
