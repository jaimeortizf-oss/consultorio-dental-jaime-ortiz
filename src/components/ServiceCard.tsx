"use client";

import Link from "next/link";
import type { Service } from "@/data/services";
import { campaignServiceByServiceId } from "@/data/campaignServices";
import { selectServiceAndScroll } from "@/lib/appointmentStore";
import { ServiceIconGlyph } from "@/components/icons";
import { WhatsAppCtaButton } from "@/components/WhatsAppCtaButton";

export function ServiceCard({ service }: { service: Service }) {
  const campaign = campaignServiceByServiceId[service.id];

  return (
    <div className="group flex flex-col rounded-2xl border border-border bg-white/70 p-6 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <ServiceIconGlyph icon={service.icono} className="h-6 w-6" />
        </div>
        {campaign?.precio && (
          <span className="rounded-full bg-accent-light/40 px-3 py-1 text-xs font-semibold text-accent">
            {campaign.precio.monto}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
        {service.nombre}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65">
        {service.descripcion}
      </p>

      {campaign ? (
        <div className="mt-5 flex items-center gap-2">
          <Link
            href={`/${campaign.slug}`}
            className="flex-1 rounded-full bg-brand px-5 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Conocer más
          </Link>
          <WhatsAppCtaButton
            message={campaign.mensajeWhatsApp}
            event={campaign.clickEvent}
            showIcon
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand text-brand transition-colors hover:bg-brand hover:text-white [&>svg]:h-4.5 [&>svg]:w-4.5"
          >
            <span className="sr-only">Consultar {service.nombre} por WhatsApp</span>
          </WhatsAppCtaButton>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => selectServiceAndScroll(service.id)}
          className="mt-5 self-start rounded-full border border-brand px-5 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          Consultar
        </button>
      )}
    </div>
  );
}
