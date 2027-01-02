import type { Metadata } from "next";
import Link from "next/link";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Founder Details | Sandeep Global",
  description:
    "Contact Sandeep Reddy, founder of Sandeep Global, for inquiries about sourcing, logistics, and global trade.",
  keywords: [
    "Sandeep Reddy contact",
    "Sandeep Global founder details",
    "global trade inquiries",
    "sourcing and logistics contact",
  ],
};

export default function FounderDetailsPage() {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Founder Details
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Connect with Sandeep Reddy.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Reach out about sourcing, logistics, or global trade. To learn
              more about his leadership experience and vision, read the
              founder&apos;s journey.
            </p>
            <Link
              href="/founders-journey"
              className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Read the Founder&apos;s Journey
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="founder-profile-title"
        className="mx-auto max-w-7xl px-6 py-12 sm:py-16"
      >
        <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2
            id="founder-profile-title"
            className="text-2xl font-bold text-slate-950"
          >
            Sandeep Reddy
          </h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Phone
              </dt>
              <dd className="mt-1 text-slate-800">
                <a className="hover:text-amber-800" href="tel:9133580476">
                  9133580476
                </a>
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Email
              </dt>
              <dd className="mt-1 break-all text-slate-800">
                <a
                  className="hover:text-amber-800"
                  href="mailto:sandeepreddy@gmail.com"
                >
                  sandeepreddy@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </SubpageLayout>
  );
}
