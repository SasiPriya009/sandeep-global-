import ImageWithFallback from "./image-with-fallback";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLandingContent } from "../lib/landing-content";

type ProductCatalogueSectionProps = {
  variant?: "catalogue" | "industries";
};

const categoryFallbackImages: Record<string, string> = {
  "agricultural-bulk-commodities": "/images/category-agriculture.svg",
  "industrial-materials-metals": "/images/category-industrial.svg",
  "chemicals-polymers": "/images/category-chemicals.svg",
  "textiles-apparel": "/images/category-textiles.svg",
  "engineering-machinery-parts": "/images/category-engineering.svg",
  "renewable-energy-electricals": "/images/category-renewables.svg",
};

const categoryImageSources: Record<string, string> = {
  "agricultural-bulk-commodities":
    "https://i.ibb.co/k2QKSdp0/rs-riduan-dcn4xq-KLQTI-unsplash.jpg",
  "industrial-materials-metals":
    "https://i.ibb.co/6cW05wbs/gardenmaintenance7-aluminum-2065901-1920.jpg",
  "chemicals-polymers":
    "https://i.ibb.co/5XF54cTp/pexels-ron-lach-10187634.jpg",
  "textiles-apparel":
    "https://i.ibb.co/Z1grk79G/equalstock-dh1-EDCi-Q6lg-unsplash.jpg",
  "engineering-machinery-parts":
    "https://i.ibb.co/qLKvPPcM/homa-appliances-p-WUy-HVJg-Lhg-unsplash.jpg",
  "renewable-energy-electricals":
    "https://i.ibb.co/bSw3Rbw/zbynek-burival-V4-ZYJZJ3-W4-M-unsplash.jpg",
};

const categoryImageAlt: Record<string, string> = {
  "agricultural-bulk-commodities": "Farmers cultivating rice in a field",
  "industrial-materials-metals": "Coiled metal stock stored in a warehouse",
  "chemicals-polymers": "Laboratory glassware with chemical solutions",
  "textiles-apparel": "Workers operating sewing machines in a textile factory",
  "engineering-machinery-parts": "Automated industrial production machinery",
  "renewable-energy-electricals": "Rows of solar panels in a field",
};

export default async function ProductCatalogueSection({
  variant = "catalogue",
}: ProductCatalogueSectionProps) {
  const content = await getLandingContent();
  const categories =
    content.categories.length > 0 ? content.categories : [];
  const isIndustriesView = variant === "industries";

  return (
    <section
      id={isIndustriesView ? "industries" : "categories"}
      aria-labelledby="categories-title"
      className="scroll-mt-24 bg-[#F5F7FA]"
    >
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-16 sm:pt-10 sm:pb-20">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#245B9E]">
            {isIndustriesView ? "Industries" : "Product catalogue"}
          </p>
          <h2
            id="categories-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#102641] sm:text-4xl"
          >
            {isIndustriesView
              ? "Industries and sourcing sectors."
              : "Our global export and sourcing categories."}
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            {isIndustriesView
              ? "Explore the industrial sectors and product groups we support. Confirm product specifications, classification, and order details for each opportunity."
              : "Explore broad product groups. Confirm classification and minimum order details for the exact product on your RFQ."}
          </p>
        </div>

        {categories.length > 0 ? (
          <>
            <aside className="mb-8 grid gap-6 rounded-2xl bg-[#102641] p-6 text-white sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6B56D]">
                  Market demand spotlight
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  Explore sectors for your target market.
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Demand and availability vary by destination and
                  specification. Browse the sectors we support, then share
                  your route and volume for a tailored review.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {categories.slice(0, 3).map((category) => (
                    <li
                      key={category.slug}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100"
                    >
                      {category.name}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#245B9E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E4D84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:whitespace-nowrap"
              >
                Discuss your market
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const fallbackSrc =
                  categoryFallbackImages[category.slug] ??
                  "/images/category-industrial.svg";
                const imageSrc =
                  categoryImageSources[category.slug] ??
                  category.hero_image_url ??
                  fallbackSrc;

                return (
                  <article
                    key={category.slug}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                      <ImageWithFallback
                        key={`${category.slug}-${imageSrc}`}
                        src={imageSrc}
                        fallbackSrc={fallbackSrc}
                        alt={
                          categoryImageAlt[category.slug] ??
                          `${category.name} export and sourcing`
                        }
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-[#102641]">
                        {category.name}
                      </h3>
                      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            HS reference
                          </dt>
                          <dd className="mt-1 font-medium text-slate-800">
                            {category.hs_code_range ?? "Confirm by product"}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            MOQ
                          </dt>
                          <dd className="mt-1 font-medium text-slate-800">
                            {category.default_moq ?? "Confirm on RFQ"}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            No active catalog categories are currently published.
          </p>
        )}
      </div>
    </section>
  );
}
