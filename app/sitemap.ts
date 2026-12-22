import { profiles } from "./subsidiaries/profiles";
import type { MetadataRoute } from "next";
import { query } from "@/db/client";

const SITE_URL = "https://www.fbrightventures.co.ke";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${SITE_URL}/subsidiaries`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...profiles.map(({ slug }) => ({
      url: `${SITE_URL}/subsidiaries/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.6 },
  ];

  try {
    const res = await query<{ id: number; created_at: string }>(
      `SELECT id, created_at FROM products WHERE status = 'active' ORDER BY id`
    );
    const productRoutes: MetadataRoute.Sitemap = res.rows.map((p) => ({
      url: `${SITE_URL}/products/${p.id}`,
      lastModified: p.created_at ? new Date(p.created_at) : undefined,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
    return [...staticRoutes, ...productRoutes];
  } catch {
    // DB unavailable (build/prerender) — static routes are still valid.
    return staticRoutes;
  }
}
