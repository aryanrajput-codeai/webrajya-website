"use client";

import React, { useState, useEffect } from "react";
import { Keyboard, Printer, Zap, Command, CornerDownLeft, Sparkles, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HotkeyItem {
  key: string;
  macKey: string;
  action: string;
  scope: string;
  description: string;
  simulatedMessage: string;
}

const HOTKEYS: HotkeyItem[] = [
  {
    key: "S",
    macKey: "S",
    action: "Focus Search Input",
    scope: "Cashier Terminal",
    description: "Sub-millisecond item filter without clicking",
    simulatedMessage: "Search input focused. Type 'Butter Naan'...",
  },
  {
    key: "K",
    macKey: "K",
    action: "Dispatch KOT",
    scope: "Cashier Terminal",
    description: "Sends kitchen ticket straight to thermal printer",
    simulatedMessage: "🍳 KOT #104 dispatched to Kitchen Printer 1!",
  },
  {
    key: "B",
    macKey: "B",
    action: "Open Billing Modal",
    scope: "Cashier Terminal",
    description: "Launches payment & invoice modal in 0.1s",
    simulatedMessage: "💳 Billing modal opened (Total: ₹780.00)",
  },
  {
    key: "P",
    macKey: "P",
    action: "Settle & Print Receipt",
    scope: "Billing Modal",
    description: "Confirms payment & prints tax invoice",
    simulatedMessage: "🖨️ Payment settled via UPI & Receipt Printed!",
  },
  {
    key: "Space",
    macKey: "Space",
    action: "Quick Cash Settlement",
    scope: "Billing Modal",
    description: "One-touch exact cash bill completion",
    simulatedMessage: "💵 Exact Cash ₹1,000 received. Change: ₹220.00",
  },
  {
    key: "T",
    macKey: "⌘T",
    action: "Quick Table Jump Modal",
    scope: "Floor Plan",
    description: "Jump to any table in 0.2s by typing number",
    simulatedMessage: "🪑 Table Jump opened! Navigating to Table 14...",
  },
  {
    key: "Alt + 1..4",
    macKey: "⌘ 1..4",
    action: "Switch Module Tabs",
    scope: "Navigation",
    description: "Instantly switch between Menu, Tables, Payments, Settings",
    simulatedMessage: "Switched to Floor Plan & Tables view.",
  },
  {
    key: "+ / - / X",
    macKey: "+ / - / X",
    action: "Cart Item Controls",
    scope: "Cart Engine",
    description: "Increase, decrease or remove selected items",
    simulatedMessage: "🛒 Paneer Butter Masala qty set to 2 (+1)",
  },
  {
    key: "Esc",
    macKey: "Esc",
    action: "Cancel / Clear Cart",
    scope: "Global",
    description: "Close modals, dismiss notifications, or reset cart",
    simulatedMessage: "❌ Modal closed & selection reset",
  },
];

export function HotkeyCheatSheetSection() {
  const [activeHotkey, setActiveHotkey] = useState<HotkeyItem>(HOTKEYS[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (["INPUT", "TEXTAREA"].includes((document.activeElement as HTMLElement)?.tagName)) {
        return;
      }

      const keyUpper = e.key.toUpperCase();
      const matched = HOTKEYS.find(
        (h) => h.key.toUpperCase() === keyUpper || (keyUpper === " " && h.key === "Space")
      );
      if (matched) {
        setActiveHotkey(matched);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handlePrintSheet = () => {
    window.print();
  };

  return (
    <section id="pos-hotkeys" className="py-20 md:py-28 bg-[var(--bg-cream)] text-[var(--ink)] relative overflow-hidden font-sans border-t border-[var(--ink)]/10">
      {/* Glow Effects */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-[var(--ink)]">
            Why Click When You Can Type? <br />
            <span className="text-[var(--accent-green)]">Master WebRajya Hotkeys.</span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto">
            100% keyboard-driven architecture using physical key codes (`event.code`). Native support for Apple Command (⌘) and PC Alt keybindings.
          </p>
        </div>

        {/* Live Simulator & Cheat Sheet Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Col: Interactive Keybinding Matrix */}
          <div className="lg:col-span-7 bg-[var(--toggle-active)] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-5 border border-[var(--ink)]/10 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--ink)]/10">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] font-semibold">
                <Keyboard className="w-4 h-4 text-[var(--accent-green)] shrink-0" />
                <span>Tap any key card or press it on physical keyboard</span>
              </div>
              <span className="text-[10px] font-mono bg-[var(--accent-green)]/15 text-[var(--accent-green)] px-2 py-0.5 rounded border border-[var(--accent-green)]/30 font-bold self-start sm:self-auto">
                Mac &amp; Windows Ready
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {HOTKEYS.map((item) => {
                const isActive = activeHotkey.key === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveHotkey(item)}
                    className={`text-left p-4 rounded-2xl border transition-colors duration-200 group cursor-pointer ${
                      isActive
                        ? "bg-[var(--accent-green)] border-[var(--ink)] text-[var(--toggle-active)] shadow-sm"
                        : "bg-[var(--bg-cream)] border-[var(--track-beige)] text-[var(--ink)] hover:border-[var(--ink)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-sm border font-mono ${
                            isActive
                              ? "bg-[var(--toggle-active)] text-[var(--ink)] border-[var(--track-beige)] shadow-xs"
                              : "bg-[var(--toggle-active)] text-[var(--ink)] border-[var(--track-beige)]"
                          }`}
                        >
                          {item.key}
                        </span>
                        <span className={`text-[10px] font-sans ${isActive ? "text-[var(--toggle-active)]/80" : "text-[var(--text-muted)]"}`}>({item.macKey})</span>
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          isActive ? "bg-[var(--toggle-active)]/15 text-[var(--toggle-active)]" : "bg-[var(--track-beige)] text-[var(--text-muted)]"
                        }`}
                      >
                        {item.scope}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="font-semibold text-sm leading-tight">{item.action}</div>
                      <div className={`text-xs mt-1 ${isActive ? "text-[var(--toggle-active)]/85" : "text-[var(--text-muted)]"}`}>
                        {item.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Printable Action CTA */}
            <div className="pt-4 border-t border-[var(--track-beige)] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[var(--text-muted)]">
                Want to place a hotkey reference sheet next to your cashier counter?
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrintSheet}
                icon={<Printer className="w-3.5 h-3.5" />}
              >
                Print Cashier Cheatsheet
              </Button>
            </div>
          </div>

          {/* Right Col: Live Cashier Execution Terminal Simulator */}
          <div className="lg:col-span-5 bg-[var(--accent-green)] border border-[var(--track-beige)]/20 rounded-3xl p-5 sm:p-8 space-y-6 shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--toggle-active)]/15 flex-wrap">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-lavender)] inline-block shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--toggle-active)]/40 inline-block shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--toggle-active)]/20 inline-block shrink-0" />
                <span className="text-xs font-mono text-[var(--toggle-active)]/80 ml-1.5 truncate">cashier_terminal_simulator.sh</span>
              </div>
              <span className="text-xs font-mono text-[var(--accent-lavender)] flex items-center gap-1 shrink-0">
                <Sparkles className="w-3.5 h-3.5" /> 0-Lag Engine
              </span>
            </div>

            {/* Terminal Active State Card */}
            <div className="space-y-4 font-mono">
              <div className="text-xs text-[var(--toggle-active)]/75">CURRENTLY TRIGGERED HOTKEY:</div>
              <div className="p-4 rounded-2xl bg-[var(--toggle-active)]/10 border border-[var(--toggle-active)]/15 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-2xl font-medium text-[var(--accent-lavender)]">{activeHotkey.key}</div>
                  <div className="text-sm font-semibold text-[var(--toggle-active)] mt-0.5">{activeHotkey.action}</div>
                </div>
                <div className="text-right text-xs text-[var(--toggle-active)]/80 shrink-0">
                  <div>Scope: <span className="text-[var(--toggle-active)] font-semibold">{activeHotkey.scope}</span></div>
                  <div>Latency: <span className="text-[var(--accent-lavender)] font-bold tabular-nums">&lt; 1ms</span></div>
                </div>
              </div>

              {/* Console log output */}
              <div className="bg-[var(--ink)]/50 rounded-2xl p-4 border border-[var(--toggle-active)]/10 space-y-2 text-xs font-mono">
                <div className="text-[var(--accent-lavender)] flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 shrink-0" /> <span>physical_key_event: {activeHotkey.key} (event.code)</span>
                </div>
                <div className="text-[var(--toggle-active)]/90 pl-4 border-l border-[var(--toggle-active)]/25 py-1">
                  {activeHotkey.simulatedMessage}
                </div>
                <div className="text-[var(--toggle-active)]/70 pt-2 flex items-center justify-between gap-2 text-[11px]">
                  <span>Status: Executed in 0.002s</span>
                  <span className="text-[var(--accent-lavender)] font-semibold">No Mouse Required</span>
                </div>
              </div>
            </div>

            {/* Quick Benefits Bullet List */}
            <div className="space-y-3 pt-2 text-xs text-[var(--toggle-active)]/85 font-sans">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-lavender)] mt-1.5 shrink-0" />
                <span><strong className="text-[var(--toggle-active)]">Sub-3s Order Settlement:</strong> Cashiers complete 300+ orders during peak rush without touching the mouse.</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] mt-1.5 shrink-0" />
                <span><strong className="text-[var(--toggle-active)]">Mac & PC Keyboard Layouts:</strong> Automatic detection for Command (⌘) and Alt keys.</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] mt-1.5 shrink-0" />
                <span><strong className="text-[var(--toggle-active)]">Instant Staff Onboarding:</strong> New hires learn full keyboard shortcuts in under 5 minutes.</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <Button href="/demo" variant="cta" className="w-full justify-center text-sm" icon={<ArrowRight className="w-4 h-4" />}>
                Test Live POS Terminal Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
