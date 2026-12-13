"use client";

import React from "react";
import { Car, Bike, Truck, Zap, Search, Shield, Filter } from "lucide-react";

const VEHICLE_TYPES = [
  {
    icon: Car,
    title: "Passenger Cars",
    count: "Sedans, Hatchbacks & SUVs",
    description: "Full service logs, insurance tracking, oil change interval alerts, and tyre wear counters.",
    badge: "Cars & SUVs"
  },
  {
    icon: Bike,
    title: "Motorcycles & Scooters",
    count: "Cruisers, Commuters & Superbikes",
    description: "Chain lubrication logs, battery health records, and helmet/accessory receipt storage.",
    badge: "Two-Wheelers"
  },
  {
    icon: Zap,
    title: "Electric Vehicles (EV)",
    count: "Ather, Ola, Tata EV & Nexon",
    description: "Battery degradation percentage tracking, charging cost logs, and EV tax exemption status.",
    badge: "Zero Emission"
  },
  {
    icon: Truck,
    title: "Commercial & Fleets",
    count: "Pickups, Vans & Multi-axle",
    description: "Fitness certificates, national permit renewals, road tax alerts, and driver logbooks.",
    badge: "Commercial Fleet"
  }
];

export function FleetManagementSection() {
  return (
    <section id="mygarage-features" className="py-20 bg-[var(--toggle-active)] border-t border-[var(--ink)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-medium text-[var(--ink)] tracking-tight">
            Multi-Vehicle Support Built for Every Ride in Your Garage.
          </h2>
          <p className="text-[var(--text-muted)] text-base leading-relaxed">
            Whether you own a single commuter bike, a luxury car, or manage a fleet of commercial vans—MyGarage organizes your entire garage under one unified dashboard.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VEHICLE_TYPES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[var(--bg-cream)] p-6 rounded-2xl border border-[var(--ink)]/10 hover:border-[var(--accent-green)] hover:shadow-lg transition-colors group space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-green)]/15 text-[var(--accent-green)] flex items-center justify-center font-bold group-hover:bg-[var(--accent-green)] group-hover:text-[var(--toggle-active)] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-[var(--accent-green)]">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--ink)]">{item.title}</h3>
                  <p className="text-xs font-mono text-[var(--text-muted)]">{item.count}</p>
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
