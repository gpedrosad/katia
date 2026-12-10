import Link from "next/link";
import { Breadcrumbs } from "../../_components/Breadcrumbs";
import { Footer } from "../../_components/Footer";
import { Header } from "../../_components/Header";
import { WhatsAppCTA } from "../../_components/WhatsAppCTA";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL, whatsappUrl } from "@/lib/site";
import { BUSINESS_REF, PERSON_REF } from "@/lib/local-business-schema";

const PAGE_PATH = "/glosario/tel";
const WHATSAPP_LINK = whatsappUrl("Hola, quiero consultar por TEL");
const ASHA_URL =
  "https://www.asha.org/public/speech/disorders/Developmental-Language-Disorders/";
const ASHA_LABEL = "ASHA — Developmental Language Disorder";

const faqs = [
  {
    question: "¿Qué significa TEL?",
    answer:
      "TEL significa Trastorno Específico del Lenguaje. Es un trastorno del neurodesarrollo que afecta la adquisición y desarrollo del lenguaje sin causa aparente como pérdida auditiva, discapacidad intelectual o daño neurológico.",
    acceptedAnswer:
      "TEL significa Trastorno Específico del Lenguaje. Es un trastorno del neurodesarrollo que afecta la adquisición y desarrollo del lenguaje sin causa aparente como pérdida auditiva, discapacidad intelectual o daño neurológico. Según ASHA, el Trastorno del Desarrollo del Lenguaje (DLD/TDL) afecta la adquisición del lenguaje sin otra causa subyacente (https://www.asha.org/public/speech/disorders/Developmental-Language-Disorders/).",
    cite: true,
  },
  {
    question: "¿El TEL es lo mismo que TDL?",
    answer:
      "Sí, actualmente se usa más el término TDL (Trastorno del Desarrollo del Lenguaje) en lugar de TEL. Ambos nombres se refieren a la misma condición.",
    acceptedAnswer:
      "Sí, actualmente se usa más el término TDL (Trastorno del Desarrollo del Lenguaje) en lugar de TEL. Ambos nombres se refieren a la misma condición. Según ASHA, el término internacional preferido es Developmental Language Disorder (DLD), equivalente al TDL (https://www.asha.org/public/speech/disorders/Developmental-Language-Disorders/).",
    cite: true,
  },
  {
    question: "¿El TEL se cura?",
    answer:
      "El TEL es una condición que acompaña a la persona, pero con tratamiento adecuado los niños mejoran significativamente y desarrollan estrategias para comunicarse efectivamente.",
    acceptedAnswer:
      "El TEL es una condición que acompaña a la persona, pero con tratamiento adecuado los niños mejoran significativamente y desarrollan estrategias para comunicarse efectivamente. Según ASHA, la intervención temprana e intensiva mejora de forma importante las habilidades lingüísticas (https://www.asha.org/public/speech/disorders/Developmental-Language-Disorders/).",
    cite: true,
  },
  {
    question: "¿Cuál es la definición de TEL?",
    answer:
      "El TEL (Trastorno Específico del Lenguaje), hoy también llamado TDL, es un trastorno del neurodesarrollo que afecta la adquisición del lenguaje sin causa aparente como sordera o discapacidad intelectual.",
    acceptedAnswer:
      "El TEL (Trastorno Específico del Lenguaje), hoy también llamado TDL, es un trastorno del neurodesarrollo que afecta la adquisición del lenguaje sin causa aparente como sordera o discapacidad intelectual. Según ASHA, el DLD afecta aproximadamente al 7% de los niños en edad escolar (https://www.asha.org/public/speech/disorders/Developmental-Language-Disorders/).",
    cite: true,
  },
  {
    question: "¿Cuál es la diferencia entre TEL y TDL?",
    answer:
      "TEL y TDL son el mismo diagnóstico con distinto nombre. TDL (Trastorno del Desarrollo del Lenguaje) es el término más usado actualmente en guías clínicas.",
    acceptedAnswer:
      "TEL y TDL son el mismo diagnóstico con distinto nombre. TDL (Trastorno del Desarrollo del Lenguaje) es el término más usado actualmente en guías clínicas. Según ASHA, DLD es el nombre internacional unificado para esta condición (https://www.asha.org/public/speech/disorders/Developmental-Language-Disorders/).",
    cite: true,
  },
];

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "¿Qué es el TEL? No es solo hablar tarde",
  description:
    "El TEL (TDL) es un trastorno del lenguaje sin causa aparente. No es solo hablar tarde. Afecta cerca del 7% de los niños. Pide la evaluación en Chillán.",
  keywords: [
    "qué es TEL",
    "definición TEL",
    "TEL significado",
    "TDL definición",
    "qué significa TEL",
    "diferencia TEL y retraso lenguaje",
  ],
  ogType: "article",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: `${SITE_URL}/opengraph-image`,
  headline: "¿Qué es el TEL? Trastorno Específico del Lenguaje",
  description:
    "Guía completa sobre el TEL: definición, síntomas, diagnóstico y opciones de tratamiento.",
  author: PERSON_REF,
  publisher: BUSINESS_REF,
  datePublished: "2024-06-01",
  dateModified: "2026-10-15",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.acceptedAnswer,
    },
  })),
};

