import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Insights | Sandeep Global",
  description:
    "Read practical Sandeep Global insights on global trade updates, import and export guidelines, and procurement strategies.",
  keywords: [
    "global trade insights",
    "import export guidelines",
    "procurement strategies",
    "international trade updates",
    "supplier sourcing guidance",
  ],
};

const insightCategories = [
  {
    id: "global-trade-updates",
    category: "Global Trade Updates",
    title: "A market-first checklist for trade decisions",
    summary:
      "Before acting on a trade announcement or market signal, check how it applies to your product, origin, destination, and shipment timing.",
    checks: [
      "Confirm the source and publication date of the information.",
      "Review product classification and applicable origin rules.",
      "Verify current requirements with the relevant authorities or specialists.",
    ],
  },
  {
    id: "import-export-guidelines",
    category: "Import/Export Guidelines",
    title: "Build a shipment-ready document set",
    summary:
      "Prepare consistent commercial, product, and transport information so each party can review the shipment requirements.",
    checks: [
      "Align product descriptions and quantities across documents.",
      "Confirm the required documents for the product and destination.",
      "Check that parties, dates, and agreed trade terms are consistent.",
    ],
  },
  {
    id: "procurement-strategies",
    category: "Procurement Strategies",
    title: "Write a supplier-ready sourcing brief",
    summary:
      "A clear brief helps supplier discussions focus on the product, quantity, quality requirements, and intended delivery.",
    checks: [
      "Describe specifications, acceptable alternatives, and quality criteria.",
      "Include target volume, timing, destination, and packaging needs.",
      "Set evaluation criteria before comparing supplier responses.",
    ],
  },
];

export default function InsightsPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Insights
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl lg:text-5xl">
              Practical perspectives for global trade.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore general planning guidance across trade updates,
              import/export preparation, and procurement strategy.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="insight-articles-title"
        className="mx-auto max-w-7xl px-6 py-14 sm:py-16"
      >
        <div className="mb-8 rounded-xl border border-[#D6B56D]/50 bg-[#F5F7FA] p-4 text-sm leading-relaxed text-[#102641] sm:p-5">
          These articles provide general planning guidance, not live market
          data, legal advice, or product-specific tariff determinations. Verify
          current rules and requirements before making trade decisions.
        </div>

        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            Articles &amp; market intelligence
          </p>
          <h2
            id="insight-articles-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            Explore insights by category.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {insightCategories.map((insight) => (
            <article
              key={insight.id}
              id={insight.id}
              className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B08D49]">
                {insight.category}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[#102641]">
                {insight.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {insight.summary}
              </p>
              <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                Key considerations
              </h4>
              <ul className="mt-3 grid flex-1 gap-2.5 text-sm leading-relaxed text-slate-700">
                {insight.checks.map((check) => (
                  <li key={check} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B56D]"
                    />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-11 items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-[#245B9E] hover:text-[#102641] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
              >
                Discuss a trade requirement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </SubpageLayout>
  );
}
