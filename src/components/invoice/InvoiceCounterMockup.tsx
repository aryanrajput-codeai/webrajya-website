"use client";

import React, { useState } from "react";
import {
  Barcode,
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  CheckCircle2,
  Wifi,
  WifiOff,
  User,
  CreditCard,
  QrCode,
  Banknote,
  ShoppingBag
} from "lucide-react";

interface BillItem {
  id: string;
  name: string;
  code: string;
  category: string;
  qty: number;
  price: number;
  discountPct: number;
  gstPct: number;
}

const CATALOG_PRESETS: BillItem[] = [
  { id: "1", name: "Classmate Notebook 200p Softcover", code: "STN-101", category: "Stationery", qty: 2, price: 90, discountPct: 5, gstPct: 12 },
  { id: "2", name: "Reynolds 045 Ball Pen (Box of 20)", code: "PEN-204", category: "Writing", qty: 1, price: 200, discountPct: 0, gstPct: 18 },
  { id: "3", name: "Camlin Whiteboard Marker (Black)", code: "MKR-305", category: "Stationery", qty: 3, price: 35, discountPct: 0, gstPct: 18 },
  { id: "4", name: "JK Copier Paper A4 75GSM (500s)", code: "PPR-410", category: "Paper", qty: 1, price: 340, discountPct: 10, gstPct: 12 },
];

