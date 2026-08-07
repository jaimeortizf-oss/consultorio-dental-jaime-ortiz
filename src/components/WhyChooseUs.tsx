import { ChatIcon, ClockIcon, PhoneIcon, ShieldIcon } from "@/components/icons";

const REASONS = [
  {
    icon: PhoneIcon,
    title: "Atención personalizada",
    description: "Cada tratamiento comienza comprendiendo las necesidades del paciente.",
  },
  {
    icon: ChatIcon,
    title: "Comunicación clara",
    description: "Explicamos las alternativas disponibles antes de iniciar el tratamiento.",
  },
  {
    icon: ClockIcon,
    title: "Comodidad",
    description: "Buscamos ofrecer una experiencia agradable durante la consulta.",
  },
  {
    icon: ShieldIcon,
    title: "Atención integral",
    description: "Diferentes soluciones odontológicas en un mismo consultorio.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold tracking-wide text-accent uppercase">
            Por qué elegirnos
          </span>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
            ¿Por qué elegir nuestro consultorio?
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => (
            <div key={reason.title} className="text-center sm:text-left">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-sm sm:mx-0">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-heading text-base font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
