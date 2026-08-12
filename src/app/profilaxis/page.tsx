import type { Metadata } from "next";
import { profilaxisService } from "@/data/campaignServices";
import { buildServiceMetadata } from "@/lib/seo";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

export const metadata: Metadata = buildServiceMetadata(profilaxisService);

export default function ProfilaxisPage() {
  return <ServiceLandingPage service={profilaxisService} />;
}