export function InvoiceCounterMockup() {
  const [items, setItems] = useState<BillItem[]>(CATALOG_PRESETS);
  const [searchQuery, setSearchQuery] = useState("");
  const [customerName] = useState("Rajesh Stores (Regular)");
  const [paymentMode, setPaymentMode] = useState<"cash" | "upi" | "card" | "khata">("cash");
  const [billPrinted, setBillPrinted] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setItems(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const newQty = Math.max(1, item.qty + delta);
            return { ...item, qty: newQty };
          }
          return item;
        })
    );
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const addItemPreset = () => {
    const newItem: BillItem = {
      id: Date.now().toString(),
      name: "Fevicol MR Squeezy 100g",
      code: "ADH-502",
      category: "Adhesives",
      qty: 1,
      price: 50,
      discountPct: 0,
      gstPct: 18
    };
    setItems(prev => [...prev, newItem]);
  };

  const handlePrint = () => {
    setBillPrinted(true);
    setTimeout(() => setBillPrinted(false), 2400);
  };

  // Calculations
  const rawSubtotal = items.reduce((acc, i) => acc + (i.price * i.qty), 0);
  const totalDiscount = items.reduce((acc, i) => acc + ((i.price * i.qty * i.discountPct) / 100), 0);
  const taxableTotal = rawSubtotal - totalDiscount;
  const totalGST = items.reduce((acc, i) => {
    const discountedPrice = (i.price * i.qty) * (1 - i.discountPct / 100);
    return acc + (discountedPrice * (i.gstPct / 100));
  }, 0);
  const grandTotal = Math.round(taxableTotal + totalGST);

  return (
    <div className="w-full rounded-3xl overflow-hidden border border-[var(--ink)]/10 bg-[var(--toggle-active)] text-[var(--ink)] shadow-2xl font-sans text-xs sm:text-sm">
      {/* Top Counter Bar */}
      <div className="bg-[var(--accent-green)] text-[var(--toggle-active)] px-4 sm:px-6 py-3 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent-green)] flex items-center justify-center font-bold text-[var(--toggle-active)] shadow-sm">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs sm:text-sm text-[var(--toggle-active)]">WebRajya Retail Counter Terminal</span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] bg-[var(--accent-green)]/20 text-[var(--accent-lavender)] font-mono border border-[var(--ink)]/30">
                Register #01 Active
              </span>
            </div>
            <span className="text-[10px] text-[var(--toggle-active)]/80 font-mono">Invoice #WR-IN-2026-0418 • Fast Billing</span>
          </div>
        </div>

        {/* Local-first status indicator toggle */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <button
            onClick={() => setIsOfflineMode(!isOfflineMode)}
            className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer border ${
              isOfflineMode
                ? "bg-[var(--accent-green)]/20 text-[var(--accent-lavender)] border-[var(--ink)]/40"
                : "bg-[var(--accent-green)]/20 text-[var(--accent-lavender)] border-[var(--ink)]/40"
            }`}
            title="Click to test Local-First simulation"
          >
            {isOfflineMode ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-[var(--accent-lavender)]" />
                <span>Offline Workflows Active</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-[var(--accent-lavender)]" />
                <span>Cloud Connected (Local First)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
        {/* Left Side: Product Search, Barcode Input & Cart (8 cols) */}
        <div className="lg:col-span-8 p-4 sm:p-6 space-y-4 border-b lg:border-b-0 lg:border-r border-[var(--track-beige)] bg-[var(--bg-cream)]">
          
          {/* Quick Search & Barcode Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-7 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search item name or code... [F2]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--track-beige)] bg-[var(--toggle-active)] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)] shadow-xs"
              />
            </div>
            
            <div className="sm:col-span-5 relative">
              <Barcode className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--accent-green)]" />
              <input
                type="text"
                readOnly
                value="8901030928192 [Ready]"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--accent-green)]/40 bg-[var(--accent-green)]/5 text-[var(--accent-green)] text-xs font-mono font-semibold focus:outline-none shadow-xs"
              />
            </div>
          </div>

          {/* Customer Selection Row */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--toggle-active)] border border-[var(--track-beige)] shadow-xs text-xs">
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              <span className="text-[var(--text-muted)]">Customer:</span>
              <span className="font-bold text-[var(--ink)]">{customerName}</span>
            </div>
            <span className="text-[11px] font-mono text-[var(--accent-green)] font-bold bg-[var(--accent-green)]/10 px-2 py-0.5 rounded">
              Khata: ₹0.00 Outstanding
            </span>
          </div>

          {/* Cart Table */}
          <div className="bg-[var(--toggle-active)] rounded-2xl border border-[var(--track-beige)] shadow-xs overflow-hidden">
            <div className="p-3 bg-[var(--track-beige)] border-b border-[var(--track-beige)] grid grid-cols-12 gap-1 text-[11px] font-mono text-[var(--text-muted)] font-semibold">
              <span className="col-span-5">Item & Code</span>
              <span className="col-span-4 sm:col-span-3 text-center">Qty</span>
              <span className="hidden sm:block sm:col-span-2 text-right">Rate</span>
              <span className="col-span-3 sm:col-span-2 text-right">Total</span>
            </div>

            <div className="divide-y divide-[var(--track-beige)] max-h-[220px] overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="p-3 grid grid-cols-12 gap-1 items-center text-xs hover:bg-[var(--bg-cream)] transition-colors">
                  <div className="col-span-5 min-w-0 pr-1">
                    <span className="font-bold text-[var(--ink)] block truncate">{item.name}</span>
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] font-mono text-[var(--text-muted)]">
                      <span>{item.code}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="sm:hidden">· ₹{item.price}</span>
                      <span>GST {item.gstPct}%</span>
                      {item.discountPct > 0 && (
                        <span className="text-[var(--accent-green)] font-bold">-{item.discountPct}%</span>
                      )}
                    </div>
                  </div>

                  <div className="col-span-4 sm:col-span-3 flex items-center justify-center gap-1 sm:gap-1.5">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-6 h-6 rounded-lg bg-[var(--track-beige)] border border-[var(--track-beige)] flex items-center justify-center text-[var(--ink)] cursor-pointer shrink-0"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-bold w-5 text-center tabular-nums">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-6 h-6 rounded-lg bg-[var(--track-beige)] border border-[var(--track-beige)] flex items-center justify-center text-[var(--ink)] cursor-pointer shrink-0"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="hidden sm:block sm:col-span-2 text-right font-mono text-[var(--text-muted)] tabular-nums">
                    ₹{item.price}
                  </div>

                  <div className="col-span-3 sm:col-span-2 text-right flex items-center justify-end gap-1.5 font-mono tabular-nums">
                    <span className="font-bold text-[var(--ink)]">
                      ₹{Math.round(item.qty * item.price * (1 - item.discountPct / 100))}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[var(--text-label)] hover:text-[var(--ink)] transition-colors cursor-pointer shrink-0"
                      title="Remove line item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick add mock item button */}
            <div className="p-2 bg-[var(--bg-cream)] border-t border-[var(--track-beige)] text-center">
              <button
                onClick={addItemPreset}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-green)] hover:text-[var(--accent-green)] cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Add Quick Stationery Item
              </button>
            </div>
          </div>

          {/* Keyboard Shortcuts Bar */}
          <div className="hidden sm:flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)] pt-1 px-1">
            <span>[F2] Search</span>
            <span>[F4] Add Discount</span>
            <span>[F8] Cash Settle</span>
            <span>[F12] Save &amp; Print</span>
          </div>

        </div>

        {/* Right Side: Totals, Payment Method & Print Action (4 cols) */}
        <div className="lg:col-span-4 p-4 sm:p-6 flex flex-col justify-between bg-[var(--toggle-active)] space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-1.5 border-b border-[var(--track-beige)] gap-2">
              <span className="text-xs font-mono text-[var(--text-muted)] font-bold">
                {showReceipt ? "80mm Thermal Receipt" : "Bill Summary"}
              </span>
              <button
                type="button"
                onClick={() => setShowReceipt((prev) => !prev)}
                className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-[var(--bg-cream)] border border-[var(--track-beige)] hover:border-[var(--ink)] text-[var(--ink)] transition-colors cursor-pointer"
              >
                {showReceipt ? "View Summary" : "Preview 80mm Receipt"}
              </button>
            </div>

            {showReceipt ? (
              <div className="p-3.5 rounded-xl bg-[var(--bg-cream)] border border-dashed border-[var(--ink)]/30 font-mono text-[11px] space-y-2 tabular-nums">
                <div className="text-center border-b border-dashed border-[var(--track-beige)] pb-2">
                  <div className="font-bold text-[var(--ink)]">WEBRAJYA RETAIL</div>
                  <div className="text-[10px] text-[var(--text-muted)]">Inv #WR-IN-2026-0418</div>
                </div>
                <div className="space-y-1">
                  {items.map((item) => {
                    const mrp = Math.round(item.price * 1.1);
                    const lineTotal = Math.round(item.qty * item.price * (1 - item.discountPct / 100));
                    return (
                      <div key={item.id} className="flex justify-between gap-2">
                        <span className="truncate text-[var(--ink)]">{item.qty}× {item.name}</span>
                        <span className="shrink-0 text-[var(--ink)]">
                          <span className="line-through text-[var(--text-label)] mr-1">₹{mrp * item.qty}</span>
                          ₹{lineTotal}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t border-dashed border-[var(--track-beige)] pt-1.5 flex justify-between font-bold text-[var(--ink)]">
                  <span>NET PAYABLE</span>
                  <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="p-2 rounded-lg bg-[var(--accent-lavender)] text-[var(--ink-on-lavender)] font-bold flex justify-between">
                  <span>YOU SAVED ON MRP</span>
                  <span>₹{Math.max(19, Math.round(rawSubtotal * 0.1 + totalDiscount)).toLocaleString("en-IN")}</span>
                </div>
              </div>
            ) : (
              /* Breakdown */
              <div className="space-y-2 text-xs font-mono tabular-nums">
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>Items Subtotal:</span>
                  <span>₹{rawSubtotal}</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-[var(--accent-green)] font-semibold">
                    <span>Discounts Applied:</span>
                    <span>-₹{Math.round(totalDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>Estimated Taxes (GST):</span>
                  <span>+₹{Math.round(totalGST)}</span>
                </div>

                {/* Grand Total Callout */}
                <div className="pt-3 pb-1 border-t-2 border-[var(--ink)] flex justify-between items-baseline">
                  <span className="font-bold text-sm text-[var(--ink)]">Net Payable</span>
                  <span className="text-3xl font-medium text-[var(--accent-green)]">
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            )}

            {/* Payment Mode Selector */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-mono text-[var(--text-muted)] font-semibold block">
                Payment Mode:
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <button
                  onClick={() => setPaymentMode("cash")}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    paymentMode === "cash"
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--ink)] shadow-xs"
                      : "bg-[var(--bg-cream)] text-[var(--text-muted)] border-[var(--track-beige)] hover:bg-[var(--track-beige)]"
                  }`}
                >
                  <Banknote className="w-3.5 h-3.5" /> Cash
                </button>
                <button
                  onClick={() => setPaymentMode("upi")}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    paymentMode === "upi"
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--ink)] shadow-xs"
                      : "bg-[var(--bg-cream)] text-[var(--text-muted)] border-[var(--track-beige)] hover:bg-[var(--track-beige)]"
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" /> UPI QR
                </button>
                <button
                  onClick={() => setPaymentMode("card")}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    paymentMode === "card"
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--ink)] shadow-xs"
                      : "bg-[var(--bg-cream)] text-[var(--text-muted)] border-[var(--track-beige)] hover:bg-[var(--track-beige)]"
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" /> Card
                </button>
                <button
                  onClick={() => setPaymentMode("khata")}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    paymentMode === "khata"
                      ? "bg-[var(--accent-green)] text-[var(--toggle-active)] border-[var(--ink)] shadow-xs"
                      : "bg-[var(--bg-cream)] text-[var(--text-muted)] border-[var(--track-beige)] hover:bg-[var(--track-beige)]"
                  }`}
                >
                  <User className="w-3.5 h-3.5" /> Khata
                </button>
              </div>
            </div>
          </div>

          {/* Main Action: Save & Print */}
          <div className="pt-4 border-t border-[var(--track-beige)] space-y-2">
            <button
              onClick={handlePrint}
              className="w-full py-3.5 px-4 rounded-2xl bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer transform active:scale-98"
            >
              {billPrinted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-lavender)]" />
                  <span>Bill Saved &amp; Dispatched!</span>
                </>
              ) : (
                <>
                  <Printer className="w-4 h-4" />
                  <span>Save &amp; Print Bill [F12]</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-center text-[var(--text-muted)] font-mono">
              ESC/POS 3-inch thermal &amp; A4 laser print ready
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
