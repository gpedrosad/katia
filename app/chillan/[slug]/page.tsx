import { Portrait } from "@/app/_components/Portrait";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATOLOGIAS, getPatologiaBySlug } from "./patologias";
import { WhatsAppCTA } from "../lenguaje-infantil/_components/WhatsAppCTA";
import { StickyWhatsApp } from "../lenguaje-infantil/_components/StickyWhatsApp";
import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { Footer } from "@/app/_components/Footer";
import { Header } from "@/app/_components/Header";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";

const DESCRIPTION_MAX_LENGTH = 155;
const DESCRIPTION_SUFFIX =
  " Evaluación y terapia en Chillán. Agenda por WhatsApp.";
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  tel: "¿A tu hijo le cuesta comprender o armar frases? Señales de TEL (TDL) y evaluación presencial en Chillán, con informe. Agenda por WhatsApp.",
  "tea-comunicacion":
    "Comunicación y lenguaje en niños con TEA en Chillán: comunicación funcional y uso social del lenguaje. Apoyo presencial. Agenda por WhatsApp.",
  "apraxia-del-habla":
    "Errores inconsistentes al hablar y esfuerzo visible: puede ser apraxia. Evaluación especializada en Chillán con plan claro. Agenda por WhatsApp.",
  dislalia:
    "¿Tu hijo omite sonidos o dice «tasa» por casa? Señales de dislalia por edad y cuándo pedir una evaluación en Chillán. Agenda por WhatsApp.",
  dislexia:
    "Fonoaudiología y dislexia en Chillán: evaluación de la conciencia fonológica y del lenguaje oral. El diagnóstico formal usa evaluaciones especializadas.",
  lectoescritura:
    "Si a tu hijo le cuesta leer o escribir, muchas veces la base está en el lenguaje oral. Evaluación presencial en Chillán. Agenda por WhatsApp.",
  "retraso-del-habla":
    "¿Cuesta entenderle a tu hijo para su edad? Señales de retraso del habla y cuándo pedir una evaluación en Chillán. Agenda por WhatsApp.",
  "trastorno-fonologico":
    "¿Tu hijo cambia u omite varios sonidos a la vez? Señales de trastorno fonológico y cuándo evaluar en Chillán. Agenda por WhatsApp.",
  "retraso-del-lenguaje":
    "Retraso del lenguaje en Chillán: pocas palabras a los 2 años o no junta dos. Evaluación presencial con informe y terapia. Agenda por WhatsApp.",
};

const TITLE_OVERRIDES: Record<string, string> = {
  tel: "TEL en Chillán | Evaluación y terapia local",
  "tea-comunicacion": "Comunicación y Lenguaje en Niños con TEA | Chillán",
  "apraxia-del-habla":
    "Apraxia del Habla Infantil Chillán | Eval. Especializada",
  dislalia: "Dislalia en Chillán | Señales por edad y cuándo consultar",
  dislexia: "Fonoaudiología y dislexia en Chillán: evaluación",
  disfemia: "Disfemia (Tartamudez) en Chillán | Evaluación y terapia",
  lectoescritura: "Lectoescritura en Chillán | Base del lenguaje",
  "retraso-del-habla":
    "Retraso del habla en Chillán | Señales y cuándo consultar",
  "trastorno-fonologico": "Trastorno fonológico en Chillán | Señales",
  "retraso-del-lenguaje": "Retraso del lenguaje en Chillán: señales y evaluación",
};

const KEYWORD_OVERRIDES: Record<string, string[]> = {
  tel: [
    "TEL en Chillán",
    "TEL Chillán",
    "TDL Chillán",
    "evaluación TEL Chillán",
    "tratamiento TEL Chillán",
  ],
  "tea-comunicacion": [
    "TEA Chillán",
    "fonoaudiología TEA Chillán",
    "comunicación infantil TEA",
    "autismo comunicación niños",
    "fonoaudióloga autismo Chillán",
  ],
  "retraso-del-habla": [
    "retraso del habla Chillán",
    "señales de retraso del habla",
    "cuándo consultar retraso del habla",
    "niño habla poco",
    "no se le entiende al hablar",
  ],
  "trastorno-fonologico": [
    "trastorno fonológico Chillán",
    "señales de trastorno fonológico",
    "cuándo consultar trastorno fonológico",
    "patrones fonológicos",
    "errores fonológicos niños",
  ],
  dislalia: [
    "dislalia en Chillán",
    "señales de dislalia",
    "cuándo consultar dislalia",
    "niño omite sonidos",
    "dice tasa por casa",
  ],
  dislexia: [
    "fonoaudiología dislexia Chillán",
    "fonoaudiología y dislexia",
    "fonoaudiologia dislexia",
    "dislexia Chillán",
    "conciencia fonológica y dislexia",
    "bases del lenguaje oral",
  ],
  lectoescritura: [
    "lectoescritura Chillán",
    "base del lenguaje oral",
    "conciencia fonológica lectura",
    "dificultades de lectura Chillán",
  ],
};

