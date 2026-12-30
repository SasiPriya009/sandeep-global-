import Image from "next/image";
import { Suspense } from "react";
import { Globe, Shield } from "lucide-react";
import MobileNavDrawer from "./components/mobile-nav-drawer";
import QuoteForm from "./components/quote-form";
import TradeHomeSections from "./components/trade-home-sections";
import { TradeResourcesSection } from "./components/trade-resources-section";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about-us" },
  { label: "Service", href: "#services" },
  { label: "Products", href: "#categories" },
  { label: "Global Network", href: "#footprint" },
  { label: "Trade Resources", href: "#resources" },
  { label: "Get a Quote", href: "#contact" },
];

export default function SandeepGlobalLanding() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900">
      <main>
        <header
          id="home"
          className="relative isolate min-h-[540px] overflow-hidden bg-slate-950 text-white lg:min-h-screen"
        >
          <nav
            aria-label="Main navigation"
            className="relative z-10 mx-auto w-full max-w-7xl border-b border-white/20 px-4 py-4 sm:px-6 sm:py-5"
          >
            <div className="flex items-center gap-6 sm:gap-10 lg:gap-14">
              <a
                href="#home"
                className="group flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
                aria-label="Sandeep Global home"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-slate-950 sm:h-9 sm:w-9">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                  </svg>
                </div>
                <div
                  className="flex flex-col leading-none"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  <span className="flex items-baseline font-serif tracking-wider">
                    <span className="bg-gradient-to-b from-yellow-100 via-amber-200 to-amber-300 bg-clip-text text-xl font-black italic text-transparent sm:text-2xl">
                      S
                    </span>
                    <span className="text-lg font-extrabold text-white sm:text-xl">
                      ANDEEP
                    </span>
                  </span>
                  <span className="mt-0.5 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-[9px] font-semibold tracking-[0.34em] text-transparent sm:text-[11px]">
                    GLOBAL
                  </span>
                </div>
              </a>
              <MobileNavDrawer links={navigationLinks} />
              <div className="hidden min-w-0 flex-1 lg:block">
                <div className="flex w-full items-center justify-end gap-4 whitespace-nowrap text-sm font-medium text-white/90">
                  {navigationLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="shrink-0 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="relative aspect-[16/10] w-full md:absolute md:inset-0 md:aspect-auto">
            <Image
              src="/hero-port.jpg?v=2"
              alt=""
              fill
              loading="eager"
              unoptimized
              sizes="100vw"
              className="object-cover object-center opacity-100"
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
              <div className="pt-4">
                <a
                  href="#categories"
                  className="inline-flex items-center rounded-lg border border-white/25 bg-slate-950/55 px-5 py-3 font-medium text-white backdrop-blur-md transition hover:bg-slate-900/75"
                >
                  Explore Product Catalogue
                </a>
              </div>
            </div>
          </section>
        </header>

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
          className="mx-auto grid scroll-mt-24 max-w-7xl gap-10 px-6 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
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
      <footer className="bg-slate-950 text-slate-200">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-7 px-6 py-8 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-x-12 lg:py-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Sandeep Global home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/10 text-amber-300">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-extrabold tracking-wider text-white">
                  SANDEEP
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.34em] text-amber-300">
                  GLOBAL
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Global sourcing, import-export support, and freight coordination
              for business shipments.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300">
              Quick Links
            </h2>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <a
                  href="#about-us"
                  className="transition-colors hover:text-white"
                >
                  Who We Are
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  className="transition-colors hover:text-white"
                >
                  Products
                </a>
              </li>
            </ul>
          </nav>

          <section aria-labelledby="founder-heading">
            <h2
              id="founder-heading"
              className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300"
            >
              Founder
            </h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
              <dt className="text-slate-400">Name</dt>
              <dd className="text-white">Sandeep Reddy</dd>
              <dt className="text-slate-400">Phone</dt>
              <dd>
                <a
                  href="tel:9133580476"
                  className="transition-colors hover:text-white"
                >
                  9133580476
                </a>
              </dd>
              <dt className="text-slate-400">Email</dt>
              <dd className="min-w-0">
                <a
                  href="mailto:sandeepreddy@gmail.com"
                  className="break-all transition-colors hover:text-white"
                >
                  sandeepreddy@gmail.com
                </a>
              </dd>
            </dl>
          </section>
        </div>

        <div className="border-t border-slate-800">
          <div className="mx-auto max-w-7xl px-6 py-4 text-center text-xs text-slate-400">
            <p>Sandeep Global © All Rights Reserved. Developed by Priya Developer.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
