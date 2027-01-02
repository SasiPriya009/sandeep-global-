import type { Metadata } from "next";
import Link from "next/link";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Compliance & Certifications | Sandeep Global",
  description:
    "Placeholder page outlining where Sandeep Global will publish verified trade licenses, ISO standards, and regulatory agreements when available.",
  keywords: [
    "Sandeep Global compliance",
    "trade licenses",
    "ISO standards",
    "regulatory agreements",
    "trade certifications",
  ],
};

const documentationAreas = [
  {
    title: "Trade Licenses & Registrations",
    description:
      "Business and trade registrations relevant to our import-export operations.",
    fields: [
      ["License or registration", "To be added after verification"],
      ["Issuing authority and jurisdiction", "To be added after verification"],
      ["Reference number and validity", "To be added after verification"],
    ],
  },
  {
    title: "ISO Standards",
    description:
      "Management-system standards and certification scopes, if and when applicable.",
    fields: [
      ["Standard and certified scope", "To be added after verification"],
      ["Certification body and certificate ID", "To be added after verification"],
      ["Issue and expiry dates", "To be added after verification"],
    ],
  },
  {
    title: "Regulatory Agreements",
    description:
      "Relevant regulatory approvals, agreements, and trade authorizations.",
    fields: [
      ["Agreement or authorization", "To be added after verification"],
      ["Authority, counterparty, and territory", "To be added after verification"],
      ["Reference and term", "To be added after verification"],
    ],
  },
] as const;

export default function ComplianceCertificationsPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Compliance &amp; Certifications
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Trade documentation, organized for review.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              This page is prepared to present applicable trade licenses, ISO
              standards, and regulatory agreements. Verified documentation and
              details will be added as they are approved for publication.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="documentation-title"
        className="mx-auto max-w-7xl px-6 py-14 sm:py-16"
      >
        <aside
          aria-label="Documentation status"
          className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950"
        >
          Placeholder page: no licenses, certifications, or regulatory
          agreements are currently represented as verified here.
        </aside>

        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
            Documentation areas
          </p>
          <h2
            id="documentation-title"
            className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Records to be published
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {documentationAreas.map((area) => (
            <article
              key={area.title}
              className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {area.description}
              </p>
              <dl className="mt-5 grid gap-4">
                {area.fields.map(([label, value]) => (
                  <div key={label} className="border-t border-slate-100 pt-3">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {label}
                    </dt>
                    <dd className="mt-1 break-words text-sm text-slate-700">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-slate-600">
          Need compliance information for a shipment?{" "}
          <Link
            href="/#contact"
            className="font-semibold text-blue-800 underline decoration-blue-800/40 underline-offset-4 hover:text-blue-950"
          >
            Send a trade inquiry
          </Link>
          .
        </p>
      </section>
    </SubpageLayout>
  );
}
