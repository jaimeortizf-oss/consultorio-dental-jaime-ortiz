import { services } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";

export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-xl text-center">
        <span className="text-xs font-semibold tracking-wide text-accent uppercase">
          Servicios
        </span>
        <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Nuestros servicios
        </h2>
        <p className="mt-3 text-base text-foreground/65">
          Soluciones odontológicas para cuidar tu salud y tu sonrisa.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
