import {
  BadgeCheck,
  FileCheck,
  Globe,
  Handshake,
  MessageCircle,
  PackageSearch,
  Route,
  Users,
} from "lucide-react";
import ImageWithFallback from "./image-with-fallback";
import ProductCatalogueSection from "./product-catalogue-section";
import TradeNetworkMap from "./trade-network-map";

const services = [
  {
    title: "Global Trading",
    description:
      "Connect import and export opportunities with coordinated sourcing, trade terms, and shipment planning.",
    icon: Globe,
  },
  {
    title: "Global Procurements",
    description:
      "Source products to your specifications, order volumes, timelines, and destination requirements.",
    icon: PackageSearch,
    image:
      "https://i.ibb.co/GQqk1VDJ/Whats-App-Image-2027-01-02-at-3-40-48-PM.jpg",
    imageAlt: "Cargo port at dusk with container ships and an airplane",
  },
  {
    title: "Supplier Development",
    description:
      "Build supplier readiness through clear product specifications, communication, and performance expectations.",
    icon: Users,
  },
  {
    title: "Business Consultancy",
    description:
      "Make informed decisions on market entry, procurement strategy, trade terms, and cross-border coordination.",
    icon: MessageCircle,
  },
];

const commitments = [
  {
    title: "Clear communication",
    description:
      "Keep responsibilities, milestones, and decisions clear throughout each engagement.",
    icon: MessageCircle,
  },
  {
    title: "Responsible sourcing",
    description:
      "Align supplier discussions with documented product, quality, and market requirements.",
    icon: BadgeCheck,
  },
  {
    title: "Product and market fit",
    description:
      "Understand specifications and destination needs before moving into procurement.",
    icon: PackageSearch,
  },
  {
    title: "Compliance awareness",
    description:
      "Bring classification and documentation requirements into the plan early for appropriate review.",
    icon: FileCheck,
  },
  {
    title: "Coordinated execution",
    description:
      "Connect supplier, freight, and documentation handoffs with a practical shipment plan.",
    icon: Route,
  },
  {
    title: "Long-term relationships",
    description:
      "Build collaboration around transparency, shared expectations, and continuous improvement.",
    icon: Handshake,
  },
];

const processSteps = [
  {
    title: "Understand",
    description:
      "Clarify the business goal, product, destination, timing, and constraints.",
  },
  {
    title: "Identify",
    description:
      "Map suitable suppliers, sourcing paths, and market opportunities.",
  },
  {
    title: "Evaluate",
    description:
      "Review specifications, commercial terms, documentation, and route needs.",
  },
  {
    title: "Execute",
    description:
      "Coordinate procurement, shipment preparation, and the agreed handoffs.",
  },
  {
    title: "Build Relationships",
    description:
      "Capture learning and keep improving the partnership for future trade.",
  },
];

export default function TradeHomeSections() {
  return (
    <>
      <section
        id="services"
        aria-labelledby="services-title"
        className="scroll-mt-24 bg-[#F5F7FA] px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              About Sandeep Global
            </p>
            <h2
              id="services-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl"
            >
              Bringing trade, procurement, and expertise together.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              We help businesses approach cross-border trade with practical
              coordination, considered sourcing, and clear communication.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {services.map(({ title, description, icon: Icon, image, imageAlt }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                {image && (
                  <div className="-mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl bg-slate-200">
                    <div className="relative aspect-[16/9]">
                      <ImageWithFallback
                        src={image}
                        fallbackSrc="/images/sourcing.jpg"
                        alt={imageAlt ?? ""}
                        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                  </div>
                )}
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#245B9E]/10 text-[#245B9E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#102641]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="why-choose-us"
        aria-labelledby="why-choose-us-title"
        className="scroll-mt-24 bg-white px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Why choose us
            </p>
            <h2
              id="why-choose-us-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl"
            >
              Six commitments behind every partnership.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map(({ title, description, icon: Icon }, index) => (
              <article
                key={title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F7FA] text-[#245B9E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#B08D49]">
                    COMMITMENT 0{index + 1}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#102641]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="footprint"
        aria-labelledby="footprint-title"
        className="scroll-mt-24 bg-[#102641] px-6 py-16 text-white sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D6B56D]">
              Global Network
            </p>
            <h2
              id="footprint-title"
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Markets connected through coordinated trade.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-200">
              Explore our target markets and select a marker to focus the map.
              These markers indicate markets of interest, not office locations.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["India", "China", "USA", "Europe"].map((market) => (
                <li
                  key={market}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm text-white"
                >
                  {market}
                </li>
              ))}
            </ul>
          </div>
          <TradeNetworkMap />
        </div>
      </section>

      <ProductCatalogueSection variant="industries" />

      <section
        id="how-we-work"
        aria-labelledby="how-we-work-title"
        className="scroll-mt-24 bg-[#F5F7FA] px-6 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              How We Work
            </p>
            <h2
              id="how-we-work-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl"
            >
              A clear path from idea to execution.
            </h2>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="text-sm font-semibold tracking-[0.14em] text-[#B08D49]">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#102641]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
