import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  MessageCircle,
  PackageCheck,
  PackageSearch,
  Users,
} from "lucide-react";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Our Services | Sandeep Global",
  description:
    "Explore Sandeep Global's international trading, global sourcing, procurement solutions, business consultancy, and vendor development services.",
  keywords: [
    "international trading services",
    "global sourcing",
    "procurement solutions",
    "business consultancy",
    "vendor development",
    "global logistics services",
    "national logistics",
    "domestic logistics",
    "international freight",
    "sea freight planning",
    "air freight planning",
    "customs coordination",
    "export documentation",
  ],
};

const coreServices = [
  {
    id: "international-trading",
    title: "International Trading",
    description:
      "Coordinate cross-border trade opportunities by aligning product requirements, commercial terms, documentation, and shipment planning.",
    icon: Globe,
    benefits: [
      "Bring sourcing, trade terms, and shipment requirements into one plan.",
      "Clarify responsibilities and key milestones between trade partners.",
      "Identify documentation and route considerations early.",
    ],
    process: [
      "Define the product, destination market, and commercial goal.",
      "Align supplier, trade terms, and documentation requirements.",
      "Coordinate shipment preparation and agreed handoffs.",
    ],
  },
  {
    id: "global-sourcing",
    title: "Global Sourcing",
    description:
      "Identify potential suppliers and sourcing routes based on your product specifications, target volume, and destination needs.",
    icon: PackageSearch,
    benefits: [
      "Keep supplier search focused on your documented requirements.",
      "Compare product, origin, and supply considerations in a clear format.",
      "Build a practical shortlist for further review.",
    ],
    process: [
      "Capture product specifications, quantity, and target market.",
      "Identify and evaluate potential supplier options.",
      "Review shortlisted options and confirm the next step.",
    ],
  },
  {
    id: "procurement-solutions",
    title: "Procurement Solutions",
    description:
      "Turn approved sourcing requirements into an organized procurement plan, from quantities and terms through order coordination.",
    icon: PackageCheck,
    benefits: [
      "Make scope, quantities, and order milestones visible.",
      "Align procurement decisions with delivery and shipment timing.",
      "Coordinate supplier communication through order preparation.",
    ],
    process: [
      "Confirm product details, target volume, and timing.",
      "Agree the commercial and delivery requirements with suppliers.",
      "Coordinate order progress and prepare the shipment handoff.",
    ],
  },
  {
    id: "business-consultancy",
    title: "Business Consultancy",
    description:
      "Get practical guidance for market entry, procurement strategy, trade terms, and cross-border business decisions.",
    icon: MessageCircle,
    benefits: [
      "Structure decisions around your business objective and constraints.",
      "Surface market, route, and documentation questions for review.",
      "Leave with clear options and actionable next steps.",
    ],
    process: [
      "Discuss objectives, current plans, and open questions.",
      "Map relevant trade and procurement considerations.",
      "Agree recommendations and practical next steps.",
    ],
  },
  {
    id: "vendor-development",
    title: "Vendor Development",
    description:
      "Support supplier readiness by improving requirement clarity, communication, and alignment with buyer expectations.",
    icon: Users,
    benefits: [
      "Set clearer product specifications and quality expectations.",
      "Create more consistent communication between buyer and supplier.",
      "Identify areas for supplier capability improvement.",
    ],
    process: [
      "Review supplier needs, product requirements, and current gaps.",
      "Agree a focused supplier-development action plan.",
      "Track progress and revisit requirements with stakeholders.",
    ],
  },
];

