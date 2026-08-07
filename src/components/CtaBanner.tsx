import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export function CtaBanner() {
  return (
    <section className="bg-brand">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-14 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
            ¿Necesitas una valoración odontológica?
          </h2>
          <p className="mt-2 text-white/75">
            Agenda tu cita y conversemos sobre el tratamiento más adecuado para ti.
          </p>
        </div>

        <a
          href={buildWhatsAppUrl("Hola, quisiera agendar una valoración odontológica.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Agendar por WhatsApp
        </a>
      </div>
    </section>
  );
}
