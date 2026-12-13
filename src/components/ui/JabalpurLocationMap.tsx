"use client";

import React, { useState } from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JabalpurLocationMapProps {
  className?: string;
}

export function JabalpurLocationMap({ className = "" }: JabalpurLocationMapProps) {
  const [mapLoaded, setMapLoaded] = useState(false);

  // Jabalpur, Madhya Pradesh Coordinates: 23.1815, 79.9864
  const osmEmbedUrl =
    "https://www.openstreetmap.org/export/embed.html?bbox=79.9000%2C23.1400%2C80.0400%2C23.2200&layer=mapnik&marker=23.1815%2C79.9864";
  const directionsUrl =
    "https://www.openstreetmap.org/?mlat=23.1815&mlon=79.9864#map=14/23.1815/79.9864";

  return (
    <div
      className={`relative w-full rounded-3xl overflow-hidden border border-[var(--ink)]/10 bg-[var(--toggle-active)] shadow-sm transition-colors ${className}`}
    >
      {/* Map Header Pill */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[var(--bg-cream)] border-b border-[var(--ink)]/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[var(--accent-green)] text-[var(--toggle-active)] flex items-center justify-center shrink-0 shadow-xs">
            <MapPin className="w-5 h-5 text-[var(--accent-green)]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[var(--ink)]">WebRajya Technology Hub</h4>
            <p className="text-xs text-[var(--text-muted)]">
              Jabalpur, Madhya Pradesh, India • Central Engineering HQ
            </p>
          </div>
        </div>

        <Button
          href={directionsUrl}
          variant="outline"
          size="sm"
          className="text-xs rounded-xl border-[var(--ink)]/20 hover:bg-[var(--accent-green)]/5 text-[var(--ink)]"
          icon={<ExternalLink className="w-3.5 h-3.5" />}
        >
          View Full Map
        </Button>
      </div>

      {/* Lazy-Loaded Responsive OpenStreetMap Embed */}
      <div className="relative w-full h-64 sm:h-80 bg-[var(--bg-cream)]">
        {!mapLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs font-mono text-[var(--text-muted)]">
            <Navigation className="w-5 h-5 text-[var(--accent-green)]" />
            <span>Loading interactive map...</span>
          </div>
        )}
        <iframe
          title="WebRajya Jabalpur HQ Location"
          width="100%"
          height="100%"
          loading="lazy"
          src={osmEmbedUrl}
          onLoad={() => setMapLoaded(true)}
          className="w-full h-full border-0 grayscale-[20%] contrast-[105%]"
        />
      </div>

      {/* Map Attribution Footer */}
      <div className="px-4 py-2 bg-[var(--toggle-active)] text-[11px] text-[var(--text-muted)] flex items-center justify-between font-mono border-t border-[var(--ink)]/5">
        <span>WebRajya Engineering &amp; Operations Center</span>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent-green)] hover:underline"
        >
          © OpenStreetMap contributors
        </a>
      </div>
    </div>
  );
}
