"use client";

import { GENERIC_WHATSAPP_MESSAGE, buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

interface WhatsAppButtonProps {
  message?: string;
  event?: AnalyticsEvent;
}

export function WhatsAppButton({ message = GENERIC_WHATSAPP_MESSAGE, event }: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agenda tu cita por WhatsApp"
      onClick={() => {
        trackEvent("click_whatsapp");
        if (event) trackEvent(event);
      }}
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-full bg-whatsapp px-4 py-4 text-white shadow-lg shadow-black/15 transition-transform hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline-block">
        Agenda tu cita
      </span>
    </a>
  );
}
