// IMPORTANTE: estos son testimonios de EJEMPLO (placeholder), no reales.
// Reemplazar cada entrada por comentarios reales de pacientes antes de publicitar el sitio.
// El campo "esPlaceholder" controla el aviso visual en la sección de Testimonios.

export interface Testimonial {
  nombre: string;
  iniciales: string;
  comentario: string;
  estrellas?: number;
  tratamiento?: string;
  esPlaceholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    nombre: "Agregar nombre del paciente",
    iniciales: "PP",
    comentario: "[Agregar aquí el comentario real de un paciente]",
    estrellas: 5,
    tratamiento: "Agregar tratamiento",
    esPlaceholder: true,
  },
  {
    nombre: "Agregar nombre del paciente",
    iniciales: "PP",
    comentario: "[Agregar aquí el comentario real de un paciente]",
    estrellas: 5,
    tratamiento: "Agregar tratamiento",
    esPlaceholder: true,
  },
  {
    nombre: "Agregar nombre del paciente",
    iniciales: "PP",
    comentario: "[Agregar aquí el comentario real de un paciente]",
    estrellas: 5,
    tratamiento: "Agregar tratamiento",
    esPlaceholder: true,
  },
];
