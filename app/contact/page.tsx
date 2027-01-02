import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Suspense } from "react";
import BusinessEnquiryForm, {
  type EnquiryPath,
} from "../components/business-enquiry-form";
import SubpageLayout from "../components/subpage-layout";

export const metadata: Metadata = {
  title: "Contact & Business Enquiries | Sandeep Global",
  description:
    "Contact Sandeep Global as a buyer, supplier, or business partner. Send company details, requirements, target markets, and estimated business scale.",
  keywords: [
    "Sandeep Global contact",
    "buyer enquiry",
    "supplier partnership enquiry",
    "business partner enquiry",
    "global trade contact",
    "procurement enquiry",
  ],
};

const enquiryPaths: {
  value: EnquiryPath;
  title: string;
  description: string;
}[] = [
  {
    value: "buyer",
    title: "Buyer enquiries",
    description:
      "Discuss product sourcing, procurement support, and trade requirements for your target market.",
  },
  {
    value: "supplier",
    title: "Supplier enquiries",
    description:
      "Introduce your products, supply capabilities, and interest in developing a supplier relationship.",
  },
  {
    value: "business_partner",
    title: "Business partner enquiries",
    description:
      "Explore a commercial partnership, consultancy engagement, or other collaboration.",
  },
];

const targetMarkets = ["India", "China", "USA", "Europe"] as const;
type SearchParamValue = string | string[] | undefined;

function isEnquiryPath(value: string | undefined): value is EnquiryPath {
  return value === "buyer" || value === "supplier" || value === "business_partner";
}

function isTargetMarket(
  value: string | undefined,
): value is (typeof targetMarkets)[number] {
  return targetMarkets.some((market) => market === value);
}

function firstSearchValue(value: SearchParamValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

type ContactSearchParams = {
  type?: SearchParamValue;
  market?: SearchParamValue;
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<ContactSearchParams>;
}) {
  return (
    <SubpageLayout>
      <section className="border-b border-slate-200 bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
              Contact &amp; Business Enquiries
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl lg:text-5xl">
              Start with the right business conversation.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Choose the enquiry path that fits your role. Tell us about your
              company, requirement, target market, and estimated business scale.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="enquiry-paths-title"
        className="mx-auto max-w-7xl px-6 py-12 sm:py-14"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            Separate enquiry paths
          </p>
          <h2
            id="enquiry-paths-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            How would you like to work with us?
          </h2>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {enquiryPaths.map((path) => (
            <article
              key={path.value}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <h3 className="text-lg font-semibold text-[#102641]">
                {path.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {path.description}
              </p>
              <Link
                href={`/contact?type=${path.value}#enquiry-form`}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#245B9E] hover:text-[#102641] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B9E]"
              >
                Continue as {path.value === "business_partner" ? "partner" : path.value}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Suspense
        fallback={
          <section
            aria-label="Loading business enquiry form"
            className="min-h-[520px] bg-[#F5F7FA]"
          />
        }
      >
        <ContactEnquirySection searchParams={searchParams} />
      </Suspense>
    </SubpageLayout>
  );
}

async function ContactEnquirySection({
  searchParams,
}: {
  searchParams: Promise<ContactSearchParams>;
}) {
  const params = await searchParams;
  const selectedType = firstSearchValue(params.type);
  const selectedMarket = firstSearchValue(params.market);
  const initialEnquiryPath = isEnquiryPath(selectedType)
    ? selectedType
    : "buyer";
  const initialMarket = isTargetMarket(selectedMarket) ? selectedMarket : "";

  return (
    <section
      aria-labelledby="contact-form-title"
      className="border-y border-slate-200 bg-[#F5F7FA] px-6 py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div
          id="enquiry-form"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <h2
            id="contact-form-title"
            className="text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
          >
            Send your business enquiry
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Required fields are marked by the form. Your details are sent to our
            team by email for follow-up.
          </p>
          <div className="mt-7">
            <BusinessEnquiryForm
              initialEnquiryPath={initialEnquiryPath}
              initialMarket={initialMarket}
            />
          </div>
        </div>

        <aside
          aria-labelledby="official-contact-title"
          className="rounded-2xl bg-[#102641] p-6 text-white sm:p-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D6B56D]">
            Official contact
          </p>
          <h2
            id="official-contact-title"
            className="mt-3 text-2xl font-semibold"
          >
            Sandeep Reddy
          </h2>
          <p className="mt-2 text-sm text-slate-200">
            For direct business and partnership enquiries.
          </p>
          <dl className="mt-6 grid gap-4 border-t border-white/15 pt-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[#E8D6A9]">
                Phone
              </dt>
              <dd className="mt-2">
                <a
                  href="tel:9133580476"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#E8D6A9]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  9133580476
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[#E8D6A9]">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href="mailto:sandeepreddy@gmail.com"
                  className="inline-flex items-center gap-2 break-all text-sm font-medium text-white hover:text-[#E8D6A9]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  sandeepreddy@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
