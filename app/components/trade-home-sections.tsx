import { FileCheck, Globe, Ship } from "lucide-react";
import ImageWithFallback from "./image-with-fallback";
import TradeNetworkMap from "./trade-network-map";
import { getLandingContent } from "../lib/landing-content";

const metricDefinitions = [
  {
    key: "sourcing_nations",
    label: "Sourcing nations",
    fallbackValue: "50+",
  },
  {
    key: "verified_suppliers",
    label: "Verified suppliers",
    fallbackValue: "1,000+",
  },
  {
    key: "tonnage_shipped",
    label: "Volume shipped",
    fallbackValue: "500k+",
  },
  {
    key: "on_time_delivery",
    label: "On-time deliveries",
    fallbackValue: "99.4%",
  },
];

const capabilities = [
  {
    id: "global-sourcing",
    title: "Global Strategic Sourcing",
    description: "Find suppliers and match products to your market.",
    icon: Globe,
    image: "/images/sourcing.jpg",
    imageAlt: "Supplier sourcing and product coordination",
  },
  {
    id: "maritime-freight",
    title: "End-to-End Maritime & Air Freight",
    description: "Plan routes and coordinate cargo by sea and air.",
    icon: Ship,
    image: "/images/logistics.jpg",
    imageAlt: "Cargo aircraft and sea containers freight hub",
  },
  {
    id: "trade-compliance",
    title: "Customs & Trade Compliance",
    description:
      "Manage product codes, export documents, and destination rules.",
    icon: FileCheck,
    image: "/images/qa.jpg",
    imageAlt: "Quality inspection and trade compliance documentation",
  },
];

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

export default async function TradeHomeSections() {
  const content = await getLandingContent();
  const categories =
    content.categories.length > 0 ? content.categories : [];
  const metricsByKey = new Map(
    content.metrics.map(({ metric_key, label, value }) => [
      metric_key,
      { label, value },
    ]),
  );

  return (
    <>
      <section
        aria-label="Trade performance metrics"
        className="bg-slate-950 text-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-7 sm:grid-cols-4 sm:gap-4 sm:py-8">
          {metricDefinitions.map(({ key, label, fallbackValue }) => {
            const metric = metricsByKey.get(key);
            return (
              <div key={key} className="border-l border-amber-400/50 pl-4">
                <p className="text-2xl font-medium tracking-tight text-amber-300 sm:text-3xl">
                  {metric?.value ?? fallbackValue}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-slate-300 sm:text-sm">
                  {metric?.label ?? label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="about-us"
        aria-labelledby="capabilities-title"
        className="mx-auto max-w-7xl px-6 pt-16 pb-8 sm:pt-20 sm:pb-10"
      >
        <div id="services" className="mb-9 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
            Global trade capabilities
          </p>
          <h2
            id="capabilities-title"
            className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            One partner across the supply chain.
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3 md:gap-5">
          {capabilities.map(
            ({ id, title, description, icon: Icon, image, imageAlt }) => (
              <article
                key={id}
                id={id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                {image && imageAlt && (
                  <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
                    <ImageWithFallback
                      src={image}
                      fallbackSrc="/images/logistics.jpg"
                      alt={imageAlt}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                )}
                <span className="flex h-11 w-11 items-center justify-center text-slate-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </article>
            ),
          )}
        </div>
      </section>

      <section
        id="categories"
        aria-labelledby="categories-title"
        className="bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-16 sm:pt-10 sm:pb-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Product catalogue
            </p>
            <h2
              id="categories-title"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              Our Global Export &amp; Sourcing Categories
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Explore broad product groups. Confirm classification and minimum
              order details for the exact product on your RFQ.
            </p>
          </div>

          {categories.length > 0 ? (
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
                      <h3 className="text-lg font-bold text-slate-900">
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
          ) : (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              No active catalog categories are currently published.
            </p>
          )}
        </div>
      </section>

      <section
        id="footprint"
        aria-labelledby="footprint-title"
        className="bg-slate-950 text-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Global trade footprint
            </p>
            <h2
              id="footprint-title"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Global Trade Footprint &amp; Shipping Corridors
            </h2>
          </div>

          <TradeNetworkMap />
        </div>
      </section>

    </>
  );
}

