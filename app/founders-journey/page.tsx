import type { Metadata } from "next";
import Link from "next/link";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Founder's Journey | Sandeep Global",
  description:
    "Explore Sandeep Reddy's leadership journey in global trade, customs, logistics, and ethical import-export.",
  keywords: [
    "Sandeep Reddy founder journey",
    "global trade leadership",
    "ethical import export",
    "customs and logistics experience",
    "responsible global trade",
    "international sourcing experience",
  ],
};

const journey = [
  {
    step: "01",
    title: "A decade in global trade",
    description:
      "With more than a decade of leadership, Sandeep Reddy has built deep experience in customs and logistics, with a focus on bringing clarity to complex trade movements.",
  },
  {
    step: "02",
    title: "Learning through global sourcing",
    description:
      "Business trips abroad brought the work close to its source: finding machinery and specialized materials, and understanding the care needed to move them across borders.",
  },
  {
    step: "03",
    title: "Connecting every leg",
    description:
      "That hands-on perspective informs the coordination of exports across sea, air, and domestic channels, keeping sourcing, customs, and delivery in view together.",
  },
];

const values = [
  {
    title: "Ethical trade",
    description:
      "Build business on responsible decisions, clear documentation, and respect for the requirements of every market.",
  },
  {
    title: "Operational excellence",
    description:
      "Treat customs, logistics, and shipment planning as connected details that deserve care at every handoff.",
  },
  {
    title: "Trust through partnership",
    description:
      "Communicate clearly, coordinate thoughtfully, and work toward dependable long-term relationships.",
  },
];

export default function FoundersJourneyPage() {
  return (
    <SubpageLayout>
      <section className="overflow-hidden bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Founder&apos;s Journey
            </p>
            <h1 className="mt-4 text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Global trade is built on trust, one connection at a time.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              For Sandeep Reddy, the work spans more than moving goods. It
              brings together people, products, customs, and logistics with a
              commitment to ethical trade.
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              The experience behind the approach
            </p>
            <p className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
              Over a decade of leadership in global trade.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Deep experience in customs and logistics, shaped by international
              sourcing and export coordination.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="journey-title"
        className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16"
      >
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
            The journey
          </p>
          <h2
            id="journey-title"
            className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            From global sourcing to coordinated exports.
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            The path is grounded in practical experience: seeing sourcing
            opportunities abroad, then coordinating the customs and logistics
            that help products reach their destination.
          </p>
        </div>
        <ol className="grid gap-4">
          {journey.map((milestone) => (
            <li
              key={milestone.step}
              className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[3rem_1fr] sm:p-6"
            >
              <span className="text-sm font-semibold tracking-wide text-amber-700">
                {milestone.step}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-950">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {milestone.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              The vision
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Connect markets through ethical, dependable trade.
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              The aim is to make international trade more considered and
              coordinated—pairing sourcing decisions with customs knowledge
              and the realities of moving cargo by sea, air, and domestic
              routes.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
              Values in practice
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <h3 className="text-lg font-semibold text-slate-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <div className="flex flex-col gap-5 rounded-2xl bg-slate-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
              Continue the conversation
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Learn more about the founder.
            </h2>
          </div>
          <Link
            href="/founder-details"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-amber-400/50 px-5 py-3 text-sm font-semibold text-amber-300 transition-colors hover:bg-white/10"
          >
            Founder Details
          </Link>
        </div>
      </section>
    </SubpageLayout>
  );
}
