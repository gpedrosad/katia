/**
 * Datos de patologías para landings programáticas (playbook Locations)
 * Patrón: "[patología] en Chillán" — cada página aporta valor único
 */

export const PATOLOGIAS = [
  {
    slug: "dislalia",
    titulo: "Dislalia en Chillán",
    subtitulo: "Señales por edad y cuándo consultar",
    descripcion:
      "La dislalia es la dificultad para pronunciar algunos sonidos: el niño los omite, los cambia (dice «tasa» por casa) o los distorsiona. Si a los 5 o 6 años persiste, conviene una evaluación presencial en Chillán.",
    senales: [
      "Omite sonidos (dice 'ato' en vez de 'gato')",
      "Sustituye sonidos (dice 'tasa' en vez de 'casa')",
      "Distorsiona la r, s, l u otros fonemas",
      "A los 5-6 años persisten errores que deberían estar superados",
    ],
    servicioHref: "/tratamientos/dislalia-infantil-chillan",
    glosarioHref: "/glosario/dislalia",
    whatsappText: "Hola, quiero consultar por dislalia",
  },
  {
    slug: "retraso-del-lenguaje",
    titulo: "Retraso del Lenguaje en Chillán",
    subtitulo: "Terapia para niños que hablan poco o tardan en hablar",
    descripcion:
      "El retraso del lenguaje ocurre cuando el niño no alcanza los hitos esperados: pocas palabras a los 2 años, no junta dos palabras, vocabulario limitado. Evaluación y terapia en Chillán con enfoque lúdico.",
    senales: [
      "A los 2 años dice menos de 50 palabras",
      "No junta dos palabras ('mamá agua')",
      "A los 3 años solo la familia le entiende",
      "Dificultad para contar lo que pasó o seguir instrucciones",
    ],
    servicioHref: "/servicios/terapia-lenguaje-infantil",
    glosarioHref: "/glosario/retraso-del-lenguaje",
    whatsappText: "Hola, quiero consultar por retraso del lenguaje",
  },
  {
    slug: "retraso-del-habla",
    titulo: "Retraso del habla en Chillán",
    subtitulo: "Señales y cuándo consultar en Chillán",
    descripcion:
      "Hay retraso del habla cuando al niño cuesta entenderle para su edad, aunque sepa lo que quiere decir: omite sílabas, cambia sonidos o simplifica palabras. La evaluación presencial en Chillán muestra qué sonidos necesita trabajar.",
    senales: [
      "Habla poco para su edad",
      "Se le entiende menos del 75% a los 3 años",
      "Omite sílabas o simplifica palabras",
      "Frustración al comunicarse porque no le entienden",
    ],
    servicioHref: "/tratamientos/retraso-del-habla-chillan",
    glosarioHref: "/glosario/retraso-del-habla",
    whatsappText: "Hola, quiero consultar por retraso del habla",
  },
  {
    slug: "trastorno-fonologico",
    titulo: "Trastorno fonológico en Chillán",
    subtitulo: "Señales y cuándo consultar en Chillán",
    descripcion:
      "En el trastorno fonológico el niño omite, cambia o simplifica varios sonidos siguiendo un mismo patrón, aunque pueda decirlos por separado. Por eso cuesta entenderle. La evaluación en Chillán identifica esos patrones.",
    senales: [
      "Múltiples sustituciones de sonidos",
      "Elimina sílabas ('pato' por 'zapato')",
      "Patrones de error que persisten después de los 4 años",
      "Habla poco inteligible para personas fuera de la familia",
    ],
    servicioHref: "/tratamientos/trastorno-fonologico-chillan",
    glosarioHref: "/glosario/trastorno-fonologico",
    whatsappText: "Hola, quiero consultar por trastorno fonológico",
  },
  {
    slug: "tel",
    titulo: "TEL en Chillán",
    subtitulo:
      "Cuando a tu hijo le cuesta comprender o armar frases, y no se pasa solo",
    descripcion:
      "El TEL (trastorno específico del lenguaje), también llamado TDL, es una dificultad persistente para comprender o expresarse que no se explica por sordera, discapacidad intelectual u otra causa evidente. Se confirma con una evaluación, que en Chillán es presencial.",
    senales: [
      "Vocabulario muy limitado para su edad",
      "Oraciones cortas cuando los pares hablan con frases largas",
      "Dificultad para seguir instrucciones de 2-3 pasos",
      "Problemas escolares a pesar de inteligencia normal",
    ],
    servicioHref: "/servicios/tel-trastorno-especifico-lenguaje",
    glosarioHref: "/glosario/tel",
    whatsappText: "Hola, quiero consultar por TEL",
  },
  {
    slug: "apraxia-del-habla",
    titulo: "Apraxia del Habla Infantil en Chillán",
    subtitulo: "Dificultad para planificar los movimientos del habla",
    descripcion:
      "La apraxia del habla infantil (AHS) es la dificultad para coordinar los movimientos necesarios para hablar. Errores inconsistentes, esfuerzo visible al hablar. Requiere terapia especializada. Evaluación en Chillán.",
    senales: [
      "Errores inconsistentes (dice bien a veces y mal otras)",
      "Esfuerzo visible al intentar hablar",
      "Mejor imitación que habla espontánea",
      "Pocas consonantes o vocales en el repertorio",
    ],
    servicioHref: "/tratamientos/apraxia-del-habla-infantil-chillan",
    glosarioHref: "/glosario/apraxia-del-habla",
    whatsappText: "Hola, quiero consultar por apraxia del habla",
  },
  {
    slug: "dislexia",
    titulo: "Fonoaudiología y Dislexia en Chillán",
    subtitulo: "Evaluación de las bases del lenguaje oral para la lectura",
    descripcion:
      "La dislexia es una dificultad persistente para leer con fluidez y precisión. La fonoaudióloga evalúa las bases orales de la lectura: conciencia fonológica, vocabulario y comprensión. El diagnóstico formal se hace con evaluaciones especializadas.",
    senales: [
      "Dificultad persistente para aprender a leer",
      "Confunde letras (b/d, p/q)",
      "Lee muy lento o con muchos errores",
      "Problemas de ortografía a pesar de esfuerzo",
    ],
    servicioHref: "/servicios/dificultades-lectoescritura",
    glosarioHref: "/glosario/dislexia",
    whatsappText: "Hola, quiero consultar por dislexia",
  },
  {
    slug: "disfemia",
    titulo: "Disfemia (Tartamudez) en Chillán",
    subtitulo: "Apoyo fonoaudiológico para la fluidez del habla",
    descripcion:
      "La disfemia o tartamudez afecta la fluidez: repeticiones, prolongaciones o bloqueos. La intervención temprana mejora el pronóstico. Evaluación y terapia en Chillán para niños con dificultades de fluidez.",
    senales: [
      "Repeticiones de sonidos o sílabas",
      "Prolongaciones de sonidos",
      "Bloqueos al iniciar palabras",
      "Tensión o esfuerzo visible al hablar",
    ],
    servicioHref: "/servicios/trastornos-del-habla",
    glosarioHref: "/glosario/disfemia",
    whatsappText: "Hola, quiero consultar por tartamudez",
  },
  {
    slug: "tea-comunicacion",
    titulo: "TEA y Comunicación en Chillán",
    subtitulo: "Apoyo fonoaudiológico para niños con autismo",
    descripcion:
      "Muchos niños con TEA necesitan apoyo en el lenguaje y en su uso social. Trabajamos comunicación funcional, pragmática y desarrollo del lenguaje. Evaluación y terapia en Chillán adaptada a cada niño.",
    senales: [
      "Poco o ningún lenguaje verbal",
      "Dificultad para usar el lenguaje en contexto social",
      "Repetición de frases sin uso comunicativo",
      "Dificultad para seguir turnos de conversación",
    ],
    servicioHref: "/servicios/tea-trastorno-espectro-autista",
    glosarioHref: "/glosario/tea",
    whatsappText: "Hola, quiero consultar por TEA y comunicación",
  },
  {
    slug: "lectoescritura",
    titulo: "Lectoescritura en Chillán",
    subtitulo: "La base suele estar en el lenguaje oral",
    descripcion:
      "Muchas dificultades para leer o escribir parten del lenguaje oral: conciencia fonológica, vocabulario y comprensión. En Chillán la evaluación es presencial y revisa esas bases para saber qué apoyo necesita tu hijo.",
    senales: [
      "Dificultad para aprender letras y sus sonidos",
      "Lee lento o con muchos errores",
      "Confunde letras similares",
      "Problemas de comprensión lectora",
    ],
    servicioHref: "/servicios/dificultades-lectoescritura",
    glosarioHref: "/glosario/conciencia-fonologica",
    whatsappText: "Hola, quiero consultar por dificultades de lectoescritura",
  },
] as const;

export type SlugPatologia = (typeof PATOLOGIAS)[number]["slug"];

export function getPatologiaBySlug(slug: string) {
  return PATOLOGIAS.find((p) => p.slug === slug);
}
