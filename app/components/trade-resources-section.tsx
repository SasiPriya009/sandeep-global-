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
      className="scroll-mt-24 border-t border-slate-200 bg-slate-50 pt-16 pb-8 sm:pt-20 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Trade Resources
            </p>
            <h2
              id="resources-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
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
                className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 border-l-4 border-l-amber-400 bg-white p-6 shadow-sm transition hover:border-amber-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-md bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.code}
                    </span>
                    <span
                      className="h-1.5 w-10 shrink-0 rounded-full bg-gradient-to-r from-amber-600 to-amber-300"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-950">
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

        <aside className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-slate-900 px-6 py-5 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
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
            className="inline-flex min-h-11 shrink-0 items-center rounded-lg border border-amber-400/50 bg-white/5 px-4 py-2.5 text-sm font-semibold text-amber-300 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Talk to our team
          </a>
        </aside>
      </div>
    </section>
  );
}
