"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

const targetMarkets = [
  { id: "usa", name: "USA", x: 15, y: 34 },
  { id: "europe", name: "Europe", x: 51, y: 27 },
  { id: "india", name: "India", x: 72, y: 47 },
  { id: "china", name: "China", x: 81, y: 36 },
] as const;

export default function TradeNetworkMap() {
  const [selectedMarketId, setSelectedMarketId] = useState<
    (typeof targetMarkets)[number]["id"] | null
  >(null);
  const selectedMarket = targetMarkets.find(
    (market) => market.id === selectedMarketId,
  );

  return (
    <div
      id="global-network"
      className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-[#F5F7FA] shadow-xl sm:aspect-[16/9]"
    >
      <iframe
        title="Interactive target market map for India, China, USA, and Europe"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-140%2C-60%2C160%2C70&layer=mapnik"
        loading="lazy"
        className="absolute inset-0 h-full w-full border-0"
      />

      {targetMarkets.map((market) => {
        const isSelected = selectedMarketId === market.id;

        return (
          <button
            key={market.id}
            type="button"
            aria-label={`Select ${market.name} target market`}
            aria-pressed={isSelected}
            onClick={() => setSelectedMarketId(market.id)}
            style={{ left: `${market.x}%`, top: `${market.y}%` }}
            className="group absolute z-10 -translate-x-1/2 -translate-y-full rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MapPin
              aria-hidden="true"
              className={`h-7 w-7 drop-shadow-lg transition-colors sm:h-9 sm:w-9 ${
                isSelected
                  ? "scale-110 fill-[#D6B56D] text-[#102641]"
                  : "fill-[#245B9E] text-white group-hover:fill-[#102641]"
              }`}
            />
            <span className="absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#102641]/95 px-1.5 py-0.5 text-[9px] font-medium text-white shadow-lg sm:px-2 sm:py-1 sm:text-[10px]">
              {market.name}
            </span>
          </button>
        );
      })}

      {selectedMarket && (
        <div
          aria-live="polite"
          className="absolute right-3 top-3 z-20 rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-sm text-[#102641] shadow-lg sm:right-4 sm:top-4"
        >
          <span className="mr-2 text-xs uppercase tracking-wide text-slate-500">
            Selected market
          </span>
          <span className="font-semibold text-[#245B9E]">{selectedMarket.name}</span>
        </div>
      )}
    </div>
  );
}
