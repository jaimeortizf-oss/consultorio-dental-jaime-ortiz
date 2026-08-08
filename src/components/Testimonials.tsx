import { testimonials } from "@/data/testimonials";
import { StarIcon, ServiceIconGlyph, ToothIcon } from "@/components/icons";

export function Testimonials() {
  return (
    <section id="testimonios" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-xl text-center">
        <span className="text-xs font-semibold tracking-wide text-accent uppercase">
          Testimonios
        </span>
        <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Lo que dicen nuestros pacientes
        </h2>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="flex flex-col rounded-2xl border border-border bg-white/70 p-6"
          >
            {t.estrellas && (
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: t.estrellas }).map((_, idx) => (
                  <StarIcon key={idx} className="h-4 w-4" />
                ))}
              </div>
            )}
            <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/70 italic">
              &ldquo;{t.comentario}&rdquo;
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                {t.icono ? (
                  <ServiceIconGlyph icon={t.icono} className="h-4.5 w-4.5" />
                ) : (
                  <ToothIcon className="h-4.5 w-4.5" />
                )}
              </span>
              <p className="text-sm font-semibold text-foreground">{t.atribucion}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
