import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageLayout from "../components/subpage-layout";
import TradeNetworkMap from "../components/trade-network-map";

export const metadata: Metadata = {
  title: "Global Network | Sandeep Global",
  description:
    "Explore Sandeep Global's target markets in India, China, the USA, and Europe, with market-planning considerations, services, and supplier enquiry paths.",
  keywords: [
    "global trade markets",
    "India sourcing",
    "China supplier partnerships",
    "USA trade enquiries",
    "Europe procurement",
    "supplier partnership",
  ],
};

const markets = [
  {
    name: "India",
    marketNote:
      "Assess product specifications, applicable standards, documentation, and commercial terms for the specific trade route.",
    services: [
      "International trading",
      "Global sourcing",
      "Procurement solutions",
    ],
  },
  {
    name: "China",
    marketNote:
      "Review supplier capability, product requirements, quality expectations, export documentation, and freight options before committing.",
    services: [
      "Global sourcing",
      "Vendor development",
      "Procurement solutions",
    ],
  },
  {
    name: "USA",
    marketNote:
      "Confirm classification, product-specific import requirements, origin documentation, and destination delivery needs.",
    services: [
      "International trading",
      "Business consultancy",
      "Procurement solutions",
    ],
  },
  {
    name: "Europe",
    marketNote:
      "Requirements can vary by destination country and product; confirm applicable standards, customs details, and documentation for each shipment.",
    services: [
      "International trading",
      "Global sourcing",
      "Business consultancy",
    ],
  },
];

export default function GlobalNetworkPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Global Network
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl lg:text-5xl">
              Explore our target markets and trade pathways.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Review market-planning considerations, discuss relevant business
              services, or introduce your supplier capabilities for India,
              China, the USA, and Europe.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="market-map-title"
        className="mx-auto max-w-7xl px-6 py-12 sm:py-16"
      >
        <div className="mb-7 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            Target markets
          </p>
          <h2
            id="market-map-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            Select a market on the interactive map.
          </h2>
        </div>
        <TradeNetworkMap />
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Market notes are general planning prompts, not live tariff, regulatory,
          freight-rate, or legal advice. Confirm current requirements for each
          product and destination.
        </p>
      </section>

      <section
        aria-labelledby="market-briefings-title"
        className="border-y border-slate-200 bg-[#F5F7FA] px-6 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Market intelligence
            </p>
            <h2
              id="market-briefings-title"
              className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
            >
              Planning lenses for each target market.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {markets.map((market) => (
              <article
                key={market.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B08D49]">
                  Market brief
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#102641]">
                  {market.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {market.marketNote}
                </p>

                <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                  Services to discuss
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {market.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full bg-[#F5F7FA] px-3 py-1.5 text-xs font-medium text-[#102641]"
                    >
                      {service}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?type=supplier&market=${encodeURIComponent(market.name)}#enquiry-form`}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#245B9E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
                >
                  Supplier partnership enquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
