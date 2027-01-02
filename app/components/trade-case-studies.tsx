"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const caseStudies = [
  {
    id: "shipment-1",
    fields: [
      ["Product / cargo", "To be added after review"],
      ["Origin → destination", "To be added after review"],
      ["Transport mode", "To be added after review"],
      ["Verified outcome", "To be added after review"],
    ],
  },
  {
    id: "shipment-2",
    fields: [
      ["Product / cargo", "To be added after review"],
      ["Origin → destination", "To be added after review"],
      ["Transport mode", "To be added after review"],
      ["Verified outcome", "To be added after review"],
    ],
  },
  {
    id: "shipment-3",
    fields: [
      ["Product / cargo", "To be added after review"],
      ["Origin → destination", "To be added after review"],
      ["Transport mode", "To be added after review"],
      ["Verified outcome", "To be added after review"],
    ],
  },
];

export default function TradeCaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCaseStudy = caseStudies[activeIndex];

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? caseStudies.length - 1 : current - 1,
    );
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % caseStudies.length);
  }

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="border-t border-slate-200 bg-[#F5F7FA]"
    >
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#245B9E]">
            Shipment Case Studies
          </p>
          <h2
            id="case-studies-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl"
          >
            Verified trade stories, coming soon.
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Verified shipment details and approved customer testimonials will
            be added after project review.
          </p>
        </div>

        <div
          role="region"
          aria-label="Shipment case study carousel"
          aria-roledescription="carousel"
          className="mx-auto mt-8 max-w-4xl"
        >
          <div
            aria-live="polite"
            aria-atomic="true"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeIndex + 1} of ${caseStudies.length}`}
            >
              <span className="inline-flex rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#245B9E]">
                Details pending review
              </span>
              <h3 className="mt-4 text-xl font-semibold text-[#102641] sm:text-2xl">
                Shipment case study {String(activeIndex + 1).padStart(2, "0")}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                This space is reserved for a verified shipment story. No
                customer, route, or performance claims are published until the
                details are reviewed and approved.
              </p>

              <dl className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                {activeCaseStudy.fields.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-700">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-slate-600">
              Case study slot {activeIndex + 1} of {caseStudies.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous case study"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#102641] transition hover:border-[#245B9E] hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {caseStudies.map((caseStudy, index) => (
                <button
                  key={caseStudy.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show case study slot ${index + 1}`}
                  aria-pressed={index === activeIndex}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E] ${
                    index === activeIndex
                      ? "w-7 bg-[#245B9E]"
                      : "w-2.5 bg-slate-300 hover:bg-slate-500"
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={showNext}
                aria-label="Next case study"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#102641] transition hover:border-[#245B9E] hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#245B9E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
          >
            Discuss your shipment
          </Link>
        </div>
      </div>
    </section>
  );
}
