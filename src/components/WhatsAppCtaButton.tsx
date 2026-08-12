"use client";

import type { ReactNode } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

interface WhatsAppCtaButtonProps {
  message: string;
  children: ReactNode;
  event?: AnalyticsEvent;
  className?: string;
  showIcon?: boolean;
}

export function WhatsAppCtaButton({
  message,
  children,
  event,
  className,
  showIcon = true,
}: WhatsAppCtaButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackEvent("click_whatsapp");
        if (event) trackEvent(event);
      }}
      className={className}
    >
      {showIcon && <WhatsAppIcon className="h-5 w-5 shrink-0" />}
      {children}
    </a>
  );
}
