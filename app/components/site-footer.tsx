import Link from "next/link";
import Image from "next/image";
import { Globe, Mail, Phone } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-[#102641] text-slate-200">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-8 px-6 py-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr] lg:gap-x-10 lg:py-12">
        <section aria-labelledby="footer-company-heading">
          <h2
            id="footer-company-heading"
            className="text-sm font-bold uppercase tracking-[0.16em] text-[#D6B56D]"
          >
            Company Info
          </h2>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-3"
            aria-label="Sandeep Global home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B56D]/50 bg-[#D6B56D]/10 text-[#D6B56D]">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-extrabold tracking-wider text-white">
                SANDEEP
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.34em] text-[#D6B56D]">
                GLOBAL
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
            Global sourcing, import-export support, and freight coordination
            for business shipments.
          </p>
          <div className="relative mt-5 aspect-[2.2/1] overflow-hidden rounded-xl border border-white/10">
            <Image
              src="/images/logistics.jpg"
              alt="Freight logistics and shipment coordination"
              fill
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </section>

        <nav aria-labelledby="footer-services-heading">
          <h2
            id="footer-services-heading"
            className="text-sm font-bold uppercase tracking-[0.16em] text-[#D6B56D]"
          >
            Services
          </h2>
          <ul className="mt-4 grid gap-3 text-sm">
            <li>
              <Link
                href="/services#international-trading"
                className="transition-colors hover:text-white"
              >
                International Trading
              </Link>
            </li>
            <li>
              <Link
                href="/services#global-sourcing"
                className="transition-colors hover:text-white"
              >
                Global Sourcing
              </Link>
            </li>
            <li>
              <Link
                href="/services#procurement-solutions"
                className="transition-colors hover:text-white"
              >
                Procurement Solutions
              </Link>
            </li>
            <li>
              <Link
                href="/services#vendor-development"
                className="transition-colors hover:text-white"
              >
                Vendor Development
              </Link>
            </li>
            <li>
              <Link
                href="/services#business-consultancy"
                className="transition-colors hover:text-white"
              >
                Business Consultancy
              </Link>
            </li>
            <li>
              <Link
                href="/services#logistics-title"
                className="transition-colors hover:text-white"
              >
                Logistics Coordination
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-links-heading">
          <h2
            id="footer-links-heading"
            className="text-sm font-bold uppercase tracking-[0.16em] text-[#D6B56D]"
          >
            Quick Links
          </h2>
          <ul className="mt-4 grid gap-3 text-sm">
            <li>
              <Link
                href="/about-us"
                className="transition-colors hover:text-white"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-white"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/support#tracking"
                className="transition-colors hover:text-white"
              >
                Shipment Tracking
              </Link>
            </li>
            <li>
              <Link
                href="/global-network"
                className="transition-colors hover:text-white"
              >
                Global Network
              </Link>
            </li>
            <li>
              <Link
                href="/insights"
                className="transition-colors hover:text-white"
              >
                Insights
              </Link>
            </li>
            <li>
              <Link
                href="/compliance-certifications"
                className="transition-colors hover:text-white"
              >
                Compliance &amp; Certifications
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-white"
              >
                Contact &amp; Business Enquiries
              </Link>
            </li>
          </ul>
        </nav>

        <section aria-labelledby="footer-contact-heading">
          <h2
            id="footer-contact-heading"
            className="text-sm font-bold uppercase tracking-[0.16em] text-[#D6B56D]"
          >
            Contact
          </h2>
          <ul className="mt-4 grid gap-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B56D]"
                aria-hidden="true"
              />
              <a
                href="tel:9133580476"
                className="transition-colors hover:text-white"
              >
                +91 9133580476
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B56D]"
                aria-hidden="true"
              />
              <a
                href="mailto:sandeepreddy@gmail.com"
                className="break-all transition-colors hover:text-white"
              >
                sandeepreddy@gmail.com
              </a>
            </li>
            <li>
              <Link
                href="/contact"
                className="mt-1 inline-flex items-center rounded-lg border border-[#D6B56D]/60 px-4 py-2.5 font-semibold text-[#E8D6A9] transition-colors hover:bg-white/10 hover:text-white"
              >
                Send an enquiry
              </Link>
            </li>
          </ul>
        </section>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-4 text-center text-xs text-slate-400">
          <p>Sandeep Global © All Rights Reserved. Developed by Priya Developer.</p>
        </div>
      </div>
    </footer>
  );
}
