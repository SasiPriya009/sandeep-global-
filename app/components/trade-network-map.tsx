"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

const tradeRegions = [
  { id: "americas", name: "Americas", x: 15, y: 36 },
  { id: "europe", name: "Europe", x: 50, y: 28 },
  { id: "africa", name: "Africa", x: 53, y: 57 },
  { id: "middle-east", name: "Middle East", x: 62, y: 42 },
  { id: "asia", name: "Asia", x: 82, y: 36 },
] as const;

export default function TradeNetworkMap() {
  const [selectedRegionId, setSelectedRegionId] = useState<
    (typeof tradeRegions)[number]["id"] | null
  >(null);
  const selectedRegion = tradeRegions.find(
    (region) => region.id === selectedRegionId,
  );

  return (
    <div
      id="global-network"
      className="relative isolate aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
    >
      <iframe
        title="Interactive world map showing trade regions"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-140%2C-60%2C160%2C70&layer=mapnik"
        loading="lazy"
        className="absolute inset-0 h-full w-full border-0"
      />

      {tradeRegions.map((region) => {
        const isSelected = selectedRegionId === region.id;

        return (
          <button
            key={region.id}
            type="button"
            aria-label={`Select ${region.name} trade hub`}
            aria-pressed={isSelected}
            onClick={() => setSelectedRegionId(region.id)}
            style={{ left: `${region.x}%`, top: `${region.y}%` }}
            className="group absolute z-10 -translate-x-1/2 -translate-y-full rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MapPin
              aria-hidden="true"
              className={`h-7 w-7 drop-shadow-lg transition-colors sm:h-9 sm:w-9 ${
                isSelected
                  ? "scale-110 fill-red-700 text-white"
                  : "fill-red-600 text-white group-hover:fill-red-500"
              }`}
            />
            <span className="absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-slate-950/90 px-1.5 py-0.5 text-[9px] font-medium text-white shadow-lg sm:px-2 sm:py-1 sm:text-[10px]">
              {region.name}
            </span>
          </button>
        );
      })}

      {selectedRegion && (
        <div
          aria-live="polite"
          className="absolute right-4 top-4 z-20 rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-sm text-slate-900 shadow-lg"
        >
          <span className="mr-2 text-xs uppercase tracking-wide text-slate-500">
            Selected hub
          </span>
          <span className="font-medium text-red-700">
            {selectedRegion.name}
          </span>
        </div>
      )}
    </div>
  );
}