const SCHEMA_DATE_MODIFIED: Record<string, string> = {
  tel: "2026-12-22",
  dislalia: "2026-12-22",
  dislexia: "2026-12-22",
  lectoescritura: "2026-12-22",
  "apraxia-del-habla": "2026-12-22",
  disfemia: "2026-10-16",
  "retraso-del-habla": "2026-12-22",
  "trastorno-fonologico": "2026-12-22",
};

const EXTRA_FAQS: Record<string, { q: string; a: string }[]> = {
  dislalia: [
    {
      q: "¿Cómo se trata la dislalia?",
      a: "Primero se evalúa qué sonidos fallan. Después se enseña cada sonido con espejo, praxias y juego, y se practica en palabras, frases y conversación, con ejercicios breves para la casa.",
    },
  ],
  dislexia: [
    {
      q: "¿Qué hace la fonoaudióloga cuando hay dislexia?",
      a: "Evalúa y trabaja las bases del lenguaje oral que sostienen la lectura, sobre todo la conciencia fonológica, además del vocabulario y la comprensión. El diagnóstico formal de dislexia se hace con evaluaciones especializadas.",
    },
  ],
  lectoescritura: [
    {
      q: "¿Por qué una fonoaudióloga ve problemas de lectura y escritura?",
      a: "Porque leer y escribir se apoyan en el lenguaje oral. Si a un niño le cuesta separar los sonidos de las palabras, tiene poco vocabulario o no comprende bien lo que escucha, también puede costarle leer. La evaluación revisa esas bases.",
    },
  ],
  "apraxia-del-habla": [
    {
      q: "¿Cómo es la terapia de la apraxia del habla?",
      a: "Se basa en el aprendizaje motor: practicar muchas veces los movimientos del habla, con palabras elegidas para el niño y apoyos visuales y táctiles. La frecuencia se define en la evaluación.",
    },
  ],
  "retraso-del-habla": [
    {
      q: "¿Cómo es la terapia del retraso del habla?",
      a: "Con juegos, espejo y repetición guiada se trabajan los sonidos y las sílabas que faltan, primero en palabras y después en la conversación. La familia recibe rutinas breves para practicar en casa.",
    },
  ],
  "trastorno-fonologico": [
    {
      q: "¿Cómo se trata el trastorno fonológico?",
      a: "Se trabaja el patrón completo y no un solo sonido: discriminación auditiva, pares mínimos (palabras que cambian en un sonido), rimas y práctica en la conversación. El plan sale de la evaluación fonológica.",
    },
  ],
};

function buildPatologiaMetadataDescription(
  slug: string,
  baseDescription: string
): string {
  const override = DESCRIPTION_OVERRIDES[slug];
  if (override) return override;

  if (
    baseDescription.length + DESCRIPTION_SUFFIX.length <=
    DESCRIPTION_MAX_LENGTH
  ) {
    return `${baseDescription}${DESCRIPTION_SUFFIX}`;
  }

  const firstSentence = baseDescription.match(/^.+?[.!?](?=\s|$)/)?.[0];
  if (
    firstSentence &&
    firstSentence.length + DESCRIPTION_SUFFIX.length <=
      DESCRIPTION_MAX_LENGTH
  ) {
    return `${firstSentence}${DESCRIPTION_SUFFIX}`;
  }

  const maxBaseLength =
    DESCRIPTION_MAX_LENGTH - DESCRIPTION_SUFFIX.length - 1;
  const trimmedBase = baseDescription
    .slice(0, maxBaseLength)
    .replace(/\s+\S*$/, "")
    .trim()
    .replace(/[.,;:!?\-–—\s]+$/u, "");

  return `${trimmedBase}.${DESCRIPTION_SUFFIX}`;
}

