"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/siteConfig";
import { useSelectedServiceId } from "@/lib/appointmentStore";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

const OTRO_ID = "otro";
const SERVICE_OPTIONS = [...services, { id: OTRO_ID, nombre: "Otro / No estoy seguro" }];

interface FormErrors {
  nombre?: string;
  telefono?: string;
  servicio?: string;
}

export function AppointmentForm() {
  const selectedServiceId = useSelectedServiceId();

  const [nombre, setNombre] = useState("");
  const [paciente, setPaciente] = useState("");
  const [telefono, setTelefono] = useState("");
  const [manualServicio, setManualServicio] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const telefonoRef = useRef<HTMLInputElement>(null);

  // Sincroniza el servicio elegido desde una tarjeta de "Consultar" sin duplicar
  // el valor externo en un efecto (ver "Adjusting state during render" de React).
  const [lastSyncedServiceId, setLastSyncedServiceId] = useState(selectedServiceId);
  if (selectedServiceId !== lastSyncedServiceId) {
    setLastSyncedServiceId(selectedServiceId);
    if (selectedServiceId) setManualServicio(null);
  }
  const servicio = manualServicio ?? selectedServiceId ?? "";

  useEffect(() => {
    if (selectedServiceId) telefonoRef.current?.focus();
  }, [selectedServiceId]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!nombre.trim()) nextErrors.nombre = "Ingresa tu nombre.";
    if (!telefono.trim()) nextErrors.telefono = "Ingresa tu teléfono.";
    if (!servicio) nextErrors.servicio = "Selecciona un servicio.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const servicioLabel =
      SERVICE_OPTIONS.find((s) => s.id === servicio)?.nombre ?? servicio;

    const lines = [
      `Hola, ${siteConfig.name} 👋`,
      "",
      "Quisiera solicitar una cita.",
      "",
      `Nombre: ${nombre.trim()}`,
      `Paciente: ${paciente.trim() || nombre.trim()}`,
      `Servicio: ${servicioLabel}`,
      `Teléfono: ${telefono.trim()}`,
    ];

    if (mensaje.trim()) {
      lines.push("", "Mensaje:", mensaje.trim());
    }

    lines.push("", "¿Me pueden ayudar con los horarios disponibles?");

    trackEvent("click_agendar");
    trackEvent("click_whatsapp");

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const inputClasses =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-base text-foreground placeholder:text-foreground/40 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none";
  const labelClasses = "text-sm font-medium text-foreground/80";

  return (
    <section id="agendar" className="bg-card">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-wide text-accent uppercase">
            Agendar
          </span>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
            Agenda tu cita
          </h2>
          <p className="mt-3 text-base text-foreground/65">
            Selecciona el servicio que necesitas y escríbenos directamente por WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid gap-5 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nombre" className={labelClasses}>
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                placeholder="Ingresa tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={inputClasses}
                aria-invalid={Boolean(errors.nombre)}
                aria-describedby={errors.nombre ? "nombre-error" : undefined}
              />
              {errors.nombre && (
                <p id="nombre-error" className="text-xs text-red-600">
                  {errors.nombre}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="paciente" className={labelClasses}>
                Nombre del paciente{" "}
                <span className="font-normal text-foreground/45">(si no eres tú)</span>
              </label>
              <input
                id="paciente"
                type="text"
                placeholder="Nombre del paciente"
                value={paciente}
                onChange={(e) => setPaciente(e.target.value)}
                className={inputClasses}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="telefono" className={labelClasses}>
                Teléfono
              </label>
              <input
                ref={telefonoRef}
                id="telefono"
                type="tel"
                inputMode="tel"
                placeholder="09XXXXXXXX"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className={inputClasses}
                aria-invalid={Boolean(errors.telefono)}
                aria-describedby={errors.telefono ? "telefono-error" : undefined}
              />
              {errors.telefono && (
                <p id="telefono-error" className="text-xs text-red-600">
                  {errors.telefono}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="servicio" className={labelClasses}>
                Servicio
              </label>
              <select
                id="servicio"
                value={servicio}
                onChange={(e) => setManualServicio(e.target.value)}
                className={inputClasses}
                aria-invalid={Boolean(errors.servicio)}
                aria-describedby={errors.servicio ? "servicio-error" : undefined}
              >
                <option value="" disabled>
                  Selecciona un servicio
                </option>
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nombre}
                  </option>
                ))}
              </select>
              {errors.servicio && (
                <p id="servicio-error" className="text-xs text-red-600">
                  {errors.servicio}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mensaje" className={labelClasses}>
              Mensaje <span className="font-normal text-foreground/45">(opcional)</span>
            </label>
            <textarea
              id="mensaje"
              rows={3}
              placeholder="Cuéntanos brevemente cómo podemos ayudarte"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className={`${inputClasses} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
