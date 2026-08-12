import type { Metadata } from "next";
import type { CampaignService } from "@/data/campaignServices";
import { siteConfig } from "@/config/siteConfig";

export function buildServiceMetadata(service: CampaignService): Metadata {
  const path = `/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_EC",
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      title: service.metaTitle,
      description: service.metaDescription,
    },
    twitter: {
      card: "summary",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}
