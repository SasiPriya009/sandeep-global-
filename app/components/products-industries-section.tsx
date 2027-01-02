import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLandingContent } from "../lib/landing-content";

const productSectors = [
  {
    id: "industrial-materials",
    title: "Industrial Materials",
    description:
      "Source industrial materials and metals for manufacturing, construction, and supply-chain requirements.",
    catalogueSlug: "industrial-materials-metals",
    specifications:
      "Confirm material grade, composition, dimensions, tolerances, finish, and applicable standards.",
    packaging:
      "Confirm protection, bundling or palletization, handling, and export marking for the item and route.",
  },
  {
    id: "machinery",
    title: "Machinery",
    description:
      "Coordinate sourcing for machinery, engineering equipment, replacement parts, and related components.",
    catalogueSlug: "engineering-machinery-parts",
    specifications:
      "Confirm make or model, capacity, dimensions, power requirements, components, and technical documents.",
    packaging:
      "Confirm crating, moisture protection, lifting requirements, dimensions, and shipment handling.",
  },
  {
    id: "electrical",
    title: "Electrical",
    description:
      "Explore electrical and renewable-energy product groups for project, commercial, and industrial needs.",
    catalogueSlug: "renewable-energy-electricals",
    specifications:
      "Confirm product type, ratings, voltage or frequency where relevant, standards, and technical documents.",
    packaging:
      "Confirm protective packaging, labeling, handling needs, and any product-specific precautions.",
  },
  {
    id: "packaging",
    title: "Packaging",
    description:
      "Review packaging-material and packaging-solution requirements for product protection and presentation.",
    catalogueSlug: null,
    specifications:
      "Confirm material, format, dimensions, strength, print requirements, and intended use.",
    packaging:
      "Confirm unit packing, carton configuration, palletization, and export marking for the shipment.",
  },
  {
    id: "chemicals",
    title: "Chemicals",
    description:
      "Coordinate sourcing discussions for chemicals, polymers, and related products subject to product-specific review.",
    catalogueSlug: "chemicals-polymers",
    specifications:
      "Confirm chemical name, grade, concentration, CAS number where applicable, and current safety documentation.",
    packaging:
      "Determine packaging and handling only after reviewing product classification, safety information, and route requirements.",
  },
  {
    id: "commercial-goods",
    title: "Commercial Goods",
    description:
      "Support multi-category sourcing enquiries for business-use merchandise and general commercial requirements.",
    catalogueSlug: null,
    specifications:
      "Confirm product description, materials, dimensions, style or model, labeling, and quality requirements.",
    packaging:
      "Confirm inner and outer packing, carton configuration, labeling, and export marks for the item and destination.",
  },
] as const;

export default async function ProductsIndustriesSection() {
  const { categories } = await getLandingContent();
  const categoriesBySlug = new Map(
    categories.map((category) => [category.slug, category]),
  );

  return (
    <section
      aria-labelledby="product-sectors-title"
      className="bg-[#F5F7FA] px-6 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-xl border border-[#D6B56D]/50 bg-white p-4 text-sm leading-relaxed text-[#102641] sm:p-5">
          Product specifications, available origins, minimum order quantities,
          and packaging are confirmed for each item and supplier. Contact us
          with your requirements for current options.
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {productSectors.map((sector, index) => {
            const configuredMoq = sector.catalogueSlug
              ? categoriesBySlug.get(sector.catalogueSlug)?.default_moq
              : null;

            return (
              <article
                key={sector.id}
                id={sector.id}
                className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#B08D49]">
                    CATEGORY 0{index + 1}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-[#102641] sm:text-2xl">
                    {sector.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {sector.description}
                  </p>

                  <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#245B9E]">
                        Specifications
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                        {sector.specifications}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#245B9E]">
                        Available origin markets
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                        Confirmed by product and supplier; availability is
                        shared during enquiry review.
                      </dd>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-[#245B9E]">
                          MOQ
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                          {configuredMoq ?? "Confirm for selected product"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-[#245B9E]">
                          Packaging
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                          {sector.packaging}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <Link
                    href="/#contact"
                    aria-label={`Enquire about ${sector.title}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#245B9E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
                  >
                    Enquire about this category
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
