const ADDRESS = "Ficus y Víctor Emilio Estrada, Guayaquil 090512, Ecuador";

// Número en formato E.164 sin "+" ni espacios, requerido por la API de wa.me
const WHATSAPP_DIGITS = "593993199973";

export const siteConfig = {
  name: "Consultorio Odontológico Dr. Jaime Ortiz",
  shortName: "Dr. Jaime Ortiz",
  doctor: "Dr. Jaime Ortiz",
  tagline: "Sonríe con confianza, cuida tu salud bucal",
  description:
    "En el Consultorio Odontológico Dr. Jaime Ortiz brindamos atención dental personalizada en Guayaquil, enfocada en la prevención, el diagnóstico oportuno y tratamientos de calidad para ayudarte a mantener una sonrisa sana y estética.",

  // Contacto — actualizar estos campos si cambian
  whatsapp: WHATSAPP_DIGITS,
  whatsappDisplay: "+593 99 319 9973",
  phone: "+593 99 319 9973",
  email: "", // placeholder — agregar correo del consultorio si existe

  // Ubicación
  address: ADDRESS,
  city: "Guayaquil",
  country: "Ecuador",
  googleMapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`,
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,

  // Redes — dejar vacío ("") si todavía no existen; los componentes las ocultan automáticamente
  instagram: "",
  facebook: "",

  hours: [
    { day: "Lunes", hours: "09:30 – 19:00" },
    { day: "Martes", hours: "08:00 – 17:30" },
    { day: "Miércoles", hours: "09:00 – 19:00" },
    { day: "Jueves", hours: "09:00 – 20:00" },
    { day: "Viernes", hours: "09:00 – 19:00" },
    { day: "Sábado", hours: "09:00 – 16:00" },
    { day: "Domingo", hours: "09:00 – 11:30" },
  ],

  // Perfil del Dr. Jaime Ortiz — tomado de su perfil profesional.
  // experienceSummary queda vacío a propósito: no se especifica una cifra de años, no inventar.
  doctorProfile: {
    title: "Odontólogo General",
    specialty: "Ortodoncia y Ortopedia Dentofacial",
    bio: "Odontólogo con experiencia en atención odontológica y gestión de servicios de salud, tanto en el ámbito privado como institucional. Su trayectoria combina la práctica clínica con formación académica constante, buscando ofrecer una atención responsable, cercana y personalizada, evaluando las necesidades particulares de cada paciente antes de establecer un plan de tratamiento.",
    experienceSummary: "",
    education: [
      "Odontólogo General — Universidad Estatal de Guayaquil",
      "Máster en Dirección y Gestión Sanitaria — Universidad Internacional de La Rioja (UNIR)",
      "Máster (Título Propio) en Ortodoncia y Ortopedia Dentofacial — Tech Universidad Tecnológica",
    ] as string[],
    certifications: [
      "Diplomado en Ortodoncia — Centro Dental Pesantes",
      "Diplomado en Prótesis Parcial Removible — con el Dr. Carvalho, Brasil",
      "Cursos de actualización en Prótesis Total — Sociedad Peruana de Investigación Estomatológica (SOPEIEST)",
      "Diplomado en Rehabilitación Dental",
      "Cursos de actualización — Scuola Dental Lema",
      "Formación en Ortodoncia y mini tornillos",
      "Actualización en prótesis fija, prótesis total, restauraciones adhesivas mínimamente invasivas e incrustaciones posteriores",
      "Formación complementaria en estética y armonización dental, carillas de resina, aclaramiento dental y endodoncia básica",
    ] as string[],
  },

  // URL del sitio una vez desplegado en Vercel — actualizar tras el primer deploy
  url: "https://consultorio-dental-jaime-ortiz.vercel.app",
};

export type SiteConfig = typeof siteConfig;
