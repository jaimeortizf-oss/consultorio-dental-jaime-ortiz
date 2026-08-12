import type { Metadata } from "next";
import { protesisService } from "@/data/campaignServices";
import { buildServiceMetadata } from "@/lib/seo";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

export const metadata: Metadata = buildServiceMetadata(protesisService);

export default function ProtesisPage() {
  return <ServiceLandingPage service={protesisService} />;
}
