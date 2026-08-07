import { siteConfig } from "@/config/siteConfig";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";

export function Location() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-xl text-center">
        <span className="text-xs font-semibold tracking-wide text-accent uppercase">
          Ubicación
        </span>
        <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Visítanos
        </h2>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="order-2 flex flex-col justify-center gap-6 rounded-3xl border border-border bg-card/60 p-6 sm:p-8 md:order-1">
          <h3 className="font-heading text-xl font-semibold text-foreground">
            {siteConfig.name}
          </h3>

          <div className="flex items-start gap-3">
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-foreground/80">Dirección</p>
              <p className="text-sm text-foreground/65">{siteConfig.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-foreground/80">WhatsApp</p>
              <p className="text-sm text-foreground/65">{siteConfig.whatsappDisplay}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-foreground/80">Teléfono</p>
              <p className="text-sm text-foreground/65">{siteConfig.phone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-semibold text-foreground/80">Horarios</p>
              <ul className="mt-1 space-y-0.5 text-sm text-foreground/65">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={siteConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block self-start rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Cómo llegar
          </a>
        </div>

        <div className="order-1 overflow-hidden rounded-3xl border border-border md:order-2">
          <iframe
            title={`Ubicación de ${siteConfig.name}`}
            src={siteConfig.googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 340 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