const logisticsServices = [
  {
    id: "national-logistics",
    label: "01",
    title: "National Logistics",
    description:
      "Coordinate nationwide movement between suppliers, ports, warehouses, and customer destinations, with pickup and delivery planning along the route.",
    capabilities: [
      "Plan routes and pickup or delivery handoffs across regions.",
      "Coordinate movement between suppliers, ports, warehouses, and receiving locations.",
      "Keep multi-stop domestic shipments organized from dispatch to destination.",
    ],
    products: [
      "Agricultural & Bulk Commodities",
      "Industrial Materials & Metals",
      "Engineering & Machinery Parts",
    ],
  },
  {
    id: "international-logistics",
    label: "02",
    title: "International Logistics",
    description:
      "Plan cross-border freight alongside export documentation, customs requirements, shipping terms, and the product’s destination needs.",
    capabilities: [
      "Coordinate sea and air freight planning for cross-border shipments.",
      "Review export documents, HS classification, and customs requirements.",
      "Align Incoterms and destination requirements with the shipment plan.",
    ],
    products: [
      "Chemicals & Polymers",
      "Textiles & Apparel",
      "Renewable Energy & Electricals",
    ],
  },
  {
    id: "domestic-logistics",
    label: "03",
    title: "Domestic Logistics",
    description:
      "Connect local pickup, port or warehouse transfers, and destination delivery within the same country as part of the wider shipment plan.",
    capabilities: [
      "Coordinate supplier pickup and local transport.",
      "Plan transfers between ports, warehouses, and consignees.",
      "Connect destination-country delivery with the international freight leg.",
    ],
    products: [
      "Agricultural & Bulk Commodities",
      "Textiles & Apparel",
      "Industrial Materials & Metals",
    ],
  },
  {
    id: "global-logistics",
    label: "04",
    title: "Global Logistics",
    description:
      "Bring supplier sourcing, international freight, trade compliance, and destination-side transport into one coordinated view.",
    capabilities: [
      "Connect supplier sourcing with freight and trade-compliance planning.",
      "Coordinate route handoffs across origin, transit, and destination.",
      "Keep shipment requirements visible across the end-to-end journey.",
    ],
    products: [
      "Agricultural & Bulk Commodities",
      "Industrial Materials & Metals",
      "Chemicals & Polymers",
      "Textiles & Apparel",
      "Engineering & Machinery Parts",
      "Renewable Energy & Electricals",
    ],
  },
];

export default function ServicesPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Our Services
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl lg:text-5xl">
              Trade services built around your business goals.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              From international trading and sourcing to consultancy and vendor
              development, explore how we can support your next opportunity.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="core-services-title"
        className="mx-auto max-w-7xl px-6 py-14 sm:py-16"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            Core services
          </p>
          <h2
            id="core-services-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            Practical support from opportunity to execution.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 xl:grid-cols-2">
          {coreServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#245B9E]/10 text-[#245B9E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#B08D49]">
                      SERVICE 0{index + 1}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-[#102641] sm:text-2xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                      Benefits
                    </h3>
                    <ul className="mt-3 grid gap-2.5 text-sm leading-relaxed text-slate-700">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B56D]"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                      How it works
                    </h3>
                    <ol className="mt-3 grid gap-2.5 text-sm leading-relaxed text-slate-700">
                      {service.process.map((step, stepIndex) => (
                        <li key={step} className="flex gap-2.5">
                          <span className="shrink-0 font-semibold text-[#B08D49]">
                            0{stepIndex + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <Link
                    href="/#contact"
                    aria-label={`Enquire about ${service.title}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#245B9E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
                  >
                    Enquire about this service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="logistics-title"
        className="border-t border-slate-200 bg-[#F5F7FA] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Logistics coordination
            </p>
            <h2
              id="logistics-title"
              className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
            >
              Support for each leg of the shipment.
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Coordinate domestic movement, international freight, and
              destination handoffs as part of your wider trade plan.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {logisticsServices.map((service) => (
              <section
                key={service.id}
                id={service.id}
                aria-labelledby={`${service.id}-title`}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="pt-1 text-sm font-semibold tracking-[0.16em] text-[#B08D49]">
                    {service.label}
                  </span>
                  <div>
                    <h2
                      id={`${service.id}-title`}
                      className="text-xl font-semibold text-[#102641] sm:text-2xl"
                    >
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 border-t border-slate-200 pt-5 lg:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                      Key capabilities
                    </h3>
                    <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-700">
                      {service.capabilities.map((capability) => (
                        <li key={capability} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B56D]"
                          />
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#245B9E]">
                      Relevant product categories
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {service.products.map((product) => (
                        <li
                          key={product}
                          className="max-w-full break-words rounded-full bg-[#F5F7FA] px-3 py-1.5 text-xs font-medium text-[#102641]"
                        >
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
