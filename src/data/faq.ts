// Respuestas genéricas y seguras: no asumen políticas específicas del consultorio
// (seguros, cancelaciones, precios, etc.) que no hayan sido confirmadas.
// Editar libremente el texto de "respuesta" cuando se confirmen políticas reales.

export interface FaqItem {
  pregunta: string;
  respuesta: string;
}

export const faq: FaqItem[] = [
  {
    pregunta: "¿Necesito agendar una cita previamente?",
    respuesta:
      "Sí, te recomendamos agendar tu cita con anticipación para asegurar el horario que mejor se adapte a vos. Podés hacerlo fácilmente por WhatsApp.",
  },
  {
    pregunta: "¿Cómo puedo solicitar una cita?",
    respuesta:
      "Podés completar el formulario de esta página o escribirnos directamente por WhatsApp indicando el servicio que te interesa.",
  },
  {
    pregunta: "¿Qué debo llevar a mi primera consulta?",
    respuesta:
      "Te pedimos llevar un documento de identificación y, si los tenés disponibles, estudios o radiografías dentales previas.",
  },
  {
    pregunta: "¿Realizan valoración antes de iniciar un tratamiento?",
    respuesta:
      "Sí, cada tratamiento comienza con una evaluación y diagnóstico odontológico para definir la mejor opción para vos.",
  },
  {
    pregunta: "¿Puedo consultar primero por WhatsApp?",
    respuesta:
      "Por supuesto. Podés escribirnos por WhatsApp para resolver tus dudas antes de agendar tu cita.",
  },
];
