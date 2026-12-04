import type { MetadataRoute } from "next";
import { BRAND } from "@/data/brand";
import { CAMPAIGN_CATEGORIES } from "@/data/campaigns";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/campaigns",
    "/portfolio",
    "/contact",
    "/book",
  ].map((route) => ({
    url: `${BRAND.siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const campaignRoutes = CAMPAIGN_CATEGORIES.flatMap((cat) => [
    {
      url: `${BRAND.siteUrl}/campaigns/${cat.slug}`,
      lastModified: new Date(),
    },
    ...cat.projects.map((p) => ({
      url: `${BRAND.siteUrl}/campaigns/${cat.slug}/${p.slug}`,
      lastModified: new Date(),
    })),
  ]);

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${BRAND.siteUrl}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...campaignRoutes, ...serviceRoutes];
}
