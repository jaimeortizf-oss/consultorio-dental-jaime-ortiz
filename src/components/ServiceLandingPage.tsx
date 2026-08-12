import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { testimonials } from "@/data/testimonials";
import type { CampaignService } from "@/data/campaignServices";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppCtaButton } from "@/components/WhatsAppCtaButton";
import { TrackPageView } from "@/components/TrackPageView";
import { FAQ } from "@/components/FAQ";
import { Location } from "@/components/Location";
import { ServiceIconGlyph } from "@/components/icons";

function RepeatedCta({ service }: { service: CampaignService }) {
  return (
    <section className="bg-brand">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 py-12 text-center sm:px-8">
        <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
          ¿Listo para tu {service.nombreCorto.toLowerCase()}?
        </h2>
        <WhatsAppCtaButton
          message={service.mensajeWhatsApp}
          event={service.clickEvent}
          className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
        >
          {service.ctaLabel}
        </WhatsAppCtaButton>
      </div>
    </section>
  );
}

export function ServiceLandingPage({ service }: { service: CampaignService }) {
  const relatedTestimonials = service.testimonioIndices
    .map((i) => testimonials[i])
    .filter(Boolean);

  return (
    <>
      <Header />
      <TrackPageView event={service.viewEvent} />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-1.5 text-xs text-foreground/50">
            <Link href="/" className="hover:text-brand">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/#servicios" className="hover:text-brand">
              Servicios
            </Link>
            <span>/</span>
            <span className="text-foreground/70">{service.nombreCorto}</span>
          </nav>

          <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <ServiceIconGlyph icon={service.icono} className="h-6 w-6" />
          </div>

          <h1 className="mt-5 font-heading text-3xl leading-tight font-semibold text-foreground sm:text-4xl md:text-5xl">
            {service.tituloPagina}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/70">
            {service.resumen}
          </p>

          {service.precio && (
            <div className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border border-border bg-card px-6 py-4">
              <span className="font-heading text-3xl font-semibold text-brand">
                {service.precio.monto}
              </span>
              {service.precio.etiqueta && (
                <span className="text-sm font-medium text-accent">{service.precio.etiqueta}</span>
              )}
            </div>
          )}
          {service.precioNota && (
            <p className="mt-2 max-w-md text-xs text-foreground/50">{service.precioNota}</p>
          )}

          <div className="mt-6">
            <WhatsAppCtaButton
              message={service.mensajeWhatsApp}
              event={service.clickEvent}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              {service.ctaLabel}
            </WhatsAppCtaButton>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/65">
            <span className="flex items-center gap-1.5">📍 {siteConfig.city}</span>
            <span className="flex items-center gap-1.5">✓ Atención con cita previa</span>
          </div>
        </section>

        <section className="bg-card">
          <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
            <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              ¿Qué es {service.nombreCorto.toLowerCase()}?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/70">
              {service.queEs}
            </p>

            <h2 className="mt-10 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              ¿Para quién está indicada?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/70">
              {service.paraQuienEsta}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="font-heading text-xl font-semibold text-foreground">Beneficios</h2>
              <ul className="mt-4 space-y-2.5">
                {service.beneficios.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-foreground/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {service.queIncluye && (
              <div>
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  Qué incluye
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.queIncluye.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-foreground/70"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <RepeatedCta service={service} />

        {relatedTestimonials.length > 0 && (
          <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
            <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              Lo que dicen nuestros pacientes
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {relatedTestimonials.map((t, i) => (
                <div key={i} className="rounded-2xl border border-border bg-white/70 p-6">
                  <p className="text-sm leading-relaxed text-foreground/70 italic">
                    &ldquo;{t.comentario}&rdquo;
                  </p>
                  <p className="mt-4 text-sm font-semibold text-foreground">{t.atribucion}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <FAQ items={service.faq} title={`Preguntas frecuentes sobre ${service.nombreCorto.toLowerCase()}`} />

        <Location />

        <RepeatedCta service={service} />
      </main>
      <Footer />
      <WhatsAppButton message={service.mensajeWhatsApp} event={service.clickEvent} />
    </>
  );
}
