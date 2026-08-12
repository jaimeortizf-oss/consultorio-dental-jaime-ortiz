import type { ServiceIcon } from "@/data/services";
import type { AnalyticsEvent } from "@/lib/analytics";
import type { FaqItem } from "@/data/faq";

// Contenido de las 4 páginas de servicio para campañas de Google Ads.
// Precios y promociones: única fuente de verdad, editar solo acá.
// No inventar precios ni promociones nuevas — si un valor cambia, actualizarlo aquí.

export interface CampaignService {
  slug: string;
  serviceId: string; // debe existir en src/data/services.ts (mismo id)
  icono: ServiceIcon;
  nombreCorto: string;
  tituloPagina: string;
  metaTitle: string;
  metaDescription: string;
  resumen: string;
  queEs: string;
  paraQuienEsta: string;
  beneficios: string[];
  queIncluye?: string[];
  precio?: { monto: string; etiqueta?: string };
  precioNota?: string;
  ctaLabel: string;
  mensajeWhatsApp: string;
  clickEvent: AnalyticsEvent;
  viewEvent: AnalyticsEvent;
  testimonioIndices: number[]; // índices en src/data/testimonials.ts
  faq: FaqItem[];
}

export const profilaxisService: CampaignService = {
  slug: "profilaxis",
  serviceId: "limpieza-dental",
  icono: "sparkle-tooth",
  nombreCorto: "Profilaxis dental",
  tituloPagina: "Limpieza Dental y Profilaxis en Guayaquil",
  metaTitle: "Profilaxis Dental en Guayaquil | Dr. Jaime Ortiz",
  metaDescription:
    "Realiza tu profilaxis dental en Guayaquil con el Dr. Jaime Ortiz. Atención odontológica personalizada. Agenda tu cita por WhatsApp.",
  resumen: "Evaluación y limpieza dental profesional para cuidar tu salud bucal.",
  queEs:
    "La profilaxis dental es una limpieza profesional que elimina la placa bacteriana y el sarro acumulados en los dientes, incluyendo zonas de difícil acceso con el cepillado diario.",
  paraQuienEsta:
    "Está indicada para cualquier persona que quiera mantener su salud bucal y prevenir problemas como caries o enfermedad de las encías.",
  beneficios: [
    "Ayuda a prevenir caries y enfermedad periodontal",
    "Elimina manchas superficiales y sarro",
    "Contribuye a mejorar el aliento",
    "Permite detectar a tiempo otros problemas dentales",
  ],
  queIncluye: ["Evaluación odontológica", "Limpieza dental profesional (placa y sarro)"],
  precio: { monto: "$20" },
  ctaLabel: "Agendar mi profilaxis",
  mensajeWhatsApp: "Hola Dr. Jaime, vi su página web y quisiera agendar una profilaxis dental de $20.",
  clickEvent: "click_whatsapp_profilaxis",
  viewEvent: "view_profilaxis",
  testimonioIndices: [0, 2],
  faq: [
    {
      pregunta: "¿Qué es una profilaxis dental?",
      respuesta:
        "Es una limpieza dental profesional que elimina placa y sarro, ayudando a prevenir caries y enfermedad de las encías.",
    },
    {
      pregunta: "¿Cada cuánto se recomienda hacerla?",
      respuesta:
        "Generalmente se recomienda cada seis meses, aunque la frecuencia ideal depende de tu evaluación con el Dr. Jaime Ortiz.",
    },
    {
      pregunta: "¿Es un procedimiento doloroso?",
      respuesta:
        "Es un procedimiento no invasivo; la mayoría de los pacientes lo describe como una experiencia cómoda.",
    },
    {
      pregunta: "¿Qué incluye el precio de $20?",
      respuesta: "Incluye la evaluación odontológica y la limpieza dental profesional.",
    },
  ],
};

export const resinasService: CampaignService = {
  slug: "resinas",
  serviceId: "restauraciones-resina",
  icono: "resin",
  nombreCorto: "Restauraciones con resina",
  tituloPagina: "Restauraciones con Resina Dental en Guayaquil",
  metaTitle: "Restauración Dental con Resina en Guayaquil | Dr. Jaime Ortiz",
  metaDescription:
    "Restauraciones con resina dental en Guayaquil con el Dr. Jaime Ortiz. Recupera la función y estética de tu diente. Consulta por WhatsApp.",
  resumen:
    "Reparación de piezas dañadas por caries o fracturas con resina del color natural del diente.",
  queEs:
    "Las restauraciones con resina permiten reparar piezas dentales afectadas por caries, fracturas o desgaste, utilizando un material del color natural del diente.",
  paraQuienEsta:
    "Puede estar indicada si tenés una caries, un diente fracturado, o buscás mejorar la estética de una pieza dental.",
  beneficios: [
    "Resultado estético, del color natural del diente",
    "Procedimiento conservador que preserva más estructura dental",
    "Recupera la función de la pieza afectada",
  ],
  queIncluye: ["Evaluación de la pieza afectada", "Restauración con resina compuesta"],
  precio: { monto: "Desde $20" },
  precioNota: "El valor puede variar según la complejidad y extensión de la restauración.",
  ctaLabel: "Consultar por WhatsApp",
  mensajeWhatsApp: "Hola Dr. Jaime, vi su página web y quisiera consultar sobre una restauración con resina.",
  clickEvent: "click_whatsapp_resina",
  viewEvent: "view_resinas",
  testimonioIndices: [],
  faq: [
    {
      pregunta: "¿Qué es una restauración con resina?",
      respuesta:
        "Es un procedimiento para reparar piezas dentales afectadas por caries o fracturas, usando un material del color natural del diente.",
    },
    {
      pregunta: "¿Por qué el precio varía?",
      respuesta:
        "Depende de la complejidad y extensión de la restauración; el Dr. Jaime Ortiz define el valor exacto luego de la evaluación.",
    },
    {
      pregunta: "¿En cuántas sesiones se realiza?",
      respuesta: "El número de sesiones depende del caso y se define durante la valoración.",
    },
  ],
};

