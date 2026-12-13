"use client";

import React, { useState } from "react";
import {
  Car,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Wrench,
  Fuel,
  Download,
  QrCode,
  Plus,
  CheckCircle2,
  ExternalLink
} from "lucide-react";

interface Vehicle {
  id: string;
  name: string;
  regNo: string;
  type: "Car" | "Bike" | "SUV" | "EV";
  year: number;
  odometer: number;
  fuelType: "Petrol" | "Diesel" | "EV";
  insuranceDaysLeft: number;
  pucDaysLeft: number;
  rcStatus: "Valid" | "Renewing";
  pendingChallans: number;
  lastService: string;
  monthlyExpense: number;
}

const SAMPLE_VEHICLES: Vehicle[] = [
  {
    id: "v1",
    name: "BMW 3 Series 330i",
    regNo: "MH 12 AB 4920",
    type: "Car",
    year: 2023,
    odometer: 18450,
    fuelType: "Petrol",
    insuranceDaysLeft: 42,
    pucDaysLeft: 14,
    rcStatus: "Valid",
    pendingChallans: 0,
    lastService: "15 Aug 2025",
    monthlyExpense: 14500
  },
  {
    id: "v2",
    name: "Royal Enfield Interceptor 650",
    regNo: "MH 14 EB 8810",
    type: "Bike",
    year: 2022,
    odometer: 12200,
    fuelType: "Petrol",
    insuranceDaysLeft: 120,
    pucDaysLeft: 5,
    rcStatus: "Valid",
    pendingChallans: 1,
    lastService: "02 Jun 2025",
    monthlyExpense: 4200
  },
  {
    id: "v3",
    name: "Ather 450X Gen 3",
    regNo: "MH 12 EV 9901",
    type: "EV",
    year: 2024,
    odometer: 6400,
    fuelType: "EV",
    insuranceDaysLeft: 280,
    pucDaysLeft: 999, // EV exempt
    rcStatus: "Valid",
    pendingChallans: 0,
    lastService: "10 Jan 2026",
    monthlyExpense: 850
  }
];

