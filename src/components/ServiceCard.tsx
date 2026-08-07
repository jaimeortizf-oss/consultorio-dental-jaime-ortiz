"use client";

import type { Service } from "@/data/services";
import { selectServiceAndScroll } from "@/lib/appointmentStore";
import { ServiceIconGlyph } from "@/components/icons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-border bg-white/70 p-6 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
        <ServiceIconGlyph icon={service.icono} className="h-6 w-6" />
      </div>

      <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
        {service.nombre}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65">
        {service.descripcion}
      </p>

      <button
        type="button"
        onClick={() => selectServiceAndScroll(service.id)}
        className="mt-5 self-start rounded-full border border-brand px-5 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
      >
        Consultar
      </button>
    </div>
  );
}
