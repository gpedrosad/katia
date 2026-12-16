export type PreguntaResumen = {
  href: string;
  question: string;
  teaser: string;
};

/** Índice de preguntas. Cada una responde un solo duda de padres. */
export const PREGUNTAS: readonly PreguntaResumen[] = [
  {
    href: "/preguntas/que-hace-un-fonoaudiologo-infantil",
    question: "¿Qué hace un fonoaudiólogo infantil?",
    teaser: "Qué mira en la evaluación y qué se trabaja después, en consulta presencial.",
  },
  {
    href: "/preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo",
    question: "¿Cuándo llevar a mi hijo al fonoaudiólogo?",
    teaser: "Cómo decidir si pides hora, sin repetir la tabla de hitos por edad.",
  },
  {
    href: "/preguntas/es-normal-no-pronunciar-la-r-a-los-4",
    question: "¿Es normal no pronunciar la R a los 4?",
    teaser:
      "Puede ser, si la erre es el único sonido que falta y el resto se entiende.",
  },
  {
    href: "/preguntas/cuanto-dura-una-terapia-de-lenguaje",
    question: "¿Cuánto dura una terapia de lenguaje?",
    teaser: "Los factores que cambian el plazo. El estimado sale de la evaluación.",
  },
  {
    href: "/preguntas/necesito-orden-medica-para-fonoaudiologo",
    question: "¿Necesito orden médica para el fonoaudiólogo?",
    teaser:
      "No. En consulta particular en Chillán agendas sin orden médica ni derivación.",
  },
  {
    href: "/preguntas/el-jardin-me-derivo-a-fonoaudiologia",
    question: "¿Qué hago si el jardín me derivó a fonoaudiología?",
    teaser: "Cómo usar esa observación en la evaluación, sin tomarla como diagnóstico.",
  },
  {
    href: "/preguntas/conviene-corregir-cuando-habla-mal",
    question: "¿Conviene corregir a mi hijo cuando habla mal?",
    teaser: "Por qué modelar la palabra funciona mejor que corregir cada frase.",
  },
  {
    href: "/preguntas/puedo-pedir-solo-una-evaluacion",
    question: "¿Puedo pedir solo una evaluación?",
    teaser: "La primera hora es una evaluación. La terapia se decide después.",
  },
  {
    href: "/preguntas/que-preguntar-en-la-primera-visita",
    question: "¿Qué preguntar en la primera visita?",
    teaser: "Cuatro preguntas útiles para la devolución de la evaluación.",
  },
  {
    href: "/preguntas/es-tarde-consultar-en-basica",
    question: "¿Es tarde consultar en básica?",
    teaser: "Qué se puede mirar cuando ya hay lectura, escritura y sala de clases.",
  },
  {
    href: "/preguntas/fonoaudiologo-o-psicologo",
    question: "¿Fonoaudiólogo o psicólogo para mi hijo?",
    teaser: "Cuándo la duda es de habla y lenguaje, y cuándo también cabe el psicólogo.",
  },
  {
    href: "/preguntas/hay-que-esperar-a-los-4-anos",
    question: "¿Hay que esperar a los 4 años para consultar?",
    teaser: "Por qué «esperemos a los 4» no es una regla para todas las dudas.",
  },
  {
    href: "/preguntas/el-colegio-pidio-un-informe",
    question: "El colegio pidió un informe fonoaudiológico",
    teaser: "Qué es ese papel, qué no se redacta en la casa y cómo pedir la hora.",
  },
  {
    href: "/preguntas/habla-en-casa-y-calla-en-el-jardin",
    question: "Habla en casa y en el jardín se calla",
    teaser: "El contraste entre la cocina y la sala, sin ponerle un diagnóstico.",
  },
  {
    href: "/preguntas/el-tel-se-cura",
    question: "¿El TEL se cura?",
    teaser: "No se cura: acompaña, y con terapia y apoyo puede mejorar mucho.",
  },
  {
    href: "/preguntas/como-se-diagnostica-el-tel",
    question: "¿Cómo se diagnostica el TEL en niños?",
    teaser:
      "Lo define la evaluación de la fonoaudióloga, no un test suelto ni el comentario del colegio.",
  },
  {
    href: "/preguntas/escuela-de-lenguaje-o-fonoaudiologa",
    question: "¿Escuela de lenguaje o fonoaudióloga particular?",
    teaser:
      "No se excluyen. La evaluación y el informe ayudan a decidir. El establecimiento informa sus requisitos.",
  },
  {
    href: "/preguntas/el-pie-reemplaza-la-terapia",
    question: "¿El PIE reemplaza la terapia particular?",
    teaser:
      "No. El PIE es apoyo en el colegio. La consulta evalúa, hace terapia y el informe.",
  },
  {
    href: "/preguntas/a-que-edad-se-le-entiende",
    question: "¿A qué edad se le entiende lo que dice?",
    teaser:
      "Oraciones más claras hacia los 3 años, y más aún a los 4 y 5. La tabla de cuándo empiezan a hablar está en los hitos.",
  },
  {
    href: "/preguntas/que-es-la-anamnesis-del-pie",
    question: "¿Qué es la anamnesis del PIE?",
    teaser:
      "Es la historia de tu hijo contada por la familia. En el PIE la organiza el colegio. Cómo prepararte.",
  },
] as const;