export function MyGarageDashboardMockup() {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("v1");
  const [activeTab, setActiveTab] = useState<"overview" | "docs" | "ledger" | "expenses">("overview");

  const vehicle = SAMPLE_VEHICLES.find((v) => v.id === selectedVehicleId) || SAMPLE_VEHICLES[0];

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-[var(--ink)]/15 bg-[var(--bg-cream)] text-[var(--ink)] shadow-2xl font-sans text-xs sm:text-sm">
      {/* Top App Header */}
      <div className="bg-[var(--accent-green)] text-[var(--toggle-active)] px-4 py-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center font-bold shadow-md">
            <Car className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-sm sm:text-base text-[var(--toggle-active)]">MyGarage SaaS</span>
              <span className="text-[10px] bg-[var(--accent-green)]/20 text-[var(--accent-green)] px-2 py-0.5 rounded-full border border-[var(--accent-green)]/30 font-mono font-semibold">
                v1.0 LIVE DEMO
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-label)]">Digital Vehicle Locker &amp; Maintenance Ledger</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] bg-[var(--accent-green)] text-[var(--toggle-active)] px-3 py-1 rounded-lg border border-[var(--ink)] font-mono">
            LocalStorage &amp; Supabase Ready
          </span>
        </div>
      </div>

      {/* Main Body Dashboard Grid */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* Vehicle Selection Carousel / Tabs */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[var(--ink)]/70 flex items-center gap-1.5">
              <Car className="w-4 h-4 text-[var(--accent-green)]" /> Select Active Vehicle ({SAMPLE_VEHICLES.length})
            </span>
            <span className="text-[11px] text-[var(--accent-green)] font-medium hover:underline cursor-pointer flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Add New Vehicle
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SAMPLE_VEHICLES.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVehicleId(v.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors flex flex-col justify-between ${
                  v.id === vehicle.id
                    ? "bg-[var(--toggle-active)] border-[var(--accent-green)] shadow-md ring-2 ring-[var(--accent-green)]/20"
                    : "bg-[var(--bg-cream)] border-[var(--ink)]/10 hover:border-[var(--accent-green)]/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs sm:text-sm text-[var(--ink)] truncate">{v.name}</span>
                  <span className="text-[10px] bg-[var(--accent-green)]/10 font-mono px-2 py-0.5 rounded text-[var(--ink)] font-semibold">
                    {v.regNo}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)] font-mono">
                  <span>{v.odometer.toLocaleString()} km</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    v.pucDaysLeft <= 14 ? "bg-[var(--accent-lavender)] text-[var(--accent-green)]" : "bg-[var(--accent-lavender)] text-[var(--accent-green)]"
                  }`}>
                    {v.pucDaysLeft <= 14 ? `PUC: ${v.pucDaysLeft}d left` : "All Docs Valid"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Vehicle Main Banner & Highlights */}
        <div className="bg-[var(--toggle-active)] rounded-xl border border-[var(--ink)]/10 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--track-beige)] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-medium text-[var(--ink)] tracking-tight">{vehicle.name}</h3>
                <span className="bg-[var(--accent-green)]/10 text-[var(--accent-green)] text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-[var(--accent-green)]/20">
                  {vehicle.regNo}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">
                {vehicle.type} • {vehicle.fuelType} Engine • Model Year {vehicle.year}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 bg-[var(--bg-cream)] hover:bg-[var(--track-beige)] text-[var(--ink)] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                <QrCode className="w-3.5 h-3.5 text-[var(--accent-green)]" /> QR Emergency Card
              </button>
              <button className="flex items-center gap-1.5 bg-[var(--accent-green)] hover:bg-[var(--accent-green)] text-[var(--toggle-active)] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-sm">
                <Download className="w-3.5 h-3.5" /> Export PDF Ledger
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="bg-[var(--bg-cream)] p-3 rounded-lg border border-[var(--ink)]/5">
              <span className="text-[11px] text-[var(--text-muted)] font-medium block">Odometer Reading</span>
              <span className="text-base font-bold text-[var(--ink)] font-mono">{vehicle.odometer.toLocaleString()} km</span>
            </div>

            <div className="bg-[var(--bg-cream)] p-3 rounded-lg border border-[var(--ink)]/5">
              <span className="text-[11px] text-[var(--text-muted)] font-medium block">Insurance Status</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-green)]" />
                <span className="text-xs font-bold text-[var(--accent-green)]">{vehicle.insuranceDaysLeft} Days Remaining</span>
              </div>
            </div>

            <div className="bg-[var(--bg-cream)] p-3 rounded-lg border border-[var(--ink)]/5">
              <span className="text-[11px] text-[var(--text-muted)] font-medium block">PUC Expiry Alert</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                {vehicle.pucDaysLeft <= 14 ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-[var(--accent-green)]" />
                    <span className="text-xs font-bold text-[var(--accent-green)]">{vehicle.pucDaysLeft} Days Left</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-green)]" />
                    <span className="text-xs font-bold text-[var(--accent-green)]">Valid</span>
                  </>
                )}
              </div>
            </div>

            <div className="bg-[var(--bg-cream)] p-3 rounded-lg border border-[var(--ink)]/5">
              <span className="text-[11px] text-[var(--text-muted)] font-medium block">Traffic Challans</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                {vehicle.pendingChallans > 0 ? (
                  <span className="text-xs font-bold text-[var(--accent-green)]">{vehicle.pendingChallans} Pending Fine</span>
                ) : (
                  <span className="text-xs font-bold text-[var(--accent-green)]">0 Pending Fine</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Feature Tabs & Active Module Display */}
        <div className="bg-[var(--toggle-active)] rounded-xl border border-[var(--ink)]/10 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex border-b border-[var(--track-beige)] gap-4 text-xs font-bold">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-2.5 transition-colors border-b-2 ${
                activeTab === "overview" ? "border-[var(--accent-green)] text-[var(--accent-green)]" : "border-transparent text-[var(--text-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Document Locker (5 Cards)
            </button>
            <button
              onClick={() => setActiveTab("ledger")}
              className={`pb-2.5 transition-colors border-b-2 ${
                activeTab === "ledger" ? "border-[var(--accent-green)] text-[var(--accent-green)]" : "border-transparent text-[var(--text-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Service History Ledger
            </button>
            <button
              onClick={() => setActiveTab("expenses")}
              className={`pb-2.5 transition-colors border-b-2 ${
                activeTab === "expenses" ? "border-[var(--accent-green)] text-[var(--accent-green)]" : "border-transparent text-[var(--text-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Expense Analytics &amp; CSV
            </button>
          </div>

          {/* Tab 1: Document Locker */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 bg-[var(--bg-cream)] rounded-lg border border-[var(--track-beige)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--ink)] text-xs flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4 text-[var(--accent-green)]" /> Registration Certificate (RC)
                  </span>
                  <span className="bg-[var(--accent-lavender)] text-[var(--accent-green)] text-[10px] font-bold px-2 py-0.5 rounded">Active</span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-mono">Reg Date: 12 Mar 2023 • Validity: 15 Yrs</p>
              </div>

              <div className="p-3.5 bg-[var(--bg-cream)] rounded-lg border border-[var(--track-beige)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--ink)] text-xs flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[var(--accent-green)]" /> Comprehensive Insurance
                  </span>
                  <span className="bg-[var(--accent-lavender)] text-[var(--accent-green)] text-[10px] font-bold px-2 py-0.5 rounded">
                    {vehicle.insuranceDaysLeft} Days
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-mono">Policy: HDFC ERGO Motor • #9842109</p>
              </div>

              <div className={`p-3.5 rounded-lg border space-y-2 ${
                vehicle.pucDaysLeft <= 14 ? "bg-[var(--accent-lavender)]/60 border-[var(--track-beige)]" : "bg-[var(--bg-cream)] border-[var(--track-beige)]"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--ink)] text-xs flex items-center gap-1.5">
                    <AlertTriangle className={`w-4 h-4 ${vehicle.pucDaysLeft <= 14 ? "text-[var(--accent-green)]" : "text-[var(--accent-green)]"}`} /> PUC Certificate
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    vehicle.pucDaysLeft <= 14 ? "bg-[var(--accent-lavender)] text-[var(--accent-green)]" : "bg-[var(--accent-lavender)] text-[var(--accent-green)]"
                  }`}>
                    {vehicle.pucDaysLeft <= 14 ? "Renew Soon" : "Valid"}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-mono">Pollution Test Center ID: #PUC-MH12-990</p>
              </div>
            </div>
          )}

          {/* Tab 2: Service Ledger */}
          {activeTab === "ledger" && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono bg-[var(--bg-cream)] p-2.5 rounded-lg border border-[var(--track-beige)]">
                <span className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[var(--accent-green)]" /> <strong>Periodic Service #3 (15,000 km)</strong>
                </span>
                <span>Logged: {vehicle.lastService}</span>
                <span className="font-bold text-[var(--ink)]">₹12,450 (Invoice Attached)</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono bg-[var(--bg-cream)] p-2.5 rounded-lg border border-[var(--track-beige)]">
                <span className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[var(--accent-green)]" /> Synthetic Engine Oil &amp; Filter Change
                </span>
                <span>Logged: 10 Jan 2025</span>
                <span className="font-bold text-[var(--ink)]">₹4,800</span>
              </div>
            </div>
          )}

          {/* Tab 3: Expense Analytics */}
          {activeTab === "expenses" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[var(--bg-cream)] p-3.5 rounded-lg border border-[var(--track-beige)] space-y-2">
                <span className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                  <Fuel className="w-4 h-4 text-[var(--accent-green)]" /> Monthly Fuel &amp; Charge Log
                </span>
                <p className="text-xl font-medium text-[var(--ink)] font-mono">₹{vehicle.monthlyExpense.toLocaleString()}</p>
                <p className="text-[11px] text-[var(--text-muted)] font-mono">Avg fuel cost per km: ₹7.20 / km</p>
              </div>

              <div className="bg-[var(--bg-cream)] p-3.5 rounded-lg border border-[var(--track-beige)] space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-[var(--accent-green)]" /> Accounting CSV Spreadsheet Export
                  </span>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">Download raw fuel, service, and tax logs formatted for Excel/Tally.</p>
                </div>
                <button className="bg-[var(--accent-green)] text-[var(--toggle-active)] px-3 py-1.5 rounded text-xs font-semibold hover:bg-[var(--accent-green)] transition-colors self-start">
                  Download .CSV Report
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
