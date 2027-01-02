import type { Metadata } from "next";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  ClipboardCheck,
  Mail,
  Phone,
  Plane,
  Truck,
} from "lucide-react";
import SubpageLayout from "../components/subpage-layout";
import TrackingLookup from "../components/tracking-lookup";

export const metadata: Metadata = {
  title: "Shipment Tracking & Support | Sandeep Global",
  description:
    "Track a shipment, review freight and customs documentation support, and contact Sandeep Global for customer assistance.",
  keywords: [
    "shipment tracking",
    "freight support",
    "customs documentation support",
    "international shipment help",
    "Sandeep Global customer support",
  ],
};

const supportServices = [
  {
    title: "Air freight coordination",
    description:
      "Discuss air-freight options, shipment readiness, documentation, and handoffs for time-sensitive cargo.",
    icon: Plane,
  },
  {
    title: "Ocean freight coordination",
    description:
      "Plan sea-freight movements and container requirements around cargo, route, timing, and destination needs.",
    icon: Anchor,
  },
  {
    title: "Customs documentation support",
    description:
      "Coordinate document preparation and communication with the relevant customs broker or service provider.",
    icon: ClipboardCheck,
  },
  {
    title: "Domestic & destination delivery",
    description:
      "Discuss pickup, port or warehouse transfers, and destination-side transport as part of the wider shipment plan.",
    icon: Truck,
  },
];

export default function SupportPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Customer support
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl lg:text-5xl">
              Shipment updates and trade support, in one place.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Check the latest carrier status, explore freight and customs
              documentation coordination, or contact our team for assistance.
            </p>
          </div>
        </div>
      </section>

      <section
        id="tracking"
        aria-labelledby="tracking-title"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 sm:py-16"
      >
        <div className="mb-7 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            Shipment lookup
          </p>
          <h2
            id="tracking-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            Track your shipment
          </h2>
        </div>
        <TrackingLookup />
      </section>

      <section
        aria-labelledby="support-services-title"
        className="border-y border-slate-200 bg-[#F5F7FA] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
                Freight &amp; customs support
              </p>
              <h2
                id="support-services-title"
                className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
              >
                What can we help coordinate?
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#245B9E] hover:text-[#102641]"
            >
              Explore all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {supportServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#245B9E]/10 text-[#245B9E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#102641]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Service scope and availability depend on the shipment, route, and
            local requirements. Customs documentation coordination is not legal
            advice or a guarantee of customs clearance.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="support-contact-title"
        className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            Need a person?
          </p>
          <h2
            id="support-contact-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            Contact Sandeep Global support
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Share your tracking number and a short description of the issue.
            Please do not send passwords, payment-card details, or other
            sensitive information.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href="tel:9133580476"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#245B9E] hover:text-[#102641]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              9133580476
            </a>
            <a
              href="mailto:sandeepreddy@gmail.com"
              className="inline-flex min-h-10 items-center gap-2 break-all text-sm font-semibold text-[#245B9E] hover:text-[#102641]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              sandeepreddy@gmail.com
            </a>
          </div>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#102641] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#183858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
        >
          Send a support enquiry
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </SubpageLayout>
  );
}
