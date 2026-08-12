import type { Metadata } from "next";
import { resinasService } from "@/data/campaignServices";
import { buildServiceMetadata } from "@/lib/seo";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

export const metadata: Metadata = buildServiceMetadata(resinasService);

export default function ResinasPage() {
  return <ServiceLandingPage service={resinasService} />;
}