export const aclaramientoService: CampaignService = {
  slug: "aclaramiento",
  serviceId: "aclaramiento-dental",
  icono: "whitening",
  nombreCorto: "Aclaramiento dental",
  tituloPagina: "Aclaramiento Dental en Guayaquil",
  metaTitle: "Aclaramiento Dental en Guayaquil | Dr. Jaime Ortiz",
  metaDescription:
    "Aclaramiento dental en Guayaquil con el Dr. Jaime Ortiz, con valoración previa. Consulta la promoción actual por WhatsApp.",
  resumen: "Tratamiento para aclarar el tono natural de tus dientes de forma segura y controlada.",
  queEs:
    "El aclaramiento dental es un tratamiento que ayuda a aclarar el tono natural de los dientes de forma segura y controlada, bajo supervisión profesional.",
  paraQuienEsta:
    "Antes de realizarlo, el Dr. Jaime Ortiz hace una valoración previa para confirmar que sea una opción adecuada para tu caso.",
  beneficios: [
    "Procedimiento supervisado por un profesional",
    "Ayuda a mejorar la apariencia de tu sonrisa",
    "Incluye una valoración previa",
  ],
  precio: { monto: "2 personas por $150", etiqueta: "promoción actual" },
  precioNota: "Promoción sujeta a disponibilidad; consulta vigencia por WhatsApp.",
  ctaLabel: "Consultar promoción",
  mensajeWhatsApp: "Hola Dr. Jaime, vi la promoción de aclaramiento dental y quisiera recibir información.",
  clickEvent: "click_whatsapp_aclaramiento",
  viewEvent: "view_aclaramiento",
  testimonioIndices: [3],
  faq: [
    {
      pregunta: "¿Qué es el aclaramiento dental?",
      respuesta:
        "Es un tratamiento para aclarar el tono natural de los dientes de forma segura y controlada.",
    },
    {
      pregunta: "¿Es apto para todas las personas?",
      respuesta: "La idoneidad se determina en una valoración previa con el Dr. Jaime Ortiz.",
    },
    {
      pregunta: "¿En qué consiste la promoción actual?",
      respuesta: "Actualmente aplica para 2 personas por $150; consulta por WhatsApp para más detalles.",
    },
  ],
};

export const protesisService: CampaignService = {
  slug: "protesis",
  serviceId: "protesis-removibles",
  icono: "denture",
  nombreCorto: "Prótesis dentales",
  tituloPagina: "Prótesis Dentales en Guayaquil",
  metaTitle: "Prótesis Dentales en Guayaquil | Dr. Jaime Ortiz",
  metaDescription:
    "Prótesis dentales removibles en Guayaquil con el Dr. Jaime Ortiz. Valoración y presupuesto personalizado. Solicita información por WhatsApp.",
  resumen: "Reemplazo de piezas perdidas para recuperar la función masticatoria y la estética facial.",
  queEs:
    "Las prótesis dentales removibles permiten reemplazar piezas perdidas, ayudando a recuperar la función masticatoria y la estética facial.",
  paraQuienEsta: "Puede ser una opción para personas que han perdido una o varias piezas dentales.",
  beneficios: [
    "Ayuda a recuperar la función al masticar",
    "Mejora la estética facial y la sonrisa",
    "Presupuesto personalizado según tu caso",
  ],
  queIncluye: ["Valoración odontológica", "Plan de tratamiento personalizado"],
  precio: { monto: "Valoración y presupuesto personalizado" },
  ctaLabel: "Solicitar valoración",
  mensajeWhatsApp:
    "Hola Dr. Jaime, vi su página web y quisiera solicitar información sobre prótesis dentales.",
  clickEvent: "click_whatsapp_protesis",
  viewEvent: "view_protesis",
  testimonioIndices: [1],
  faq: [
    {
      pregunta: "¿Qué tipo de prótesis dental ofrece el consultorio?",
      respuesta:
        "Prótesis dentales removibles, para reemplazar una o varias piezas perdidas y recuperar función y estética.",
    },
    {
      pregunta: "¿Por qué no hay un precio fijo?",
      respuesta:
        "Cada caso de prótesis dental es distinto; el valor se define luego de una valoración personalizada.",
    },
    {
      pregunta: "¿Cómo agendo mi valoración?",
      respuesta: "Podés escribirnos por WhatsApp para coordinar tu cita de valoración.",
    },
  ],
};

export const campaignServices: CampaignService[] = [
  profilaxisService,
  resinasService,
  aclaramientoService,
  protesisService,
];

export const campaignServiceByServiceId: Record<string, CampaignService> = Object.fromEntries(
  campaignServices.map((s) => [s.serviceId, s]),
);
