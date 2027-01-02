import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Shield } from "lucide-react";
import QuoteForm from "./components/quote-form";
import SiteFooter from "./components/site-footer";
import SiteNavigation from "./components/site-navigation";
import TradeHomeSections from "./components/trade-home-sections";
import { TradeResourcesSection } from "./components/trade-resources-section";

export default function SandeepGlobalHome() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900">
      <header
        id="home"
        className="relative isolate overflow-hidden bg-[#102641] text-white"
      >
        <SiteNavigation />
        <div className="relative aspect-[16/10] w-full md:absolute md:inset-0 md:aspect-auto">
          <Image
            src="/hero-port.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hero-image-scrim pointer-events-none absolute inset-0"
          />
        </div>
        <section
          aria-labelledby="hero-title"
          className="relative z-10 mx-auto -mt-20 flex max-w-7xl items-center overflow-x-clip px-4 pt-10 pb-8 sm:mt-0 sm:px-6 sm:py-20 lg:min-h-[calc(100vh-124px)] lg:py-24"
        >
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-100 sm:text-sm">
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span>Global sourcing · freight · compliance</span>
            </div>
            <h1
              id="hero-title"
              className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-6xl"
            >
              Bridging Continents.
              <span className="mt-2 block text-blue-300">
                Streamlining Global Sourcing.
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
              One coordinated partner for product sourcing, compliant
              shipping, and dependable cross-border trade.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href="#categories"
                className="inline-flex items-center rounded-lg border border-white/25 bg-slate-950/55 px-5 py-3 font-medium text-white backdrop-blur-md transition hover:bg-slate-900/75"
              >
                Explore Product Catalogue
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg bg-[#D6B56D] px-5 py-3 font-semibold text-[#102641] transition hover:bg-[#E8D6A9]"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>
      </header>

      <main>
        <Suspense
          fallback={
            <section
              aria-label="Loading global trade information"
              className="min-h-96 bg-slate-50"
            />
          }
        >
          <TradeHomeSections />
        </Suspense>
        <TradeResourcesSection />
        <section
          id="contact"
          aria-labelledby="quote-title"
          className="mx-auto grid max-w-7xl scroll-mt-24 gap-10 px-6 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Get a Quote
            </p>
            <h2
              id="quote-title"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              Tell us what you need to move.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Share your product, route, and volume. Our team will review your
              request and follow up using your work email.
            </p>
          </div>
          <QuoteForm />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
