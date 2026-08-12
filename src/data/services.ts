export type ServiceIcon =
  | "sparkle-tooth"
  | "resin"
  | "braces"
  | "denture"
  | "whitening"
  | "clipboard";

export interface Service {
  id: string;
  nombre: string;
  descripcion: string;
  icono: ServiceIcon;
  mensajeWhatsApp: string;
}

// Orden = prioridad comercial: los primeros 4 tienen landing page y precio propios
// (ver src/data/campaignServices.ts). No reordenar sin avisar, afecta las campañas de Ads.
export const services: Service[] = [
  {
    id: "limpieza-dental",
    nombre: "Limpieza dental profesional (Profilaxis)",
    descripcion:
      "Eliminación de placa y sarro para prevenir caries y enfermedad periodontal, manteniendo tu boca sana.",
    icono: "sparkle-tooth",
    mensajeWhatsApp: "Quisiera información sobre la limpieza dental profesional (profilaxis).",
  },
  {
    id: "restauraciones-resina",
    nombre: "Restauraciones estéticas con resina",
    descripcion:
      "Reparación de piezas dañadas por caries o fracturas con resina del color natural del diente.",
    icono: "resin",
    mensajeWhatsApp: "Quisiera información sobre restauraciones estéticas con resina.",
  },
  {
    id: "aclaramiento-dental",
    nombre: "Aclaramiento dental",
    descripcion:
      "Tratamiento para aclarar el tono natural de tus dientes de forma segura y controlada.",
    icono: "whitening",
    mensajeWhatsApp: "Quisiera información sobre el aclaramiento dental.",
  },
  {
    id: "protesis-removibles",
    nombre: "Prótesis dentales removibles",
    descripcion:
      "Reemplazo de piezas perdidas para recuperar la función masticatoria y la estética facial.",
    icono: "denture",
    mensajeWhatsApp: "Quisiera información sobre prótesis dentales removibles.",
  },
  {
    id: "ortodoncia",
    nombre: "Ortodoncia",
    descripcion:
      "Corrección de la posición dental para mejorar la mordida, la función y la estética de tu sonrisa.",
    icono: "braces",
    mensajeWhatsApp: "Quisiera información sobre tratamientos de ortodoncia.",
  },
  {
    id: "evaluacion-diagnostico",
    nombre: "Evaluación y diagnóstico odontológico",
    descripcion:
      "Valoración inicial de tu salud bucal para definir el plan de tratamiento más adecuado para vos.",
    icono: "clipboard",
    mensajeWhatsApp: "Quisiera agendar una evaluación y diagnóstico odontológico.",
  },
];
