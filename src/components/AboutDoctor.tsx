import { siteConfig } from "@/config/siteConfig";
import { LogoIcon } from "@/components/icons";

export function AboutDoctor() {
  const { doctorProfile } = siteConfig;
  const hasEducation = doctorProfile.education.length > 0;
  const hasCertifications = doctorProfile.certifications.length > 0;
  const hasBackground = hasEducation || hasCertifications;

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

          <p className="mt-5 text-base leading-relaxed text-foreground/70">{doctorProfile.bio}</p>

          <a
            href="#agendar"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
          >
            Agendar cita con el {siteConfig.doctor}
          </a>
        </div>
      </div>

      {hasBackground ? (
        <div className="mt-16 grid gap-6 rounded-3xl border border-border bg-card/60 p-6 sm:p-8 md:grid-cols-2">
          {hasEducation && (
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Formación académica
              </h3>
              <ul className="mt-4 space-y-3">
                {doctorProfile.education.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasCertifications && (
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Diplomados y cursos de actualización
              </h3>
              <ul className="mt-4 space-y-3">
                {doctorProfile.certifications.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-16 rounded-2xl border border-dashed border-border bg-card/60 p-5 text-center">
          <p className="text-sm text-foreground/55 italic">
            Formación y certificaciones: esta información se agregará próximamente.
          </p>
        </div>
      )}
    </section>
  );
}
