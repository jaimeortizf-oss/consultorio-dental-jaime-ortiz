// IDs reales: colocarlos como variables de entorno en Vercel (Project Settings → Environment
// Variables) y localmente en .env.local — ver .env.example. No hay IDs hardcodeados a propósito.
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

export type AnalyticsEvent =
  | "click_whatsapp"
  | "click_whatsapp_profilaxis"
  | "click_whatsapp_resina"
  | "click_whatsapp_aclaramiento"
  | "click_whatsapp_protesis"
  | "click_agendar"
  | "view_profilaxis"
  | "view_resinas"
  | "view_aclaramiento"
  | "view_protesis";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
}
