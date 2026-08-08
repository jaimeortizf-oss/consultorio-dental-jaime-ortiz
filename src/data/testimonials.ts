import type { ServiceIcon } from "@/data/services";

// Testimonios reales de pacientes (tomados de "Testimonios de pacientes.pdf").
// Se atribuyen por tratamiento, no por nombre, porque así fueron entregados —
// no inventar nombres de pacientes.

export interface Testimonial {
  atribucion: string;
  comentario: string;
  tratamiento?: string;
  icono?: ServiceIcon;
  estrellas?: number;
  esPlaceholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    atribucion: "Paciente de tratamiento periodontal",
    comentario:
      "Acudí al centro dental del Dr. Jaime porque tenía un problema con mis encías. Me realicé varias sesiones de limpieza dental y, con el tratamiento, la inflamación y el dolor desaparecieron. Estoy muy agradecido/a por la atención recibida.",
    tratamiento: "Tratamiento periodontal",
    icono: "sparkle-tooth",
    esPlaceholder: false,
  },
  {
    atribucion: "Familiar de paciente de prótesis dental",
    comentario:
      "Le realizaron una prótesis dental a mi mamá para los dientes superiores. Ahora puede sonreír con mucha más seguridad. Me gustó mucho que el Dr. Jaime entendiera nuestra situación y nos ayudara ofreciéndonos un buen precio, sin comprometer la calidad de los materiales.",
    tratamiento: "Prótesis dental",
    icono: "denture",
    esPlaceholder: false,
  },
  {
    atribucion: "Paciente de profilaxis y cirugía de tercer molar",
    comentario:
      "Me realicé una profilaxis dental y una cirugía de tercer molar. El procedimiento fue rápido y me sentí muy bien atendido/a. Me gustó saber que el Dr. Jaime trabaja con un equipo de profesionales y que, en este caso, pudo coordinar la atención con un cirujano especializado.",
    tratamiento: "Profilaxis y cirugía de tercer molar",
    icono: "clipboard",
    esPlaceholder: false,
  },
  {
    atribucion: "Paciente de limpieza y aclaramiento dental",
    comentario:
      "Me realicé una limpieza y un aclaramiento dental y estoy muy satisfecha con los resultados. Me gustó mucho la atención y el resultado final.",
    tratamiento: "Limpieza y aclaramiento dental",
    icono: "whitening",
    esPlaceholder: false,
  },
];
