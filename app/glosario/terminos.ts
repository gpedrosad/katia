export type GlosarioFaq = {
  question: string;
  answer: string;
};

export type GlosarioTermino = {
  slug: string;
  term: string;
  shortDescription: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: string;
  subtitle: string;
  definitionParagraphs: string[];
  commonSigns: string[];
  whenToConsult: string[];
  faqs: GlosarioFaq[];
  relatedSlugs: string[];
  /** Enlaces contextuales fuera del glosario. Solo se muestran si existen. */
  seeAlso?: { href: string; label: string }[];
  chillanSlug?: string;
  servicioHref?: string;
  whatsappText: string;
  /** URL de referencia clínica verificada (ASHA responde 200 aunque la página no exista: revisar el contenido) */
  sourceUrl?: string;
  sourceLabel?: string;
};

/** Rutas estáticas con prioridad sobre [slug] */
export const STATIC_GLOSSARY_SLUGS = [
  "dislalia",
  "tel",
  "retraso-del-habla",
  "logopeda",
  "tdl",
] as const;

export const GLOSARIO_TERMINOS: GlosarioTermino[] = [
  {
    slug: "dislalia",
    term: "Dislalia",
    shortDescription:
      "Dificultad para pronunciar ciertos sonidos correctamente.",
    category: "Trastornos del habla",
    metaTitle: "¿Qué es la dislalia? | Causas, síntomas y tratamiento",
    metaDescription:
      "Qué es la dislalia: dificultad para pronunciar sonidos correctamente. Conoce tipos, causas, síntomas y tratamiento fonoaudiológico.",
    keywords: [
      "qué es dislalia",
      "dislalia definición",
      "dislalia en niños",
      "pronunciación incorrecta",
    ],
    headline: "¿Qué es la dislalia?",
    subtitle:
      "Trastorno del habla por dificultad para articular sonidos. Guía para padres.",
    definitionParagraphs: [
      "La dislalia es un trastorno del habla en el que el niño omite, sustituye o distorsiona sonidos al hablar. Es uno de los motivos más frecuentes de consulta fonoaudiológica en la infancia.",
      "Con evaluación y tratamiento oportuno, la mayoría de los casos mejora de forma significativa y el habla se vuelve más clara para la familia, el colegio y el entorno social.",
    ],
    commonSigns: [
      "Omite sonidos (dice «ato» en vez de «gato»)",
      "Sustituye sonidos (dice «tasa» en vez de «casa»)",
      "Distorsiona la r, s, l u otros fonemas",
      "Persisten errores después de los 5-6 años",
    ],
    whenToConsult: [
      "Si a los 5-6 años aún hay sonidos que no se pronuncian bien",
      "Si el niño se frustra porque no le entienden",
      "Si el colegio o familiares reportan dificultad para comprenderlo",
    ],
    faqs: [
      {
        question: "¿Qué es la dislalia?",
        answer:
          "La dislalia es un trastorno del habla caracterizado por la dificultad para pronunciar ciertos sonidos correctamente. El niño puede omitir, sustituir o distorsionar sonidos al hablar.",
      },
      {
        question: "¿A qué edad se corrige la dislalia?",
        answer:
          "La mayoría de los sonidos deben estar adquiridos a los 4-5 años. Si después de esa edad persisten errores de pronunciación, es recomendable consultar a un fonoaudiólogo.",
      },
      {
        question: "¿La dislalia se cura con tratamiento?",
        answer:
          "Sí, la mayoría de los casos de dislalia se corrigen completamente con tratamiento fonoaudiológico. El tiempo depende de la cantidad y tipo de sonidos afectados.",
      },
    ],
    relatedSlugs: ["trastorno-fonologico", "praxias-orofaciales"],
    chillanSlug: "dislalia",
    servicioHref: "/servicios/trastornos-del-habla",
    whatsappText: "Hola, quiero consultar por dislalia",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/articulation-and-phonology/",
    sourceLabel: "ASHA — Articulation and Phonology (en inglés)",
  },
  {
    slug: "tel",
    term: "TEL (Trastorno Específico del Lenguaje)",
    shortDescription:
      "Trastorno que afecta la adquisición del lenguaje sin causa aparente.",
    category: "Trastornos del lenguaje",
    metaTitle: "¿Qué es el TEL? | Trastorno específico del lenguaje",
    metaDescription:
      "Qué es el TEL (Trastorno Específico del Lenguaje): causas, síntomas, diagnóstico y tratamiento. Guía para padres.",
    keywords: [
      "qué es TEL",
      "trastorno específico del lenguaje",
      "TEL en niños",
      "síntomas TEL",
    ],
    headline: "¿Qué es el TEL?",
    subtitle:
      "Trastorno Específico del Lenguaje (TDL): guía sobre síntomas, diagnóstico y tratamiento.",
    definitionParagraphs: [
      "El TEL o TDL (Trastorno del Desarrollo del Lenguaje) es un trastorno del neurodesarrollo que afecta la adquisición y el desarrollo del lenguaje sin una causa evidente como pérdida auditiva, discapacidad intelectual o daño neurológico.",
      "Los estudios que reúne la ASHA lo sitúan entre 6,4% y 8,5% de los niños, según el país y la edad. Con intervención fonoaudiológica, muchos avanzan en vocabulario, gramática y comprensión.",
    ],
    commonSigns: [
      "Vocabulario muy limitado para la edad",
      "Oraciones cortas cuando los pares hablan con frases más largas",
      "Dificultad para seguir instrucciones de 2-3 pasos",
      "Frustración al comunicarse o dificultades escolares pese a buena inteligencia",
    ],
    whenToConsult: [
      "Si el lenguaje va claramente por detrás de otros niños de su edad",
      "Si las dificultades persisten más de 6 meses sin mejoría",
      "Si hay preocupación del colegio o del pediatra",
    ],
    faqs: [
      {
        question: "¿Qué significa TEL?",
        answer:
          "TEL significa Trastorno Específico del Lenguaje. Es un trastorno del neurodesarrollo que afecta la adquisición del lenguaje sin causa aparente como pérdida auditiva o discapacidad intelectual.",
      },
      {
        question: "¿El TEL es lo mismo que TDL?",
        answer:
          "Sí. Actualmente se usa más el término TDL (Trastorno del Desarrollo del Lenguaje) en lugar de TEL. Ambos nombres se refieren a la misma condición.",
      },
      {
        question: "¿El TEL se cura?",
        answer:
          "El TEL es una condición que puede acompañar a la persona, pero con tratamiento adecuado los niños mejoran significativamente y desarrollan estrategias para comunicarse con eficacia.",
      },
    ],
    relatedSlugs: ["disfasia", "retraso-del-lenguaje"],
    chillanSlug: "tel",
    servicioHref: "/servicios/tel-trastorno-especifico-lenguaje",
    whatsappText: "Hola, quiero consultar por TEL",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/",
    sourceLabel: "ASHA — Spoken Language Disorders (en inglés)",
  },
  {
    slug: "tea",
    term: "TEA (Trastorno del Espectro Autista)",
    shortDescription:
      "Condición del neurodesarrollo que puede afectar la comunicación.",
    category: "Desarrollo",
    metaTitle: "¿Qué es el TEA? | Comunicación y lenguaje explicado",
    metaDescription:
      "Qué es el TEA (Trastorno del Espectro Autista) y cómo puede afectar la comunicación y el lenguaje en niños. Guía para padres.",
    keywords: [
      "qué es TEA",
      "trastorno del espectro autista",
      "TEA comunicación",
      "autismo lenguaje",
    ],
    headline: "¿Qué es el TEA?",
    subtitle:
      "Trastorno del Espectro Autista y su relación con la comunicación y el lenguaje.",
    definitionParagraphs: [
      "El TEA (Trastorno del Espectro Autista) es una condición del neurodesarrollo que puede influir en la comunicación social, el lenguaje, la interacción y los patrones de conducta.",
      "No todos los niños con TEA presentan el mismo perfil de lenguaje: algunos hablan con fluidez pero con dificultades pragmáticas; otros tienen poco lenguaje verbal y requieren apoyos de comunicación aumentativa.",
    ],
    commonSigns: [
      "Poco o ningún lenguaje verbal en algunos casos",
      "Dificultad para usar el lenguaje en contexto social",
      "Repetición de frases sin uso comunicativo claro",
      "Dificultad para seguir turnos de conversación o entender gestos",
    ],
    whenToConsult: [
      "Si hay retraso del lenguaje junto con dificultades sociales persistentes",
      "Si el niño no responde a su nombre o evita contacto visual de forma marcada",
      "Si necesitas orientación sobre cómo estimular la comunicación en casa",
    ],
    faqs: [
      {
        question: "¿El TEA siempre implica retraso del lenguaje?",
        answer:
          "No siempre. Algunos niños con TEA hablan bien pero tienen dificultades para usar el lenguaje de forma socialmente adecuada. Otros presentan retraso significativo del lenguaje verbal.",
      },
      {
        question: "¿La fonoaudiología ayuda en el TEA?",
        answer:
          "Sí. La fonoaudióloga trabaja comunicación funcional, lenguaje, pragmática y, cuando corresponde, sistemas alternativos o aumentativos de comunicación.",
      },
      {
        question: "¿A qué edad conviene intervenir?",
        answer:
          "Cuanto antes, mejor. La intervención temprana favorece el desarrollo de la comunicación y reduce la frustración familiar y del niño.",
      },
    ],
    relatedSlugs: ["tel", "retraso-del-lenguaje"],
    chillanSlug: "tea-comunicacion",
    servicioHref: "/servicios/tea-trastorno-espectro-autista",
    whatsappText: "Hola, quiero consultar por TEA y comunicación",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/autism/",
    sourceLabel: "ASHA — Autism (en inglés)",
  },
  {
    slug: "trastorno-fonologico",
    term: "Trastorno fonológico",
    shortDescription:
      "Patrones sistemáticos de errores en los sonidos del habla.",
    category: "Trastornos del habla",
    metaTitle: "¿Qué es el trastorno fonológico?",
    metaDescription:
      "Trastorno fonológico: patrones de errores en los sonidos (omisiones y sustituciones). Diferencia con la dislalia y cuándo evaluar.",
    keywords: [
      "qué es trastorno fonológico",
      "trastorno fonológico definición",
      "errores fonológicos niños",
      "diferencia trastorno fonológico y dislalia",
      "patrones fonológicos",
    ],
    headline: "¿Qué es el trastorno fonológico?",
    subtitle:
      "Patrones sistemáticos de errores en los sonidos que afectan la inteligibilidad del habla.",
    definitionParagraphs: [
      "El trastorno fonológico se refiere a dificultades en el sistema de sonidos del idioma: el niño no solo falla un sonido aislado, sino que aplica patrones de error repetidos (sustituciones, omisiones, simplificaciones).",
      "A diferencia de errores evolutivos puntuales, estos patrones persisten y pueden hacer que el habla sea difícil de entender, especialmente para personas fuera del núcleo familiar.",
    ],
    commonSigns: [
      "Múltiples sustituciones de sonidos de forma consistente",
      "Elimina sílabas («pato» por «zapato»)",
      "Simplifica grupos consonánticos",
      "Habla poco inteligible después de los 4 años",
    ],
    whenToConsult: [
      "Si los errores son muchos y siguen un patrón, no solo un sonido",
      "Si a los 4-5 años la familia o el colegio tienen dificultad para entenderlo",
      "Si el niño evita hablar por vergüenza o frustración",
    ],
    faqs: [
      {
        question: "¿En qué se diferencia del trastorno articulatorio?",
        answer:
          "En el trastorno fonológico predominan patrones de error en el sistema de sonidos; en el articulatorio hay dificultad motora para producir sonidos concretos. A menudo se evalúan juntos.",
      },
      {
        question: "¿Se puede tratar en la infancia?",
        answer:
          "Sí. Con terapia fonoaudiológica especializada se trabajan los patrones fonológicos hasta lograr mayor claridad del habla.",
      },
      {
        question: "¿A qué edad debería preocuparme?",
        answer:
          "Si después de los 4 años persisten muchos errores sistemáticos y el habla no es clara para desconocidos, conviene una evaluación.",
      },
    ],
    relatedSlugs: ["dislalia", "conciencia-fonologica"],
    seeAlso: [
      {
        href: "/comparaciones/dislalia-vs-trastorno-fonologico",
        label: "la diferencia entre dislalia y trastorno fonológico",
      },
      {
        href: "/servicios/evaluacion-del-habla-infantil-chillan",
        label: "la evaluación del habla infantil",
      },
      {
        href: "/recursos/senales-de-alerta-del-lenguaje-y-habla",
        label: "las señales de alerta del lenguaje y el habla",
      },
    ],
    chillanSlug: "trastorno-fonologico",
    servicioHref: "/servicios/trastornos-del-habla",
    whatsappText: "Hola, quiero consultar por trastorno fonológico",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/articulation-and-phonology/",
    sourceLabel: "ASHA — Articulation and Phonology (en inglés)",
  },
  {
    slug: "retraso-del-lenguaje",
    term: "Retraso del lenguaje",
    shortDescription:
      "Desarrollo del lenguaje más lento de lo esperado para la edad.",
    category: "Trastornos del lenguaje",
    metaTitle: "¿Qué es el retraso del lenguaje?",
    metaDescription:
      "Definición de retraso del lenguaje: desarrollo más lento (vocabulario, frases, comprensión). Señales por edad, diferencia con TEL, cuándo es transitorio.",
    keywords: [
      "qué es retraso del lenguaje",
      "retraso del lenguaje definición",
      "niño habla poco",
      "desarrollo del lenguaje lento",
      "hitos del lenguaje",
      "diferencia retraso lenguaje y TEL",
    ],
    headline: "¿Qué es el retraso del lenguaje?",
    subtitle:
      "Cuando el niño adquiere el lenguaje más lento de lo esperado para su edad.",
    definitionParagraphs: [
      "El retraso del lenguaje describe un desarrollo del lenguaje oral más lento que el esperado: menos palabras, frases más cortas o comprensión reducida para la edad.",
      "En algunos casos es transitorio con estimulación adecuada; en otros puede ser señal de un trastorno persistente como el TEL. Una evaluación permite orientar el camino.",
    ],
    commonSigns: [
      "A los 2 años dice menos de 50 palabras",
      "No junta dos palabras («mamá agua») a tiempo",
      "Vocabulario muy limitado frente a pares",
      "Dificultad para seguir instrucciones o contar experiencias",
    ],
    whenToConsult: [
      "Si a los 2 años hay muy pocas palabras o no combina palabras",
      "Si a los 3 años solo la familia cercana le entiende con facilidad",
      "Si no hay mejoría evidente en 3-6 meses con estimulación en casa",
    ],
    faqs: [
      {
        question: "¿El retraso del lenguaje es lo mismo que el TEL?",
        answer:
          "No necesariamente. El retraso puede ser temporal; el TEL implica dificultades persistentes sin causa aparente. Solo una evaluación puede diferenciarlos.",
      },
      {
        question: "¿Se resuelve solo?",
        answer:
          "Algunos niños alcanzan hitos con el tiempo, pero muchos requieren estimulación o terapia. Esperar demasiado puede retrasar el apoyo necesario.",
      },
      {
        question: "¿Qué hace la fonoaudióloga?",
        answer:
          "Evalúa comprensión y expresión, identifica áreas afectadas y diseña un plan de intervención con objetivos claros para la familia y, si corresponde, el colegio.",
      },
    ],
    relatedSlugs: ["tel", "tdl"],
    seeAlso: [
      {
        href: "/comparaciones/tel-vs-retraso-del-lenguaje",
        label: "la diferencia entre TEL y retraso del lenguaje",
      },
      {
        href: "/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje",
        label: "la diferencia entre retraso del habla y del lenguaje",
      },
      {
        href: "/recursos/senales-de-alerta-del-lenguaje-y-habla",
        label: "las señales de alerta del lenguaje y el habla",
      },
    ],
    chillanSlug: "retraso-del-lenguaje",
    servicioHref: "/servicios/terapia-lenguaje-infantil",
    whatsappText: "Hola, quiero consultar por retraso del lenguaje",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/late-language-emergence/",
    sourceLabel: "ASHA — Late Language Emergence (en inglés)",
  },
  {
    slug: "conciencia-fonologica",
    term: "Conciencia fonológica",
    shortDescription:
      "Habilidad para identificar y manipular los sonidos del lenguaje.",
    category: "Habilidades",
    metaTitle: "¿Qué es la conciencia fonológica?",
    metaDescription:
      "Conciencia fonológica: reconocer sonidos (rimas, sílabas, fonemas) sin leer. Base de la lectoescritura y cómo evaluarla.",
    keywords: [
      "qué es conciencia fonológica",
      "conciencia fonológica definición",
      "rimas niños",
      "base lectoescritura",
      "sonidos del lenguaje",
      "pre-lectura fonología",
    ],
    headline: "¿Qué es la conciencia fonológica?",
    subtitle:
      "Habilidad para reconocer y jugar con los sonidos del habla; base de la lectoescritura.",
    definitionParagraphs: [
      "La conciencia fonológica es la capacidad de identificar, segmentar, combinar y manipular los sonidos del lenguaje (rimas, sílabas, fonemas) sin necesidad de leer.",
      "Es uno de los predictores más importantes del éxito en lectura y escritura. Déficits en esta área suelen aparecer antes de que el niño falle formalmente en la escuela.",
    ],
    commonSigns: [
      "Dificultad para identificar rimas o palabras que empiezan igual",
      "Problemas para contar sílabas o separar sonidos en palabras",
      "Lentitud o errores al aprender letras y sus sonidos",
      "Lectura inicial muy laboriosa pese a buena comprensión oral",
    ],
    whenToConsult: [
      "Si en preescolar o primer básico cuesta jugar con sonidos y rimas",
      "Si hay antecedentes de TEL y dificultades escolares en lectura",
      "Si el colegio reporta problemas persistentes en lectura inicial",
    ],
    faqs: [
      {
        question: "¿La conciencia fonológica se enseña?",
        answer:
          "Sí. Mediante juegos, rimas, segmentación de palabras y actividades planificadas se puede fortalecer antes y durante el proceso de lectoescritura.",
      },
      {
        question: "¿Está relacionada con la dislexia?",
        answer:
          "Sí. Muchas dificultades de lectura tienen base en el lenguaje oral, incluida la conciencia fonológica. Por eso la fonoaudiología interviene en lectoescritura.",
      },
      {
        question: "¿A qué edad se evalúa?",
        answer:
          "Desde preescolar se pueden observar habilidades tempranas; entre 5 y 7 años es clave si hay señales de riesgo para la lectura.",
      },
    ],
    relatedSlugs: ["dislexia", "trastorno-fonologico"],
    seeAlso: [
      {
        href: "/lectoescritura/habilidades-de-conciencia-fonologica",
        label: "las habilidades de conciencia fonológica y cómo jugarlas en casa",
      },
      {
        href: "/servicios/conciencia-fonologica-chillan",
        label: "la conciencia fonológica en la consulta",
      },
      {
        href: "/contacto-fonoaudiologa-chillan",
        label: "el contacto de la fonoaudióloga en Chillán",
      },
    ],
    chillanSlug: "lectoescritura",
    servicioHref: "/servicios/dificultades-lectoescritura",
    whatsappText: "Hola, quiero consultar por conciencia fonológica",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/written-language-disorders/",
    sourceLabel: "ASHA — Written Language Disorders (en inglés)",
  },
  {
    slug: "disfasia",
    term: "Disfasia",
    shortDescription:
      "Otro nombre histórico para el Trastorno Específico del Lenguaje (TEL).",
    category: "Trastornos del lenguaje",
    metaTitle: "¿Qué es la disfasia? | Nombre antiguo del TEL",
    metaDescription:
      "Definición de disfasia: nombre tradicional del TEL/TDL (trastorno del lenguaje sin causa aparente). Relación con TEL, síntomas y tratamiento.",
    keywords: [
      "qué es disfasia",
      "disfasia definición",
      "disfasia infantil",
      "disfasia y TEL",
      "disfasia es TEL",
      "diferencia disfasia TEL",
    ],
    headline: "¿Qué es la disfasia?",
    subtitle:
      "Término clásico para dificultades específicas del lenguaje; hoy suele llamarse TEL o TDL.",
    definitionParagraphs: [
      "La disfasia es un término tradicional que describía dificultades en la adquisición y uso del lenguaje sin alteración general de la inteligencia ni causa neurológica evidente.",
      "En la práctica clínica actual se prefiere hablar de TEL o TDL (Trastorno del Desarrollo del Lenguaje), pero muchas familias y colegios aún usan la palabra disfasia.",
    ],
    commonSigns: [
      "Vocabulario reducido para la edad",
      "Oraciones incompletas o gramaticalmente pobres",
      "Dificultad para comprender o seguir instrucciones complejas",
      "Problemas escolares en lenguaje y, a veces, en lectura",
    ],
    whenToConsult: [
      "Si te han dicho que tu hijo «tiene disfasia» o sospechas TEL",
      "Si el lenguaje no progresa pese a estimulación en casa",
      "Si necesitas un informe claro para el colegio o PIE",
    ],
    faqs: [
      {
        question: "¿Disfasia y TEL son lo mismo?",
        answer:
          "En términos generales, sí. La disfasia es un nombre antiguo; TEL y TDL son los términos actuales para el mismo tipo de dificultad del lenguaje.",
      },
      {
        question: "¿La disfasia afecta la inteligencia?",
        answer:
          "No la inteligencia general. Afecta específicamente áreas del lenguaje (vocabulario, gramática, comprensión o expresión).",
      },
      {
        question: "¿Se trata con fonoaudiología?",
        answer:
          "Sí. El tratamiento es fonoaudiológico, prolongado e individualizado, con coordinación familiar y escolar.",
      },
    ],
    relatedSlugs: ["tel", "tdl", "retraso-del-lenguaje"],
    seeAlso: [
      {
        href: "/comparaciones/tel-vs-retraso-del-lenguaje",
        label: "la diferencia entre TEL y retraso del lenguaje",
      },
      {
        href: "/contacto-fonoaudiologa-chillan",
        label: "el contacto de la fonoaudióloga en Chillán",
      },
    ],
    chillanSlug: "tel",
    servicioHref: "/servicios/tel-trastorno-especifico-lenguaje",
    whatsappText: "Hola, quiero consultar por disfasia o TEL",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/",
    sourceLabel: "ASHA — Spoken Language Disorders (en inglés)",
  },
  {
    slug: "disartria",
    term: "Disartria",
    shortDescription:
      "Dificultad para hablar por debilidad de los músculos del habla.",
    category: "Trastornos del habla",
    metaTitle: "¿Qué es la disartria? | Alteración neuromuscular del habla",
    metaDescription:
      "Definición de disartria: habla poco clara por alteración de músculos (labios, lengua, mandíbula). Diferencia con dislalia, señales y tratamiento.",
    keywords: [
      "qué es disartria",
      "disartria definición",
      "disartria infantil",
      "habla poco clara",
      "músculos del habla",
      "diferencia disartria dislalia",
    ],
    headline: "¿Qué es la disartria?",
    subtitle:
      "Trastorno del habla causado por debilidad o incoordinación de los músculos que intervienen al hablar.",
    definitionParagraphs: [
      "La disartria es una dificultad para articular el habla debido a alteraciones en el control neuromuscular de labios, lengua, mandíbula y paladar.",
      "El habla puede sonar imprecisa, lenta, con volumen bajo o con esfuerzo visible. Requiere evaluación médica y fonoaudiológica para identificar la causa y planificar rehabilitación.",
    ],
    commonSigns: [
      "Habla poco clara o «arrastrada»",
      "Debilidad o movimientos limitados en boca y lengua",
      "Esfuerzo visible al hablar",
      "Dificultad para masticar o deglutir en algunos casos",
    ],
    whenToConsult: [
      "Si el habla empeoró tras una enfermedad neurológica o lesión",
      "Si hay diagnóstico médico que afecte músculos orofaciales",
      "Si la inteligibilidad del habla disminuye de forma progresiva",
    ],
    faqs: [
      {
        question: "¿La disartria es lo mismo que la dislalia?",
        answer:
          "No. La dislalia suele ser funcional y se centra en sonidos; la disartria tiene base neuromuscular y afecta la calidad global del habla.",
      },
      {
        question: "¿Se puede mejorar con terapia?",
        answer:
          "En muchos casos sí, con ejercicios de fuerza, coordinación, respiración y articulación adaptados al perfil del niño.",
      },
      {
        question: "¿Siempre necesita evaluación médica?",
        answer:
          "Sí, es recomendable descartar o acompañar causas neurológicas junto con la intervención fonoaudiológica.",
      },
    ],
    relatedSlugs: ["apraxia-del-habla", "praxias-orofaciales"],
    seeAlso: [
      {
        href: "/servicios/evaluacion-del-habla-infantil-chillan",
        label: "la evaluación del habla infantil",
      },
      {
        href: "/contacto-fonoaudiologa-chillan",
        label: "el contacto de la fonoaudióloga en Chillán",
      },
    ],
    servicioHref: "/servicios/trastornos-del-habla",
    whatsappText: "Hola, quiero consultar por disartria",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/dysarthria-in-adults/",
    sourceLabel: "ASHA — Dysarthria in Adults (en inglés)",
  },
  {
    slug: "apraxia-del-habla",
    term: "Apraxia del habla",
    shortDescription:
      "Dificultad para planificar los movimientos necesarios para hablar.",
    category: "Trastornos del habla",
    metaTitle: "¿Qué es la apraxia del habla infantil?",
    metaDescription:
      "Apraxia del habla infantil: dificultad para programar los movimientos del habla y errores inconsistentes. Señales y tratamiento.",
    keywords: [
      "qué es apraxia del habla infantil",
      "apraxia del habla definición",
      "AHS definición",
      "errores inconsistentes habla",
      "planificación motora del habla",
      "apraxia infantil",
    ],
    headline: "¿Qué es la apraxia del habla?",
    subtitle:
      "Dificultad para planificar y coordinar los movimientos del habla; también llamada AHS.",
    definitionParagraphs: [
      "La apraxia del habla infantil (AHS) es un trastorno en el que el niño tiene dificultad para programar y ejecutar los movimientos necesarios para producir sonidos y sílabas de forma consistente.",
      "A menudo se observan intentos de corrección, errores variables (a veces acierta, a veces no) y mejor desempeño al imitar que al hablar espontáneamente.",
    ],
    commonSigns: [
      "Errores inconsistentes en los mismos sonidos o palabras",
      "Esfuerzo visible al intentar hablar",
      "Mejor imitación que habla espontánea",
      "Repertorio limitado de consonantes y vocales",
    ],
    whenToConsult: [
      "Si el habla es muy poco clara y los errores «cambian» de un día a otro",
      "Si hay sospecha de AHS tras evaluación inicial",
      "Si el progreso con terapia general de articulación es lento",
    ],
    faqs: [
      {
        question: "¿La apraxia del habla se cura?",
        answer:
          "Con tratamiento especializado e intensivo muchos niños logran habla más clara y funcional, aunque el tiempo de intervención suele ser mayor que en otros trastornos del habla.",
      },
      {
        question: "¿Cómo se diagnostica?",
        answer:
          "Mediante evaluación fonoaudiológica que observa consistencia de errores, imitación, prosodia y perfil motor del habla.",
      },
      {
        question: "¿Es frecuente?",
        answer:
          "Es menos frecuente que la dislalia o el trastorno fonológico, pero debe sospecharse cuando el cuadro encaja con el perfil descrito.",
      },
    ],
    relatedSlugs: ["disartria", "praxias-orofaciales"],
    seeAlso: [
      {
        href: "/tratamientos/apraxia-del-habla-infantil-chillan",
        label: "el tratamiento de la apraxia del habla en Chillán",
      },
      {
        href: "/recursos/senales-de-alerta-del-lenguaje-y-habla",
        label: "las señales de alerta del lenguaje y el habla",
      },
    ],
    chillanSlug: "apraxia-del-habla",
    servicioHref: "/servicios/trastornos-del-habla",
    whatsappText: "Hola, quiero consultar por apraxia del habla",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/childhood-apraxia-of-speech/",
    sourceLabel: "ASHA — Childhood Apraxia of Speech (en inglés)",
  },
  {
    slug: "disfemia",
    term: "Disfemia (Tartamudez)",
    shortDescription:
      "Alteración de la fluidez del habla con repeticiones o bloqueos.",
    category: "Trastornos del habla",
    metaTitle: "¿Qué es la disfemia? | Tartamudez",
    metaDescription:
      "Definición de disfemia (tartamudez): alteración de fluidez con repeticiones, prolongaciones, bloqueos. Cuándo es normal, cuándo intervenir temprano.",
    keywords: [
      "qué es disfemia",
      "disfemia definición",
      "disfemia tartamudez",
      "tartamudez niños",
      "fluidez del habla",
      "tratamiento tartamudez",
    ],
    headline: "¿Qué es la disfemia?",
    subtitle:
      "Tartamudez: alteración de la fluidez del habla con repeticiones, prolongaciones o bloqueos.",
    definitionParagraphs: [
      "La disfemia, conocida popularmente como tartamudez, es un trastorno de la fluidez del habla. Puede incluir repeticiones de sonidos o sílabas, prolongaciones o bloqueos al iniciar palabras.",
      "En niños pequeños puede aparecer de forma evolutiva; si persiste o genera tensión y evitación, la evaluación fonoaudiológica temprana mejora el pronóstico.",
    ],
    commonSigns: [
      "Repeticiones de sonidos, sílabas o palabras",
      "Prolongaciones («ssssí»)",
      "Bloqueos sin sonido al iniciar frases",
      "Tensión facial o movimientos al hablar",
    ],
    whenToConsult: [
      "Si la tartamudez dura más de 6 meses en preescolar",
      "Si el niño evita hablar o muestra frustración",
      "Si hay antecedentes familiares y empeoramiento progresivo",
    ],
    faqs: [
      {
        question: "¿Toda tartamudez en niños pequeños es disfemia?",
        answer:
          "No. Entre 2 y 5 años puede haber disfluencias normales. Si persisten, son tensas o hay evitación, conviene evaluar.",
      },
      {
        question: "¿Se trata con fonoaudiología?",
        answer:
          "Sí. Se trabajan fluidez, manejo de la tensión y estrategias para el niño y la familia.",
      },
      {
        question: "¿Afecta la autoestima?",
        answer:
          "Puede hacerlo si no se aborda. Por eso la intervención temprana y un ambiente comunicativo tranquilo son clave.",
      },
    ],
    relatedSlugs: ["dislalia", "apraxia-del-habla"],
    seeAlso: [
      {
        href: "/tartamudez",
        label: "las guías de tartamudez",
      },
      {
        href: "/contacto-fonoaudiologa-chillan",
        label: "el contacto de la fonoaudióloga en Chillán",
      },
    ],
    chillanSlug: "disfemia",
    servicioHref: "/servicios/trastornos-del-habla",
    whatsappText: "Hola, quiero consultar por tartamudez",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/fluency-disorders/",
    sourceLabel: "ASHA — Fluency Disorders (en inglés)",
  },
  {
    slug: "dislexia",
    term: "Dislexia",
    shortDescription:
      "Dificultad específica para aprender a leer de origen neurobiológico.",
    category: "Lectoescritura",
    metaTitle: "¿Qué es la dislexia? | Definición breve",
    metaDescription:
      "Definición breve de dislexia: dificultad específica para aprender a leer, con base en el lenguaje oral.",
    keywords: [
      "qué es dislexia",
      "dislexia definición",
      "dislexia niños",
      "dificultad para leer",
      "qué significa dislexia",
    ],
    headline: "¿Qué es la dislexia?",
    subtitle:
      "Definición breve: dificultad específica y persistente para aprender a leer; suele tener base en el lenguaje oral.",
    definitionParagraphs: [
      "La dislexia es una dificultad específica para el aprendizaje de la lectura de origen neurobiológico. No se debe a falta de inteligencia ni de esfuerzo.",
      "Muchas veces está relacionada con el lenguaje oral (conciencia fonológica, vocabulario, memoria verbal). La fonoaudiología trabaja esas bases junto con estrategias de lectura.",
    ],
    commonSigns: [
      "Lectura lenta, con muchos errores o laboriosa",
      "Confusión persistente de letras (b/d, p/q)",
      "Dificultad para decodificar palabras nuevas",
      "Problemas de ortografía pese a repasar",
    ],
    whenToConsult: [
      "Si en primer o segundo básico la lectura no despega pese a apoyo",
      "Si hay antecedentes de TEL o dificultades de lenguaje oral",
      "Si el niño evita leer o se frustra con tareas escolares",
    ],
    faqs: [
      {
        question: "¿La dislexia se cura?",
        answer:
          "Es una condición de por vida, pero con intervención adecuada el niño puede leer con mayor eficacia y compensar con estrategias y apoyos escolares.",
      },
      {
        question: "¿Por qué interviene la fonoaudióloga?",
        answer:
          "Porque la lectura se apoya en el lenguaje oral. Se evalúan y tratan habilidades como conciencia fonológica, vocabulario y comprensión.",
      },
      {
        question: "¿A qué edad se sospecha?",
        answer:
          "Suele detectarse entre 6 y 8 años, aunque señales de riesgo pueden observarse antes en preescolar.",
      },
    ],
    relatedSlugs: ["conciencia-fonologica", "tel"],
    chillanSlug: "dislexia",
    servicioHref: "/servicios/dificultades-lectoescritura",
    whatsappText: "Hola, quiero consultar por dislexia",
    sourceUrl:
      "https://www.asha.org/practice-portal/clinical-topics/written-language-disorders/",
    sourceLabel: "ASHA — Written Language Disorders (en inglés)",
  },
  {
    slug: "praxias-orofaciales",
    term: "Praxias orofaciales",
    shortDescription:
      "Ejercicios de los músculos de la boca, lengua y cara.",
    category: "Intervención",
    metaTitle: "¿Qué son las praxias orofaciales y para qué sirven?",
    metaDescription:
      "Las praxias orofaciales o bucofaciales son ejercicios de labios, lengua y mandíbula. Para qué sirven en terapia del habla, dislalia y apraxia.",
    keywords: [
      "qué son praxias orofaciales",
      "praxias orofaciales definición",
      "ejercicios lengua labios",
      "terapia del habla",
      "motricidad orofacial",
      "praxias para habla",
    ],
    headline: "¿Qué son las praxias orofaciales?",
    subtitle:
      "Ejercicios para fortalecer y coordinar los músculos de la boca, lengua y cara en terapia fonoaudiológica.",
    definitionParagraphs: [
      "Las praxias orofaciales son ejercicios planificados para mejorar la fuerza, movilidad y coordinación de los músculos que intervienen en el habla, la masticación y la deglución.",
      "Se usan frecuentemente en tratamiento de dislalia, trastornos del habla y apraxia, como preparación para enseñar sonidos correctos con mayor precisión.",
    ],
    commonSigns: [
      "No son un diagnóstico, sino una herramienta terapéutica",
      "Se indican cuando hay debilidad o poca coordinación oral",
      "Forman parte del plan cuando cuesta posicionar lengua o labios",
      "Se combinan con trabajo de sonidos y generalización al habla",
    ],
    whenToConsult: [
      "Si tu hijo está en terapia del habla y el fonoaudiólogo las incluye en el plan",
      "Si hay dificultades motoras orales asociadas a habla poco clara",
      "Si necesitas orientación sobre ejercicios seguros en casa",
    ],
    faqs: [
      {
        question: "¿Las praxias orofaciales solas corrigen la pronunciación?",
        answer:
          "No suelen bastar solas. Se combinan con enseñanza de sonidos, práctica en palabras y conversación para lograr cambios en el habla real.",
      },
      {
        question: "¿Se pueden hacer en casa?",
        answer:
          "Solo bajo indicación del fonoaudiólogo, con ejercicios específicos y frecuencia acordada para no sobrecargar al niño.",
      },
      {
        question: "¿Para qué edades sirven?",
        answer:
          "Se adaptan a la edad y tolerancia del niño, desde preescolar en adelante, siempre con supervisión profesional.",
      },
    ],
    relatedSlugs: ["dislalia", "apraxia-del-habla", "disartria"],
    seeAlso: [
      {
        href: "/servicios/evaluacion-del-habla-infantil-chillan",
        label: "la evaluación del habla infantil",
      },
      {
        href: "/contacto-fonoaudiologa-chillan",
        label: "el contacto de la fonoaudióloga en Chillán",
      },
    ],
    servicioHref: "/servicios/trastornos-del-habla",
    whatsappText: "Hola, quiero consultar por terapia del habla",
  },
  {
    slug: "tdl",
    term: "TDL (trastorno del desarrollo del lenguaje)",
    shortDescription:
      "Nombre actual del TEL: dificultades persistentes del lenguaje.",
    category: "Trastornos del lenguaje",
    metaTitle: "¿Qué es el TDL? | Trastorno del desarrollo del lenguaje",
    metaDescription:
      "Qué es el TDL (trastorno del desarrollo del lenguaje): el nombre actual del TEL. Señales y diferencia con el retraso del lenguaje.",
    keywords: [
      "qué es TDL",
      "trastorno del desarrollo del lenguaje",
      "TDL niños",
      "TEL y TDL",
    ],
    headline: "¿Qué es el TDL (trastorno del desarrollo del lenguaje)?",
    subtitle:
      "El nombre actual del TEL: dificultades persistentes para comprender o usar el lenguaje.",
    definitionParagraphs: [
      "El TDL (trastorno del desarrollo del lenguaje) es la denominación actual de lo que antes se llamaba TEL. Describe dificultades persistentes para comprender o usar el lenguaje oral que no se explican por pérdida auditiva, discapacidad intelectual u otro daño neurológico.",
    ],
    commonSigns: [
      "A los 3 años dice muy pocas palabras y no arma frases",
      "Vocabulario muy limitado para la edad",
      "Le cuesta seguir instrucciones simples",
    ],
    whenToConsult: [
      "Si a los 3 años no arma frases",
      "Si el colegio reporta dificultades de comprensión o expresión",
    ],
    faqs: [
      {
        question: "¿Qué significa TDL?",
        answer:
          "TDL es el trastorno del desarrollo del lenguaje. Es el término actual para lo que antes se llamaba TEL.",
      },
    ],
    relatedSlugs: ["tel", "disfasia", "retraso-del-lenguaje"],
    whatsappText:
      "Hola, quiero consultar por TDL (trastorno del desarrollo del lenguaje) en mi hijo",
  },
  {
    slug: "logopeda",
    term: "Logopeda / Logopedia",
    shortDescription:
      "Nombre de España para el fonoaudiólogo. En Chile se dice fonoaudiología.",
    category: "Terminología",
    metaTitle: "¿Qué es un logopeda? | Logopedia infantil",
    metaDescription:
      "Logopeda y logopedia son los nombres de España para el fonoaudiólogo y la fonoaudiología. Qué hace un logopeda infantil y cómo buscarlo en Chile.",
    keywords: [
      "logopeda",
      "logopedia",
      "logopeda infantil",
      "diferencia logopeda fonoaudiólogo",
      "logopeda España Chile",
    ],
    headline: "¿Qué es un logopeda?",
    subtitle:
      "Logopeda es el término que se usa principalmente en España para referirse a lo que en Chile llamamos fonoaudiólogo.",
    definitionParagraphs: [
      "Logopeda (o logopedia, como disciplina) es el nombre que se utiliza en España y algunos otros países de Europa para la profesión que en Chile, Argentina y la mayoría de países de Latinoamérica se conoce como fonoaudiólogo o fonoaudiología.",
      "Es la misma profesión: comunicación, lenguaje, habla, voz y deglución. Cambia el nombre según el país.",
    ],
    commonSigns: [
      "Logopeda = término en España",
      "Fonoaudiólogo/a = término en Chile, Argentina, Uruguay, Colombia",
      "Speech-Language Pathologist (SLP) = término en inglés (EE.UU., Canadá)",
      "Cambia el nombre según el país, no el trabajo",
    ],
    whenToConsult: [
      "Si buscas atención en Chile, pregunta por «fonoaudiólogo infantil» o «fonoaudióloga»",
      "Si buscas información en internet y encuentras contenido sobre «logopedia», es aplicable también a fonoaudiología",
      "Si estás en Chillán y tu hijo necesita apoyo con lenguaje o habla, consulta a una fonoaudióloga especialista en niños",
    ],
    faqs: [
      {
        question: "¿Logopeda y fonoaudiólogo es lo mismo?",
        answer:
          "Sí, es la misma profesión. Logopeda es el término usado en España; fonoaudiólogo es el término usado en Chile y la mayoría de Latinoamérica.",
      },
      {
        question: "¿En Chile se dice logopeda o fonoaudiólogo?",
        answer:
          "En Chile se dice fonoaudiólogo o fonoaudióloga. El término logopeda no se usa comúnmente en el país.",
      },
      {
        question: "¿Qué hace un logopeda/fonoaudiólogo infantil?",
        answer:
          "Evalúa y trata dificultades de comunicación, lenguaje, habla, pronunciación, lectoescritura y voz en niños. Trabaja con retraso del lenguaje, TEL, dislalia, tartamudez, dificultades de lectura y más.",
      },
    ],
    relatedSlugs: ["tel", "dislalia", "retraso-del-lenguaje"],
    servicioHref: "/fonoaudiologa-ninos-chillan",
    whatsappText: "Hola, quiero consultar por fonoaudiología infantil en Chillán",
  },
];

export const GLOSARIO_CATEGORIES = [
  ...new Set(GLOSARIO_TERMINOS.map((t) => t.category)),
];

/** Términos servidos por app/glosario/[slug]/page.tsx (excluye rutas estáticas) */
export const DYNAMIC_GLOSARIO_TERMINOS = GLOSARIO_TERMINOS.filter(
  (t) => !STATIC_GLOSSARY_SLUGS.includes(t.slug as (typeof STATIC_GLOSSARY_SLUGS)[number])
);

export function getTerminoBySlug(slug: string): GlosarioTermino | undefined {
  return GLOSARIO_TERMINOS.find((t) => t.slug === slug);
}

export function getRelatedTerminos(slugs: string[]): GlosarioTermino[] {
  return slugs
    .map((s) => getTerminoBySlug(s))
    .filter((t): t is GlosarioTermino => t !== undefined);
}
