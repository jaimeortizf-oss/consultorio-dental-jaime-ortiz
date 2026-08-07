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

  // Perfil del Dr. Jaime Ortiz — placeholders intencionales, no se debe inventar contenido aquí.
  // Completar cuando se tenga la información real; si queda vacío, la sección lo indica visualmente.
  doctorProfile: {
    title: "Cirujano Dentista",
    specialty: "", // ej. "Especialista en Rehabilitación Oral" — dejar vacío si no aplica
    experienceSummary: "", // ej. "X años de experiencia" — no inventar
    education: [] as string[], // ej. ["Universidad de Guayaquil"]
    certifications: [] as string[],
  },

  // URL del sitio una vez desplegado en Vercel — actualizar tras el primer deploy
  url: "https://consultorio-dental-jaime-ortiz.vercel.app",
};

export type SiteConfig = typeof siteConfig;
