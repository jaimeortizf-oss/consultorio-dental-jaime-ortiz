import { siteConfig } from "@/config/siteConfig";
import { GENERIC_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { ToothIcon } from "@/components/icons";
import { WhatsAppCtaButton } from "@/components/WhatsAppCtaButton";

const SERVICE_LINE =
  "Profilaxis dental · Restauraciones con resina · Prótesis dentales · Aclaramiento dental";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:py-28">
        <div className="animate-fade-in-up">
          <span className="inline-block rounded-full bg-card px-4 py-1.5 text-xs font-semibold tracking-wide text-brand uppercase">
            Odontología en Guayaquil
          </span>

          <h1 className="mt-5 font-heading text-4xl leading-tight font-semibold text-foreground sm:text-5xl md:text-[3.4rem]">
            Cuida tu sonrisa con atención odontológica personalizada
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/70">
            {SERVICE_LINE}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppCtaButton
              message={GENERIC_WHATSAPP_MESSAGE}
              event="click_agendar"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-center text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              Agendar por WhatsApp
            </WhatsAppCtaButton>
            <a
              href="#servicios"
              className="rounded-full border border-border bg-white/60 px-7 py-3.5 text-center text-base font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
            >
              Ver servicios
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/70">
            <li className="flex items-center gap-1.5">
              <span>📍</span>
              {siteConfig.city}
            </li>
            <li className="flex items-center gap-1.5">
              <span className="text-brand">✓</span>
              Atención con cita previa
            </li>
          </ul>
        </div>

        <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
          <div className="absolute inset-0 rounded-full bg-brand/10" />
          <div className="absolute inset-8 rounded-full bg-accent-light/40" />
          <div className="absolute inset-16 rounded-full border border-brand/20" />
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-xl shadow-brand/10 sm:h-52 sm:w-52">
            <ToothIcon className="h-20 w-20 text-brand sm:h-24 sm:w-24" strokeWidth={1.2} />
          </div>
        </div>
      </div>
    </section>
  );
}
