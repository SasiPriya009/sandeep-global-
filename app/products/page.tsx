import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsIndustriesSection from "../components/products-industries-section";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Products & Industries | Sandeep Global",
  description:
    "Explore Sandeep Global's multi-category sourcing model across industrial materials, machinery, electrical products, packaging, chemicals, and commercial goods.",
  keywords: [
    "products and industries",
    "multi-category sourcing",
    "industrial materials sourcing",
    "machinery sourcing",
    "electrical products sourcing",
    "packaging procurement",
    "chemicals and polymers sourcing",
    "commercial goods",
    "global product sourcing",
  ],
};

export default function ProductsPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Products &amp; Industries
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl lg:text-5xl">
              A multi-category approach to global sourcing.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore industrial and commercial product sectors, then work
              with our team to confirm product specifications, origins, order
              quantities, and packaging requirements.
            </p>
          </div>
        </div>
      </section>
      <Suspense
        fallback={
          <section
            aria-label="Loading product and industry listings"
            className="min-h-96 bg-slate-50"
          />
        }
      >
        <ProductsIndustriesSection />
      </Suspense>
    </SubpageLayout>
  );
}
