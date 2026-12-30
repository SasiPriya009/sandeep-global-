import "server-only";

import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";

export type TradeCategory = {
  slug: string;
  name: string;
  hs_code_range: string | null;
  default_moq: string | null;
  hero_image_url: string | null;
};

export type TradeMetric = {
  metric_key: string;
  label: string;
  value: string;
};

export type LandingContent = {
  categories: TradeCategory[];
  metrics: TradeMetric[];
};

export const fallbackCategories: TradeCategory[] = [
  {
    slug: "agricultural-bulk-commodities",
    name: "Agricultural & Bulk Commodities",
    hs_code_range: null,
    default_moq: null,
    hero_image_url: "/images/category-agriculture.svg",
  },
  {
    slug: "industrial-materials-metals",
    name: "Industrial Materials & Metals",
    hs_code_range: null,
    default_moq: null,
    hero_image_url: "/images/category-industrial.svg",
  },
  {
    slug: "chemicals-polymers",
    name: "Chemicals & Polymers",
    hs_code_range: null,
    default_moq: null,
    hero_image_url: "/images/category-chemicals.svg",
  },
  {
    slug: "textiles-apparel",
    name: "Textiles & Apparel",
    hs_code_range: null,
    default_moq: null,
    hero_image_url: "/images/category-textiles.svg",
  },
  {
    slug: "engineering-machinery-parts",
    name: "Engineering & Machinery Parts",
    hs_code_range: null,
    default_moq: null,
    hero_image_url: "/images/category-engineering.svg",
  },
  {
    slug: "renewable-energy-electricals",
    name: "Renewable Energy & Electricals",
    hs_code_range: null,
    default_moq: null,
    hero_image_url: "/images/category-renewables.svg",
  },
];

export const getLandingContent = cache(async (): Promise<LandingContent> => {
  await connection();

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseSecretKey) {
    return { categories: fallbackCategories, metrics: [] };
  }

  const supabase = createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const [categoriesResult, metricsResult] = await Promise.all([
    supabase
      .from("categories")
      .select("slug, name, hs_code_range, default_moq, hero_image_url")
      .eq("is_active", true)
      .order("sort_order"),
    supabase
      .from("trade_metrics")
      .select("metric_key, label, value")
      .eq("is_active", true)
      .order("sort_order"),
  ]);

  const queryErrors = [categoriesResult.error, metricsResult.error].filter(
    (error) => error !== null,
  );

  if (queryErrors.length > 0) {
    console.error(
      "Unable to load public trade content from Supabase.",
      queryErrors.map((error) => ({ code: error.code })),
    );
  }

  return {
    categories: categoriesResult.error
      ? fallbackCategories
      : categoriesResult.data,
    metrics: metricsResult.error ? [] : metricsResult.data,
  };
});
