import { siteConfig } from "@/config/siteConfig";
import { LogoIcon } from "@/components/icons";

export function AboutDoctor() {
  const { doctorProfile } = siteConfig;
  const hasBackground =
    doctorProfile.education.length > 0 || doctorProfile.certifications.length > 0;

  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="aspect-4/5 w-full rounded-3xl bg-gradient-to-br from-brand to-brand-dark shadow-lg shadow-brand/15">
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-white/90">
              <LogoIcon className="h-16 w-16" strokeWidth={1.1} />
              <span className="font-heading text-3xl font-semibold">JO</span>
              <span className="px-8 text-center text-xs text-white/70">
                Espacio reservado para fotografía profesional del Dr. Jaime Ortiz
              </span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden h-24 w-24 rounded-2xl border border-accent-light bg-white sm:block" />
        </div>

        <div>
          <span className="text-xs font-semibold tracking-wide text-accent uppercase">
            Sobre el profesional
          </span>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
            Conoce al {siteConfig.doctor}
          </h2>

          <p className="mt-2 text-base font-medium text-brand">
            {doctorProfile.title}
            {doctorProfile.specialty ? ` · ${doctorProfile.specialty}` : ""}
          </p>

          <p className="mt-5 text-base leading-relaxed text-foreground/70">
            Nuestro objetivo es brindar una atención odontológica cercana, profesional y
            personalizada, buscando que cada paciente comprenda su tratamiento y se sienta cómodo
            durante todo el proceso.
          </p>

          <div className="mt-6 rounded-2xl border border-dashed border-border bg-card/60 p-5">
            <h3 className="font-heading text-sm font-semibold text-foreground">
              Formación y certificaciones
            </h3>
            {hasBackground ? (
              <ul className="mt-3 space-y-1.5 text-sm text-foreground/70">
                {[...doctorProfile.education, ...doctorProfile.certifications].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-foreground/55 italic">
                Esta información se agregará próximamente.
              </p>
            )}
          </div>

          <a
            href="#agendar"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
          >
            Agendar cita con el {siteConfig.doctor}
          </a>
        </div>
      </div>
    </section>
  );
}
