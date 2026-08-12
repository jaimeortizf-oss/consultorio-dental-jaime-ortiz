import type { Metadata } from "next";
import { aclaramientoService } from "@/data/campaignServices";
import { buildServiceMetadata } from "@/lib/seo";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

export const metadata: Metadata = buildServiceMetadata(aclaramientoService);

export default function AclaramientoPage() {
  return <ServiceLandingPage service={aclaramientoService} />;
}
