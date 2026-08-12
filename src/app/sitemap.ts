import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { campaignServices } from "@/data/campaignServices";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...campaignServices.map((service) => ({
      url: `${siteConfig.url}/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
