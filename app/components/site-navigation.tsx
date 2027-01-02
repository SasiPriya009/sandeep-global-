import Link from "next/link";
import MobileNavDrawer from "./mobile-nav-drawer";
import DesktopMoreMenu from "./desktop-more-menu";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Shipment Tracking", href: "/support#tracking" },
  { label: "Compliance", href: "/compliance-certifications" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Global Network", href: "/global-network" },
  { label: "Industries", href: "/#industries" },
  { label: "How We Work", href: "/#how-we-work" },
  { label: "Trade Resources", href: "/#resources" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Partner With Us", href: "/#partner-with-us" },
  { label: "Insights", href: "/insights" },
  { label: "Contact & Business Enquiries", href: "/contact" },
  { label: "Founder's Journey", href: "/founders-journey" },
  { label: "Founder Details", href: "/founder-details" },
];

const primaryDesktopNavigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Shipment Tracking", href: "/support#tracking" },
];
const moreNavigationLinks = navigationLinks.filter(
  (link) =>
    !primaryDesktopNavigationLinks.some(
      (primaryLink) => primaryLink.href === link.href,
    ),
);

export default function SiteNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="relative z-10 mx-auto w-full max-w-7xl border-b border-white/20 px-4 py-4 sm:px-6 sm:py-5"
    >
      <div className="flex items-center gap-6 sm:gap-10 lg:gap-14">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
          aria-label="Sandeep Global home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B56D]/50 bg-[#D6B56D]/10 text-[#D6B56D] transition-colors group-hover:bg-[#D6B56D] group-hover:text-[#102641] sm:h-9 sm:w-9">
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
              <span className="bg-gradient-to-b from-[#F5F7FA] via-[#E8D6A9] to-[#D6B56D] bg-clip-text text-xl font-black italic text-transparent sm:text-2xl">
                S
              </span>
              <span className="text-lg font-extrabold text-white sm:text-xl">
                ANDEEP
              </span>
            </span>
            <span className="mt-0.5 bg-gradient-to-r from-[#E8D6A9] via-[#D6B56D] to-[#B08D49] bg-clip-text text-[9px] font-semibold tracking-[0.34em] text-transparent sm:text-[11px]">
              GLOBAL
            </span>
          </div>
        </Link>
        <MobileNavDrawer links={navigationLinks} />
        <div className="hidden min-w-0 flex-1 lg:block">
          <div className="flex w-full items-center justify-end gap-2 whitespace-nowrap text-sm font-medium text-white/90 xl:gap-4">
            {primaryDesktopNavigationLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="shrink-0 rounded-md px-2 py-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {link.label}
              </Link>
            ))}
            <DesktopMoreMenu links={moreNavigationLinks} />
          </div>
        </div>
      </div>
    </nav>
  );
}
