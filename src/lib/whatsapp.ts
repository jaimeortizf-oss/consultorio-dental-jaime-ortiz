import { siteConfig } from "@/config/siteConfig";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const GENERIC_WHATSAPP_MESSAGE =
  "Hola Dr. Jaime Ortiz. Quisiera información sobre una consulta odontológica.";
