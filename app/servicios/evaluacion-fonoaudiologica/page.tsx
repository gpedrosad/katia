import { Portrait } from "@/app/_components/Portrait";
import Link from "next/link";
import { SITE_URL, whatsappUrl } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "../../_components/Breadcrumbs";
import { Footer } from "../../_components/Footer";
import { Header } from "../../_components/Header";
import { WhatsAppCTA } from "../../_components/WhatsAppCTA";
import { StickyWhatsApp } from "../../_components/StickyWhatsApp";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";

const PAGE_PATH = "/servicios/evaluacion-fonoaudiologica";
const WHATSAPP_HREF = whatsappUrl("Hola, quiero agendar una evaluación fonoaudiológica");

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "Evaluación fonoaudiológica infantil en Chillán con informe",
  description:
    "Unos 60 minutos, presencial en Chillán: entrevista contigo, pruebas de lenguaje y habla según la edad, informe escrito y plan. Agenda por WhatsApp.",
  keywords: [
    "evaluación fonoaudiológica",
    "evaluacion fonoaudiologica",
    "evaluación fonoaudiológica infantil",
    "evaluación fonoaudiológica Chillán",
    "qué es una evaluación fonoaudiológica",
    "diagnóstico lenguaje niños",
    "evaluación del habla infantil",
    "test de lenguaje infantil",
    "informe fonoaudiológico",
    "informe para el colegio",
    "TECAL Chillán",
    "TEPROSIF-R Chillán",
    "STSG",
    "evaluación del lenguaje infantil Chillán",
  ],
});

const evaluationIncludes = [
  {
    icon: "📋",
    title: "Anamnesis completa",
    description:
      "Revisamos la historia del desarrollo de tu hijo, antecedentes familiares, médicos y escolares relevantes.",
  },
  {
    icon: "🎯",
    title: "Evaluación del lenguaje",
    description:
      "Pruebas estandarizadas de vocabulario, comprensión, expresión y estructuración de oraciones.",
  },
  {
    icon: "🗣️",
    title: "Evaluación del habla",
    description:
      "Análisis de pronunciación, articulación, fluidez y características de la voz.",
  },
  {
    icon: "👂",
    title: "Evaluación de la comprensión",
    description:
      "Verificamos cómo entiende instrucciones, preguntas y conceptos según su edad.",
  },
  {
    icon: "📄",
    title: "Informe detallado",
    description:
      "Documento con resultados, diagnóstico claro y recomendaciones específicas.",
  },
  {
    icon: "📝",
    title: "Plan de tratamiento",
    description:
      "Propuesta de intervención con objetivos, frecuencia de sesiones y duración estimada.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PAGE_PATH}#service`,
  name: "Evaluación Fonoaudiológica",
  description:
    "Evaluación completa del lenguaje, habla y comunicación en niños con informe detallado.",
  provider: { "@id": MEDICAL_BUSINESS_ID },
  areaServed: {
    "@type": "City",
    name: "Chillán",
  },
  serviceType: "Evaluación fonoaudiológica",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Qué es una evaluación fonoaudiológica?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es un proceso clínico en el que una fonoaudióloga aplica pruebas estandarizadas y observación para determinar si un niño tiene un trastorno del lenguaje, habla o comunicación. Incluye entrevista a padres, evaluación directa y un informe con diagnóstico y plan de tratamiento.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto dura una evaluación fonoaudiológica?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La evaluación completa dura aproximadamente 60 minutos. Incluye entrevista con los padres, evaluación directa del niño y entrega de resultados preliminares. El informe escrito se entrega posteriormente.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué debo llevar a la evaluación fonoaudiológica?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Es útil llevar informes previos si existen (evaluaciones escolares, médicas o de otros especialistas), libreta de comunicaciones o cualquier documento relevante sobre el desarrollo de tu hijo.",
      },
    },
    {
      "@type": "Question",
      name: "¿Para qué sirve el informe fonoaudiológico?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El informe sirve para conocer las fortalezas y dificultades de tu hijo, obtener un diagnóstico claro, presentar en el colegio para apoyo o adecuaciones, y como base para el plan de tratamiento.",
      },
    },
    {
      "@type": "Question",
      name: "¿A qué edad se puede hacer una evaluación fonoaudiológica?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Se puede evaluar desde los 18-24 meses si hay señales de alerta. No existe una edad mínima estricta: si la familia o el pediatra tienen dudas sobre el desarrollo comunicativo, conviene consultar sin esperar.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué test de lenguaje se aplican en Chillán?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Según edad y motivo de consulta: TEPROSIF-R (fonología), TECAL (comprensión y vocabulario) y STSG (gramática). Los puntajes se comparan con rangos etarios chilenos y el informe es válido para PIE y escuelas de lenguaje.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo sé si mi hijo necesita evaluación de lenguaje o de habla?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El lenguaje abarca vocabulario, frases, comprensión y relato; el habla se enfoca en cómo suena y se entiende la pronunciación (sonidos, patrones fonológicos, praxias orofaciales y fluidez). En la evaluación presencial en Chillán revisamos el foco que tu hijo necesita, o ambos si corresponde.",
      },
    },
    {
      "@type": "Question",
      name: "¿Sirve para sospecha de TEL, dislalia o retraso del lenguaje?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. La evaluación aclara si se trata de un retraso del lenguaje, un trastorno específico del lenguaje (TEL/TDL), dislalia, trastorno fonológico u otro perfil, y define si conviene iniciar terapia.",
      },
    },
  ],
};

export default function EvaluacionFonoaudiologicaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        {/* Hero Section */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Servicios", href: "/servicios" },
                { label: "Evaluación fonoaudiológica" },
              ]}
            />
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-700">
                  📋 Primera consulta
                </span>
                <h1 className="mb-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
                  Evaluación fonoaudiológica: qué es y cómo se hace en Chillán
                </h1>
                <div className="mb-6 rounded-2xl border-2 border-rose-200 bg-rose-50 p-5">
                  <p className="text-lg font-semibold text-gray-900">
                    <strong>Respuesta rápida:</strong> Una evaluación
                    fonoaudiológica es un proceso clínico de unos 60 minutos en
                    el que se aplican pruebas estandarizadas y observación para
                    ver si hay un trastorno de lenguaje, habla o comunicación.
                    Incluye entrevista a padres, evaluación directa del niño e
                    informe escrito para el colegio, con diagnóstico y plan de
                    tratamiento.
                  </p>
                </div>
                <p className="mb-6 text-xl text-gray-600">
                  Evaluación completa del lenguaje, habla y comunicación de tu
                  hijo. Incluye informe detallado y plan de tratamiento
                  personalizado.
                </p>
                <ul className="mb-8 space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Sesión de 60 minutos</strong> con evaluación
                      completa
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Informe escrito</strong> con diagnóstico y
                      recomendaciones
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Plan de tratamiento</strong> con objetivos claros
                    </span>
                  </li>
                </ul>
                <WhatsAppCTA href={WHATSAPP_HREF}>
                  Agendar evaluación por WhatsApp
                </WhatsAppCTA>
                <p className="mt-4 text-sm text-gray-500">
                  Respondo en menos de 24 horas • Atención presencial en Chillán
                </p>
              </div>
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-rose-100 shadow-2xl">
                  <Portrait
                    alt="Retrato de Katia Domínguez, fonoaudióloga realizando evaluación en Chillán"
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
              ¿Qué es una evaluación fonoaudiológica?
            </h2>
            <p className="mb-10 text-center text-lg text-gray-600">
              Es un proceso clínico en el que una fonoaudióloga aplica pruebas
              estandarizadas y observación para determinar si un niño tiene un
              trastorno del lenguaje, habla o comunicación. Incluye entrevista
              a padres, evaluación directa y un informe con diagnóstico y plan
              de tratamiento. Se puede evaluar desde los 18-24 meses si hay
              señales de alerta; no existe una edad mínima estricta.
            </p>
            <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
              ¿Qué incluye la evaluación fonoaudiológica?
            </h2>
            <p className="mb-10 text-center text-lg text-gray-600">
              Una evaluación completa para entender las fortalezas y
              dificultades de tu hijo
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {evaluationIncludes.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl border border-rose-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <WhatsAppCTA href={WHATSAPP_HREF}>
                Agendar mi evaluación
              </WhatsAppCTA>
            </div>
          </div>
        </section>

        {/* When to Evaluate */}
        <section className="bg-rose-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              ¿Cuándo es necesaria una evaluación fonoaudiológica?
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-gray-900">
                  Cuando hay preocupación
                </h3>
                <p className="text-gray-600">
                  Si tú, el pediatra o el colegio notan algo diferente en el
                  habla o lenguaje de tu hijo.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-gray-900">
                  Antes de entrar al colegio
                </h3>
                <p className="text-gray-600">
                  Para asegurar que el niño tiene las habilidades lingüísticas
                  necesarias para el aprendizaje.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-gray-900">
                  Por solicitud del colegio
                </h3>
                <p className="text-gray-600">
                  Cuando educadores detectan dificultades en lenguaje, lectura o
                  escritura.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-gray-900">
                  Para acceder a beneficios
                </h3>
                <p className="text-gray-600">
                  Algunos programas escolares o de salud requieren evaluación
                  fonoaudiológica formal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              ¿Cómo es el proceso de evaluación?
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-2xl font-bold text-rose-700">
                  1
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">
                  Agenda tu hora
                </h3>
                <p className="text-sm text-gray-600">
                  Escríbeme por WhatsApp y coordinamos día y hora según tu
                  disponibilidad.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-2xl font-bold text-rose-700">
                  2
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">
                  Sesión de evaluación
                </h3>
                <p className="text-sm text-gray-600">
                  60 minutos en Chillán. Entrevista contigo y evaluación directa
                  del niño.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-2xl font-bold text-rose-700">
                  3
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">
                  Informe y plan
                </h3>
                <p className="text-sm text-gray-600">
                  Recibes el informe con diagnóstico y comenzamos el tratamiento
                  si es necesario.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Lenguaje, habla y test estandarizados */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
              Lenguaje, habla y test estandarizados en Chillán
            </h2>
            <p className="mb-8 text-center text-lg text-gray-600">
              Según la edad y el motivo de consulta, la evaluación de 60 minutos
              enfoca el lenguaje comprensivo y expresivo, el habla y la
              pronunciación, o ambas áreas en un solo informe.
            </p>
            <div className="mb-10 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left text-gray-700">
                <thead className="bg-rose-50">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-gray-900">
                      Área evaluada
                    </th>
                    <th className="px-6 py-4 font-semibold text-gray-900">
                      Qué revisamos
                    </th>
                    <th className="px-6 py-4 font-semibold text-gray-900">
                      Cuándo consultan las familias
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      Lenguaje infantil
                    </td>
                    <td className="px-6 py-4">
                      Vocabulario, comprensión verbal, longitud y estructura de
                      frases, uso del lenguaje en contexto, relato y señales de
                      TEL/TDL o retraso del lenguaje.
                    </td>
                    <td className="px-6 py-4">
                      Dice pocas palabras, no arma frases, le cuesta seguir
                      instrucciones o el colegio sugiere evaluación.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      Habla y pronunciación
                    </td>
                    <td className="px-6 py-4">
                      Sonidos alterados, patrones fonológicos, inteligibilidad,{" "}
                      <Link
                        href="/glosario/praxias-orofaciales"
                        className="font-medium text-rose-600 underline"
                      >
                        praxias orofaciales
                      </Link>{" "}
                      y fluidez.
                    </td>
                    <td className="px-6 py-4">
                      Omite o cambia sonidos (como la r o la s), cuesta
                      entenderle fuera de casa o persisten errores tras los 5
                      años.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-6 sm:p-8">
              <h3 className="mb-3 text-2xl font-bold text-gray-900">
                Test de lenguaje estandarizados en Chile (PIE y escuelas de lenguaje)
              </h3>
              <p className="mb-4 text-gray-700">
                Cuando el colegio, jardín infantil o pediatra pide una evaluación
                formal, aplicamos pruebas objetivas con puntajes comparados por
                rango de edad en Chile:
              </p>
              <ul className="mb-5 space-y-2 text-gray-700">
                <li>
                  <strong>Test TEPROSIF-R:</strong> mide los procesos fonológicos
                  (cómo organiza y simplifica los sonidos al hablar).
                </li>
                <li>
                  <strong>Test TECAL:</strong> evalúa la comprensión del
                  vocabulario y la gramática (cuánto entiende).
                </li>
                <li>
                  <strong>Test STSG (Screening Test of Spanish Grammar):</strong>{" "}
                  analiza la sintaxis comprensiva y expresiva (cómo forma las
                  oraciones).
                </li>
              </ul>
              <p className="text-sm text-gray-700">
                El informe posterior documenta resultados y apoyos sugeridos para
                colegio, ingreso al Programa de Integración Escolar o postulación
                a escuela de lenguaje. Más detalles en{" "}
                <Link
                  href="/servicios/informe-fonoaudiologico-pie-chillan"
                  className="font-semibold text-rose-700 underline"
                >
                  informe fonoaudiológico para PIE en Chillán
                </Link>
                .
              </p>
            </div>

            <p className="mt-6 text-center text-sm text-gray-600">
              <Link
                href="/recursos/primera-evaluacion-fonoaudiologica-infantil"
                className="font-medium text-rose-600 hover:underline"
              >
                Guía: qué esperar de la primera evaluación →
              </Link>
            </p>
            <p className="mt-4 text-center text-sm text-gray-600">
              <Link
                href="/sobre-katia-dominguez-fonoaudiologa-chillan"
                className="font-medium text-rose-600 hover:underline"
              >
                Sobre Katia Domínguez
              </Link>
              {" · "}
              <Link
                href="/contacto-fonoaudiologa-chillan"
                className="font-medium text-rose-600 hover:underline"
              >
                Contacto y agenda
              </Link>
              {" · "}
              <Link
                href="/recursos"
                className="font-medium text-rose-600 hover:underline"
              >
                Más recursos para padres
              </Link>
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-rose-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              Preguntas frecuentes sobre la evaluación
            </h2>
            <div className="space-y-4">
              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm" open>
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Qué es una evaluación fonoaudiológica?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Es un proceso clínico en el que una fonoaudióloga aplica
                  pruebas estandarizadas y observación para determinar si un niño
                  tiene un trastorno del lenguaje, habla o comunicación. Incluye
                  entrevista a padres, evaluación directa y un informe con
                  diagnóstico y plan de tratamiento.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Cuánto dura una evaluación fonoaudiológica?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  La evaluación completa dura aproximadamente 60 minutos.
                  Incluye entrevista con los padres, evaluación directa del niño
                  y entrega de resultados preliminares. El informe escrito se
                  entrega posteriormente.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Qué debo llevar a la evaluación?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Es útil llevar informes previos si existen (evaluaciones
                  escolares, médicas o de otros especialistas), libreta de
                  comunicaciones o cualquier documento relevante sobre el
                  desarrollo de tu hijo.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Para qué sirve el informe fonoaudiológico?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  El informe sirve para conocer las fortalezas y dificultades de
                  tu hijo, obtener un diagnóstico claro, presentar en el colegio
                  para apoyo o adecuaciones, y como base para el plan de
                  tratamiento.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Cuánto cuesta la evaluación?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  El valor de la evaluación incluye la sesión completa y el
                  informe escrito. Escríbeme por WhatsApp y te envío la
                  información de precios actualizada.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿A qué edad se puede evaluar a un niño?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Se puede evaluar desde los 18-24 meses si hay señales de
                  alerta. No existe una edad mínima estricta: si la familia o el
                  pediatra tienen dudas sobre el desarrollo comunicativo,
                  conviene consultar sin esperar.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Qué test de lenguaje se aplican en Chillán?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Según edad y motivo de consulta: TEPROSIF-R (fonología), TECAL
                  (comprensión y vocabulario) y STSG (gramática). Los puntajes se
                  comparan con rangos etarios chilenos y el informe es válido
                  para PIE y escuelas de lenguaje.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Cómo sé si mi hijo necesita evaluación de lenguaje o de habla?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  El lenguaje abarca vocabulario, frases, comprensión y relato;
                  el habla se enfoca en cómo suena y se entiende la
                  pronunciación (sonidos, patrones fonológicos, praxias
                  orofaciales y fluidez). En la evaluación presencial en Chillán
                  revisamos el foco que tu hijo necesita, o ambos si corresponde.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Sirve para sospecha de TEL, dislalia o retraso del lenguaje?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Sí. La evaluación aclara si se trata de un retraso del lenguaje,
                  un trastorno específico del lenguaje (TEL/TDL), dislalia,
                  trastorno fonológico u otro perfil, y define si conviene iniciar
                  terapia.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              ¿Quieres saber cómo está el lenguaje de tu hijo?
            </h2>
            <p className="mb-8 text-xl text-gray-200">
              Una evaluación profesional te dará claridad sobre su desarrollo y
              los pasos a seguir.
            </p>
            <WhatsAppCTA href={WHATSAPP_HREF}>
              Agendar evaluación por WhatsApp
            </WhatsAppCTA>
            <p className="mt-6 text-gray-300">
              ✓ Respondo el mismo día • ✓ Atención presencial en Chillán
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <StickyWhatsApp href={WHATSAPP_HREF} />
    </>
  );
}
