import {
  ArrowLeftRight,
  ClipboardCheck,
  FileCheck,
} from "lucide-react";

interface TradeGuide {
  id: string;
  code: string;
  title: string;
  summary: string;
  icon: typeof FileCheck;
}

const TRADE_GUIDES: TradeGuide[] = [
  {
    id: "hs-codes",
    code: "HS & TARIFFS",
    title: "HS Code & Tariff Classification",
    summary:
      "Confirm product headings, preferential origin rules, and landed-duty exposure before locking a quote.",
    icon: FileCheck,
  },
  {
    id: "incoterms",
    code: "INCOTERMS 2020",
    title: "EXW, FOB, CIF & DDP Guide",
    summary:
      "Clarify freight, insurance, customs responsibilities, and where risk transfers between buyer and seller.",
    icon: ArrowLeftRight,
  },
  {
    id: "customs-docs",
    code: "COMPLIANCE",
    title: "Export & Customs Documentation",
    summary:
      "Keep shipment documents consistent and identify certificates required for the product and destination.",
    icon: ClipboardCheck,
  },
];

export function TradeResourcesSection() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="scroll-mt-24 border-t border-slate-200 bg-[#F5F7FA] pt-16 pb-8 sm:pt-20 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#245B9E]">
              Trade Resources
            </p>
            <h2
              id="resources-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#102641] sm:text-3xl"
            >
              Practical playbooks before you book.
            </h2>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
            Review practical guidance on classification, shipping terms, and
            export documents before planning a shipment.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {TRADE_GUIDES.map((guide) => {
            const Icon = guide.icon;

            return (
              <article
                key={guide.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 border-l-4 border-l-[#D6B56D] bg-white p-6 shadow-sm transition hover:border-[#B08D49]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-md bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#245B9E]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.code}
                    </span>
                    <span
                      className="h-1.5 w-10 shrink-0 rounded-full bg-gradient-to-r from-[#B08D49] to-[#D6B56D]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#102641]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {guide.summary}
                  </p>
                </div>

              </article>
            );
          })}
        </div>

        <aside className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#102641] px-6 py-5 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B56D]">
              Trade Desk Support
            </p>
            <h3 className="mt-1 text-lg font-semibold">
              Need help with HS codes or Incoterms?
            </h3>
            <p className="text-sm text-slate-300">
              Share your shipment details and our team will map the next step.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#245B9E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Talk to our team
          </a>
        </aside>
      </div>
    </section>
  );
}