export async function generateStaticParams() {
  return PATOLOGIAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const patologia = getPatologiaBySlug(slug);
  if (!patologia) return { title: "No encontrado" };

  const description = buildPatologiaMetadataDescription(
    slug,
    patologia.descripcion
  );

  return buildPageMetadata({
    path: `/chillan/${patologia.slug}`,
    title: TITLE_OVERRIDES[slug] ?? patologia.titulo,
    description,
    keywords:
      KEYWORD_OVERRIDES[slug] ?? [
        patologia.titulo,
        `fonoaudióloga ${patologia.slug} Chillán`,
        `tratamiento ${patologia.slug} niños`,
        "fonoaudiología infantil Chillán",
      ],
  });
}

export default async function PatologiaChillanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const patologia = getPatologiaBySlug(slug);
  if (!patologia) notFound();
  const p = patologia as NonNullable<typeof patologia>;
  const metadataDescription = buildPatologiaMetadataDescription(
    slug,
    p.descripcion
  );

  const whatsappUrl = `https://wa.me/56995497838?text=${encodeURIComponent(p.whatsappText)}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/chillan/${p.slug}#service`,
    name: p.titulo,
    description: p.descripcion,
    provider: { "@id": MEDICAL_BUSINESS_ID },
    areaServed: { "@type": "City", name: "Chillán" },
    serviceType: p.titulo,
    ...(SCHEMA_DATE_MODIFIED[slug]
      ? { dateModified: SCHEMA_DATE_MODIFIED[slug] }
      : {}),
  };

  const patologiaLabel = p.titulo.split(" en ")[0];
  const pagePath = `/chillan/${p.slug}`;

  const webPageJsonLd = buildWebPageJsonLd({
    path: pagePath,
    name: p.titulo,
    description: metadataDescription,
    speakable: true,
  });

  const baseFaqs = [
    {
      "@type": "Question" as const,
      name: `¿Qué es ${patologiaLabel}?`,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: p.descripcion,
      },
    },
    {
      "@type": "Question" as const,
      name: "¿Dónde se atiende en Chillán?",
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: "Atención presencial en Chillán. La evaluación dura aproximadamente 60 minutos e incluye informe con diagnóstico y plan de tratamiento. Se agenda por WhatsApp.",
      },
    },
    {
      "@type": "Question" as const,
      name: "¿Cuándo llevar al fonoaudiólogo en Chillán?",
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: `Consulta si tu hijo presenta señales persistentes para su edad relacionadas con ${patologiaLabel.toLowerCase()}. Puedes revisar más información en el glosario o agendar evaluación presencial en Chillán.`,
      },
    },
  ];

  const teaFaqs =
    slug === "tea-comunicacion"
      ? [
          {
            q: "¿Qué trabaja la fonoaudióloga con niños con TEA en Chillán?",
            a: "Trabajamos comunicación funcional (pedir, comentar, rechazar), lenguaje expresivo y comprensivo, pragmática (uso social del lenguaje) y, cuando corresponde, sistemas aumentativos o alternativos de comunicación.",
          },
          {
            q: "¿A qué edad conviene iniciar terapia fonoaudiológica en niños con TEA?",
            a: "Cuanto antes, mejor. La intervención temprana favorece el desarrollo de la comunicación, reduce la frustración familiar y del niño, y mejora las habilidades sociales a futuro.",
          },
          {
            q: "¿El tratamiento es solo para niños con TEA que no hablan?",
            a: "No. Algunos niños con TEA hablan bien pero tienen dificultades pragmáticas (uso social del lenguaje, turnos conversacionales, lenguaje literal). La fonoaudióloga trabaja ambos perfiles: quienes tienen poco lenguaje verbal y quienes necesitan mejorar el uso funcional del lenguaje.",
          },
        ]
      : [];

  const teaSpecificFaqs = teaFaqs.map((faq) => ({
    "@type": "Question" as const,
    name: faq.q,
    acceptedAnswer: { "@type": "Answer" as const, text: faq.a },
  }));

  const telSpecificFaqs =
    slug === "tel"
      ? [
          {
            "@type": "Question" as const,
            name: "¿Cómo es la terapia del TEL?",
            acceptedAnswer: {
              "@type": "Answer" as const,
              text: "Es presencial. Empieza con una evaluación y sigue con un plan para trabajar sonidos, frases y uso del lenguaje, con guía para la familia e informe para el colegio si lo necesitas. Revisa cómo es el tratamiento del TEL en Chillán.",
            },
          },
          {
            "@type": "Question" as const,
            name: "¿El TEL se cura?",
            acceptedAnswer: {
              "@type": "Answer" as const,
              text: "El TEL acompaña a la persona, pero con terapia los niños pueden avanzar en cómo comprenden y se expresan, y aprender estrategias para comunicarse mejor. Lo explicamos en ¿el TEL se cura?",
            },
          },
        ]
      : [];

  const extraFaqs = (EXTRA_FAQS[slug] ?? []).map((faq) => ({
    "@type": "Question" as const,
    name: faq.q,
    acceptedAnswer: { "@type": "Answer" as const, text: faq.a },
  }));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...baseFaqs, ...teaSpecificFaqs, ...telSpecificFaqs, ...extraFaqs],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header />
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Chillán", href: "/chillan" },
                { label: patologiaLabel },
              ]}
            />
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="text-center lg:text-left">
                <article>
                  <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-700">
                    📍 Atención presencial en Chillán
                  </span>
                  <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                    {p.titulo}
                  </h1>
                  <p
                    data-speakable
                    className="mb-6 text-xl leading-relaxed text-gray-700 sm:text-2xl"
                  >
                    {p.subtitulo}
                  </p>
                </article>
                <p className="mb-8 text-lg text-gray-600">{p.descripcion}</p>
                {slug === "tel" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Si tu hijo usa frases
                      muy cortas para su edad, tiene poco vocabulario o le cuesta
                      seguir instrucciones, conviene evaluar. En Chillán la
                      evaluación es presencial, dura unos 60 minutos e incluye
                      informe con diagnóstico y plan.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link href="/glosario/tel" className="font-semibold underline">
                        Definición de TEL
                      </Link>
                      {" · "}
                      <Link
                        href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan"
                        className="font-semibold underline"
                      >
                        Tratamiento del TEL en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/preguntas/el-tel-se-cura"
                        className="font-semibold underline"
                      >
                        ¿El TEL se cura?
                      </Link>
                    </p>
                  </div>
                ) : null}
                {slug === "dislalia" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Consulta si a los 5 o 6
                      años tu hijo sigue omitiendo o cambiando sonidos, o antes
                      si cuesta entenderle. La evaluación en Chillán muestra qué
                      sonidos fallan y qué conviene trabajar.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link href="/glosario/dislalia" className="font-semibold underline">
                        Definición de dislalia
                      </Link>
                      {" · "}
                      <Link
                        href="/tratamientos/dislalia-infantil-chillan"
                        className="font-semibold underline"
                      >
                        Tratamiento de dislalia infantil en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/fonoaudiologa-ninos-chillan"
                        className="font-semibold underline"
                      >
                        Fonoaudiología infantil en Chillán
                      </Link>
                    </p>
                  </div>
                ) : null}
                {slug === "dislexia" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Si a tu hijo le cuesta
                      leer de forma persistente, la fonoaudióloga puede evaluar
                      las bases del lenguaje oral: conciencia fonológica,
                      vocabulario y comprensión. El diagnóstico formal de
                      dislexia se hace con evaluaciones especializadas.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link href="/glosario/dislexia" className="font-semibold underline">
                        Definición de dislexia
                      </Link>
                      {" · "}
                      <Link
                        href="/servicios/dificultades-lectoescritura"
                        className="font-semibold underline"
                      >
                        Dificultades de lectoescritura
                      </Link>
                      {" · "}
                      <Link
                        href="/chillan/lectoescritura"
                        className="font-semibold underline"
                      >
                        Lectoescritura en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/fonoaudiologa-ninos-chillan"
                        className="font-semibold underline"
                      >
                        Fonoaudiología infantil en Chillán
                      </Link>
                    </p>
                  </div>
                ) : null}
                {slug === "lectoescritura" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Cuando a un niño le
                      cuesta leer o escribir, conviene revisar también cómo
                      reconoce los sonidos de las palabras, cuánto vocabulario
                      tiene y cómo comprende lo que escucha. Eso es lo que se
                      evalúa en Chillán.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link
                        href="/servicios/dificultades-lectoescritura"
                        className="font-semibold underline"
                      >
                        Mi hijo no aprende a leer ni escribir
                      </Link>
                      {" · "}
                      <Link href="/chillan/dislexia" className="font-semibold underline">
                        Fonoaudiología y dislexia en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/glosario/dislexia"
                        className="font-semibold underline"
                      >
                        Definición de dislexia
                      </Link>
                      {" · "}
                      <Link
                        href="/fonoaudiologa-ninos-chillan"
                        className="font-semibold underline"
                      >
                        Fonoaudiología infantil en Chillán
                      </Link>
                    </p>
                  </div>
                ) : null}
                {slug === "apraxia-del-habla" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Consulta si tu hijo dice
                      una misma palabra de forma distinta cada vez y se nota
                      que le cuesta mover la boca para hablar. La evaluación
                      permite distinguir la apraxia de otras dificultades del
                      habla.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link
                        href="/tratamientos/apraxia-del-habla-infantil-chillan"
                        className="font-semibold underline"
                      >
                        Tratamiento de apraxia del habla infantil en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/glosario/apraxia-del-habla"
                        className="font-semibold underline"
                      >
                        Definición de apraxia del habla
                      </Link>
                      {" · "}
                      <Link
                        href="/fonoaudiologa-ninos-chillan"
                        className="font-semibold underline"
                      >
                        Fonoaudiología infantil en Chillán
                      </Link>
                    </p>
                  </div>
                ) : null}
                {slug === "disfemia" ? (
                  <p className="mb-8 text-left text-sm text-rose-800">
                    Si tartamudea un niño pequeño, mira{" "}
                    <Link
                      href="/sintomas/nino-tartamudea-chillan"
                      className="font-semibold underline"
                    >
                      tartamudez en niños de 2 a 3 años
                    </Link>
                    . La definición está en el{" "}
                    <Link href="/glosario/disfemia" className="font-semibold underline">
                      glosario de disfemia
                    </Link>
                    . La atención general está en{" "}
                    <Link
                      href="/fonoaudiologa-ninos-chillan"
                      className="font-semibold underline"
                    >
                      fonoaudiología infantil en Chillán
                    </Link>
                    .
                  </p>
                ) : null}
                {slug === "retraso-del-habla" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Consulta si a los 3 años
                      cuesta entenderle a tu hijo, si omite sílabas o si se
                      frustra porque no le entienden. La evaluación en Chillán
                      define si necesita terapia.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link
                        href="/tratamientos/retraso-del-habla-chillan"
                        className="font-semibold underline"
                      >
                        Tratamiento del retraso del habla en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/glosario/retraso-del-habla"
                        className="font-semibold underline"
                      >
                        Qué es el retraso del habla
                      </Link>
                      {" · "}
                      <Link
                        href="/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje"
                        className="font-semibold underline"
                      >
                        Diferencia entre retraso del habla y del lenguaje
                      </Link>
                    </p>
                  </div>
                ) : null}
                {slug === "trastorno-fonologico" ? (
                  <div className="mb-8 rounded-2xl border-2 border-rose-200 bg-white p-5 text-left">
                    <p className="text-lg font-semibold text-gray-900">
                      <strong>Respuesta rápida:</strong> Consulta si después de los
                      4 años tu hijo sigue cambiando u omitiendo varios sonidos,
                      o si fuera de la familia cuesta entenderle. La evaluación
                      en Chillán identifica el patrón.
                    </p>
                    <p className="mt-3 text-sm text-rose-800">
                      <Link
                        href="/tratamientos/trastorno-fonologico-chillan"
                        className="font-semibold underline"
                      >
                        Tratamiento del trastorno fonológico en Chillán
                      </Link>
                      {" · "}
                      <Link
                        href="/glosario/trastorno-fonologico"
                        className="font-semibold underline"
                      >
                        Qué es el trastorno fonológico
                      </Link>
                      {" · "}
                      <Link
                        href="/comparaciones/dislalia-vs-trastorno-fonologico"
                        className="font-semibold underline"
                      >
                        Diferencia entre dislalia y trastorno fonológico
                      </Link>
                    </p>
                  </div>
                ) : null}
                <ul className="mb-8 space-y-3 text-left text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Evaluación completa</strong> (~60 min) con informe
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>+20 años</strong> de experiencia en fonoaudiología infantil
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Terapia presencial</strong> en Chillán
                    </span>
                  </li>
                </ul>
                <WhatsAppCTA href={whatsappUrl}>
                  Agendar evaluación por WhatsApp
                </WhatsAppCTA>
                <p className="mt-4 text-sm text-gray-600">
                  Respondo en menos de 24 horas • Lunes a Viernes
                </p>
              </div>
              <div className="relative mx-auto w-full max-w-md lg:mx-0">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-rose-100 shadow-2xl">
                  <Portrait
                    alt={`Retrato de Katia Domínguez, fonoaudióloga en Chillán, página de ${p.titulo.split(" en ")[0]}`}
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Señales */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-center text-3xl font-bold text-gray-900">
              ¿Cuándo consultar?
            </h2>
            <p className="mb-10 text-center text-lg text-gray-600">
              Si tu hijo presenta alguna de estas señales, una evaluación puede ayudar
            </p>
            <ul className="mb-10 space-y-4">
              {p.senales.map((senal, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-rose-100 bg-rose-50/50 p-4"
                >
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-rose-200 text-rose-700">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{senal}</span>
                </li>
              ))}
            </ul>
            {slug === "retraso-del-habla" ? (
              <p className="mb-8 text-center text-gray-700">
                Si la duda es de palabras y frases, mira{" "}
                <Link
                  href="/glosario/retraso-del-lenguaje"
                  className="font-medium text-rose-600 underline"
                >
                  qué es el retraso del lenguaje
                </Link>{" "}
                y las{" "}
                <Link
                  href="/recursos/senales-de-alerta-del-lenguaje-y-habla"
                  className="font-medium text-rose-600 underline"
                >
                  señales de alerta del lenguaje y el habla
                </Link>
                . La hora se pide en{" "}
                <Link
                  href="/contacto-fonoaudiologa-chillan"
                  className="font-medium text-rose-600 underline"
                >
                  contacto de la fonoaudióloga en Chillán
                </Link>
                .
              </p>
            ) : null}
            {slug === "trastorno-fonologico" ? (
              <p className="mb-8 text-center text-gray-700">
                Si no sabes si es un sonido o un patrón, parte por la{" "}
                <Link
                  href="/servicios/evaluacion-del-habla-infantil-chillan"
                  className="font-medium text-rose-600 underline"
                >
                  evaluación del habla infantil
                </Link>{" "}
                y las{" "}
                <Link
                  href="/recursos/senales-de-alerta-del-lenguaje-y-habla"
                  className="font-medium text-rose-600 underline"
                >
                  señales de alerta del lenguaje y el habla
                </Link>
                . La hora se pide en{" "}
                <Link
                  href="/contacto-fonoaudiologa-chillan"
                  className="font-medium text-rose-600 underline"
                >
                  contacto de la fonoaudióloga en Chillán
                </Link>
                .
              </p>
            ) : null}
            <div className="text-center">
              <WhatsAppCTA href={whatsappUrl}>
                Consultar mi caso por WhatsApp
              </WhatsAppCTA>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-rose-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              Preguntas frecuentes
            </h2>
            <div className="space-y-4">
              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Qué es {p.titulo.split(" en ")[0]}?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">{p.descripcion}</p>
              </details>
              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Dónde se atiende en Chillán?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Atención presencial en Chillán. La evaluación dura aproximadamente
                  60 minutos e incluye informe con diagnóstico y plan de tratamiento.
                  Se agenda por WhatsApp.
                </p>
              </details>
              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Cuándo llevar al fonoaudiólogo en Chillán?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Consulta si tu hijo presenta señales persistentes para su edad
                  relacionadas con {patologiaLabel.toLowerCase()}. Puedes revisar más
                  información en el{" "}
                  <Link href={p.glosarioHref} className="font-medium text-rose-600 underline hover:text-rose-700">
                    glosario
                  </Link>{" "}
                  o{" "}
                  <Link href="/agendar-hora-fonoaudiologo-infantil-chillan" className="font-medium text-rose-600 underline hover:text-rose-700">
                    agendar evaluación
                  </Link>{" "}
                  presencial en Chillán.
                </p>
              </details>
              {slug === "tel" ? (
                <>
                  <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                      <span>¿Cómo es la terapia del TEL?</span>
                      <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                        ▼
                      </span>
                    </summary>
                    <p className="mt-4 text-gray-600">
                      Es presencial. Empieza con una evaluación y sigue con un
                      plan para trabajar sonidos, frases y uso del lenguaje, con
                      guía para la familia e informe para el colegio si lo
                      necesitas. Revisa cómo es el{" "}
                      <Link
                        href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan"
                        className="font-medium text-rose-600 underline"
                      >
                        tratamiento del TEL en Chillán
                      </Link>
                      .
                    </p>
                  </details>
                  <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                      <span>¿El TEL se cura?</span>
                      <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                        ▼
                      </span>
                    </summary>
                    <p className="mt-4 text-gray-600">
                      El TEL acompaña a la persona, pero con terapia los niños
                      pueden avanzar en cómo comprenden y se expresan, y aprender
                      estrategias para comunicarse mejor. Lo explicamos en{" "}
                      <Link
                        href="/preguntas/el-tel-se-cura"
                        className="font-medium text-rose-600 underline"
                      >
                        ¿el TEL se cura?
                      </Link>
                    </p>
                  </details>
                </>
              ) : null}
              {teaFaqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                    <span>{faq.q}</span>
                    <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-gray-600">{faq.a}</p>
                </details>
              ))}
              {(EXTRA_FAQS[slug] ?? []).map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                    <span>{faq.q}</span>
                    <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-gray-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Enlaces relacionados */}
        <section className="bg-rose-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
              Más información
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href={slug === "tel" ? "/preguntas/el-tel-se-cura" : p.servicioHref}
                className="rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-rose-300 hover:bg-rose-50/50"
              >
                <span className="mb-2 block text-2xl">🏥</span>
                <h3 className="font-semibold text-gray-900">
                  {slug === "tel"
                    ? "¿El TEL se cura?"
                    : slug === "dislalia"
                      ? "Tratamiento de dislalia infantil"
                      : slug === "apraxia-del-habla"
                        ? "Tratamiento de la apraxia"
                        : slug === "retraso-del-habla"
                          ? "Tratamiento del retraso del habla"
                          : slug === "trastorno-fonologico"
                            ? "Tratamiento del trastorno fonológico"
                            : "Servicio completo"}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {slug === "tel"
                    ? "Qué se puede esperar con la terapia"
                    : slug === "dislalia" ||
                        slug === "retraso-del-habla" ||
                        slug === "trastorno-fonologico"
                      ? "Cómo es la terapia y qué se trabaja"
                      : slug === "apraxia-del-habla"
                        ? "Cómo es la terapia de aprendizaje motor"
                        : "Conoce el tratamiento detallado y el proceso"}
                </p>
              </Link>
              <Link
                href={p.glosarioHref}
                className="rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-rose-300 hover:bg-rose-50/50"
              >
                <span className="mb-2 block text-2xl">📖</span>
                <h3 className="font-semibold text-gray-900">Glosario</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Definición, causas y tratamiento
                </p>
              </Link>
              {slug === "tel" ? (
                <Link
                  href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan"
                  className="rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-rose-300 hover:bg-rose-50/50 sm:col-span-2"
                >
                  <span className="mb-2 block text-2xl">💬</span>
                  <h3 className="font-semibold text-gray-900">
                    Tratamiento del TEL en Chillán
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Cómo es la terapia y qué puedes esperar
                  </p>
                </Link>
              ) : null}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              ¿Tu hijo presenta estas señales?
            </h2>
            <p className="mb-8 text-xl leading-relaxed text-gray-200">
              Una evaluación a tiempo puede marcar la diferencia. Escríbeme y
              conversemos sin compromiso.
            </p>
            <WhatsAppCTA href={whatsappUrl} className="text-lg sm:text-xl">
              Agendar evaluación por WhatsApp
            </WhatsAppCTA>
            <p className="mt-6 text-base text-gray-300">
              ✓ Respondo el mismo día • ✓ Atención presencial en Chillán
            </p>
          </div>
        </section>
      </main>

      <Footer />

      <StickyWhatsApp href={whatsappUrl} />
    </>
  );
}
