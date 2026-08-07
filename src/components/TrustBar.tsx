import { ClockIcon, PhoneIcon, ShieldIcon, SparkleToothIcon } from "@/components/icons";

const POINTS = [
  {
    icon: PhoneIcon,
    title: "Atención personalizada",
    description: "Cada paciente recibe una evaluación de acuerdo con sus necesidades.",
  },
  {
    icon: ClockIcon,
    title: "Experiencia profesional",
    description: "Tratamientos odontológicos realizados con criterio profesional.",
  },
  {
    icon: SparkleToothIcon,
    title: "Tecnología",
    description: "Procedimientos y diagnóstico apoyados por herramientas odontológicas modernas.",
  },
  {
    icon: ShieldIcon,
    title: "Bioseguridad",
    description: "Protocolos orientados a brindar una atención segura.",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-4">
        {POINTS.map((point) => (
          <div key={point.title} className="flex flex-col items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10">
              <point.icon className="h-5.5 w-5.5 text-brand" />
            </div>
            <h3 className="font-heading text-base font-semibold text-foreground">
              {point.title}
            </h3>
            <p className="text-sm leading-relaxed text-foreground/65">{point.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
