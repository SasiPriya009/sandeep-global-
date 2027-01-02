import type { Metadata } from "next";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "About Us | Sandeep Global",
  description:
    "Learn how Sandeep Global coordinates sourcing, freight, and trade support.",
  keywords: [
    "about Sandeep Global",
    "global sourcing partner",
    "supplier sourcing",
    "freight coordination",
    "export support",
    "import export coordination",
    "ethical global trade",
  ],
};

const principles = [
  {
    title: "Thoughtful sourcing",
    description:
      "Match product requirements with suppliers and market needs before planning a shipment.",
  },
  {
    title: "Coordinated movement",
    description:
      "Bring freight planning and in-country transport considerations together across the route.",
  },
  {
    title: "Trade-ready details",
    description:
      "Keep product classification, export documents, and destination requirements in view.",
  },
];

export default function AboutUsPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              About Us
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Connecting sourcing, shipping, and global trade.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Sandeep Global helps businesses coordinate product sourcing,
              freight planning, export documentation, and delivery
              considerations through one connected trade process.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="approach-title"
        className="mx-auto max-w-7xl px-6 py-14 sm:py-16"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
            Our approach
          </p>
          <h2
            id="approach-title"
            className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Practical support from supplier to destination.
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </SubpageLayout>
  );
}