export default function TELGlosarioPage() {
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
        <article className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Glosario", href: "/glosario" },
                { label: "TEL" },
              ]}
            />

            <header className="mb-8">
              <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-700">
                Definición
              </span>
              <h1 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">
                ¿Qué es el TEL (TDL)?
              </h1>
              <p className="text-xl text-gray-600" data-speakable>
                <strong>Definición breve:</strong> El <strong>TEL</strong> (también llamado <strong>TDL</strong>) es un trastorno 
                del neurodesarrollo que afecta el desarrollo del lenguaje sin causa aparente como sordera o discapacidad intelectual.
                Si buscas el tratamiento en Chillán, está en otra página: esta es solo la definición.
              </p>
            </header>

            <nav
              aria-label="Evaluación y tratamiento TEL en Chillán"
              className="mb-8 rounded-2xl border border-rose-200 bg-rose-50 p-5"
            >
              <p className="mb-3 text-base font-semibold text-rose-900">
                → Si buscas <strong>tratamiento TEL en Chillán</strong>, ve a:
              </p>
              <ul className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap">
                <li>
                  <Link
                    href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan"
                    className="font-semibold text-rose-700 underline hover:text-rose-800"
                  >
                    Tratamiento TEL Chillán →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/servicios/tel-trastorno-especifico-lenguaje"
                    className="font-medium text-rose-600 underline hover:text-rose-700"
                  >
                    ¿Se cura el TEL?
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agendar-hora-fonoaudiologo-infantil-chillan"
                    className="font-medium text-rose-600 underline hover:text-rose-700"
                  >
                    Agendar evaluación
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="prose prose-lg max-w-none">
              <h2>Definición de TEL</h2>
              <p>
                El <strong>TEL</strong> (Trastorno Específico del Lenguaje),
                también llamado{" "}
                <Link href="/glosario/tdl" className="font-semibold text-rose-600">
                  TDL
                </Link>{" "}
                (trastorno del desarrollo del lenguaje), es un trastorno del
                neurodesarrollo que afecta la
                adquisición y desarrollo del lenguaje.
              </p>
              <p>Se diagnostica cuando:</p>
              <ul>
                <li>
                  El niño tiene dificultades significativas de lenguaje para su
                  edad
                </li>
                <li>No hay una causa evidente como pérdida auditiva</li>
                <li>No hay discapacidad intelectual</li>
                <li>No hay daño neurológico conocido</li>
                <li>Las dificultades no se explican por falta de estimulación</li>
              </ul>
              <p>
                Afecta aproximadamente al <strong>7% de los niños</strong> y es
                más frecuente en varones.
              </p>

              <h2>Tipos de TEL</h2>
              <h3>TEL Expresivo</h3>
              <p>
                El niño tiene más dificultades para <strong>expresarse</strong>{" "}
                que para comprender:
              </p>
              <ul>
                <li>Vocabulario limitado para su edad</li>
                <li>Oraciones cortas o mal estructuradas</li>
                <li>Dificultad para contar experiencias</li>
                <li>Entiende mejor de lo que habla</li>
              </ul>

              <h3>TEL Mixto (Receptivo-Expresivo)</h3>
              <p>
                El niño tiene dificultades tanto para{" "}
                <strong>expresarse como para comprender</strong>:
              </p>
              <ul>
                <li>Problemas de vocabulario y comprensión</li>
                <li>Dificultad para seguir instrucciones</li>
                <li>Respuestas inapropiadas a preguntas</li>
                <li>Mayor impacto en el aprendizaje escolar</li>
              </ul>

              <h2>Señales de alerta</h2>
              <ul>
                <li>Primeras palabras tardías (después de los 2 años)</li>
                <li>Vocabulario muy limitado para la edad</li>
                <li>
                  Oraciones cortas cuando los pares hablan con frases más
                  largas
                </li>
                <li>Dificultad para aprender palabras nuevas</li>
                <li>Problemas para contar lo que pasó en el colegio</li>
                <li>Dificultad para seguir instrucciones de 2-3 pasos</li>
                <li>Frustración al comunicarse</li>
                <li>Dificultades escolares a pesar de ser inteligente</li>
              </ul>

              <h2>Diferencia entre TEL y retraso del lenguaje</h2>
              <div className="rounded-xl bg-rose-50 p-6">
                <p className="mb-4">
                  <strong>Retraso del lenguaje:</strong> El niño va más lento
                  pero eventualmente alcanza a sus pares. Es temporal.
                </p>
                <p>
                  <strong>TEL:</strong> Las dificultades persisten en el tiempo
                  y sin intervención no se resuelven solas. Requiere tratamiento
                  especializado.
                </p>
              </div>

              <h2>Tratamiento del TEL</h2>
              <p>
                El tratamiento del TEL es <strong>prolongado e intensivo</strong>
                , generalmente de 1-3 años:
              </p>
              <ul>
                <li>Sesiones fonoaudiológicas regulares (1-2 por semana)</li>
                <li>Trabajo en vocabulario, gramática y comprensión</li>
                <li>Estrategias para el hogar</li>
                <li>Coordinación con el colegio</li>
                <li>Apoyo multidisciplinario cuando es necesario</li>
              </ul>

              <h2>Preguntas frecuentes</h2>
            </div>

            <div className="not-prose space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                    <span>{faq.question}</span>
                    <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-gray-600">{faq.answer}</p>
                  {faq.cite && (
                    <p className="mt-3 text-sm text-gray-600">
                      <cite className="not-italic">
                        Fuente:{" "}
                        <a
                          href={ASHA_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-rose-700 underline hover:text-rose-800"
                        >
                          {ASHA_LABEL}
                        </a>
                      </cite>
                    </p>
                  )}
                </details>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 rounded-2xl bg-rose-50 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                ¿Sospechas que tu hijo puede tener TEL?
              </h2>
              <p className="mb-6 text-gray-600">
                Una evaluación especializada puede confirmar el diagnóstico y
                definir el mejor plan de tratamiento.
              </p>
              <WhatsAppCTA href={WHATSAPP_LINK}>
                Consultar por WhatsApp
              </WhatsAppCTA>
            </div>

            {/* Related */}
            <div className="mt-12">
              <h2 className="mb-4 text-xl font-bold text-gray-900">
                Términos relacionados
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Link
                  href="/glosario/retraso-del-lenguaje"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">
                    Retraso del lenguaje
                  </h3>
                  <p className="text-sm text-gray-600">
                    Desarrollo del lenguaje más lento de lo esperado.
                  </p>
                </Link>
                <Link
                  href="/chillan/tel"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">TEL en Chillán</h3>
                  <p className="text-sm text-gray-600">
                    Diagnóstico y terapia presencial en Ñuble.
                  </p>
                </Link>
                <Link
                  href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">
                    Tratamiento del TEL en Chillán
                  </h3>
                  <p className="text-sm text-gray-600">
                    Cómo es la terapia presencial y qué puedes esperar.
                  </p>
                </Link>
                <Link
                  href="/glosario/tdl"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">
                    TDL (trastorno del desarrollo del lenguaje)
                  </h3>
                  <p className="text-sm text-gray-600">
                    El nombre actual del TEL y en qué se diferencia de un retraso.
                  </p>
                </Link>
                <Link
                  href="/comparaciones/tel-vs-retraso-del-lenguaje"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">
                    TEL vs retraso del lenguaje
                  </h3>
                  <p className="text-sm text-gray-600">
                    En qué se diferencian, sin confundir los términos.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
