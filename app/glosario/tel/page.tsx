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
  "https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/";
const ASHA_LABEL = "ASHA — Spoken Language Disorders (en inglés)";

const faqs = [
  {
    question: "¿Qué significa TEL?",
    answer:
      "TEL significa Trastorno Específico del Lenguaje. Es un trastorno del neurodesarrollo que afecta la adquisición y desarrollo del lenguaje sin causa aparente como pérdida auditiva, discapacidad intelectual o daño neurológico.",
    cite: true,
  },
  {
    question: "¿El TEL es lo mismo que TDL?",
    answer:
      "Sí, actualmente se usa más el término TDL (Trastorno del Desarrollo del Lenguaje) en lugar de TEL. Ambos nombres se refieren a la misma condición.",
    cite: false,
  },
  {
    question: "¿El TEL se cura?",
    answer:
      "El TEL es una condición que acompaña a la persona, pero con tratamiento adecuado los niños mejoran significativamente y desarrollan estrategias para comunicarse efectivamente.",
    cite: false,
  },
  {
    question: "¿Cuál es la definición de TEL?",
    answer:
      "El TEL (Trastorno Específico del Lenguaje), hoy también llamado TDL, es un trastorno del neurodesarrollo que afecta la adquisición del lenguaje sin causa aparente como sordera o discapacidad intelectual.",
    cite: true,
  },
  {
    question: "¿Cuál es la diferencia entre TEL y TDL?",
    answer:
      "TEL y TDL son el mismo diagnóstico con distinto nombre. TDL (Trastorno del Desarrollo del Lenguaje) es el término más usado actualmente en guías clínicas.",
    cite: false,
  },
  {
    question: "¿El TDL afecta el aprendizaje escolar?",
    answer:
      "Sí, el lenguaje es la base del aprendizaje. Sin apoyo, el TDL puede afectar la lectura, la escritura y la participación en clase. Por eso es importante la intervención temprana.",
    cite: true,
  },
];

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "¿Qué es el TEL? No es solo hablar tarde",
  description:
    "El TEL (TDL) es un trastorno del lenguaje sin causa aparente. No es solo hablar tarde: persiste al comprender o armar frases. Pide la evaluación en Chillán.",
  keywords: [
    "qué es TEL",
    "qué es TDL",
    "definición TEL",
    "TEL significado",
    "TDL definición",
    "trastorno del desarrollo del lenguaje",
    "qué significa TEL",
    "TEL vs TDL",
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
      text: faq.answer,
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
                del neurodesarrollo que afecta el desarrollo del lenguaje sin causa aparente como sordera o discapacidad intelectual.              </p>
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
                    href="/preguntas/el-tel-se-cura"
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
              <h2>Definición de TEL (TDL)</h2>
              <p>
                El <strong>TEL</strong> (Trastorno Específico del Lenguaje),
                actualmente denominado <strong>TDL</strong> (trastorno del
                desarrollo del lenguaje), es un trastorno del neurodesarrollo
                que afecta la adquisición y el desarrollo del lenguaje. El
                cambio de nombre refleja que estas dificultades son del
                desarrollo y pueden persistir más allá de la infancia temprana;
                en la literatura antigua también se usó el término{" "}
                <Link
                  href="/glosario/disfasia"
                  className="font-semibold text-rose-600"
                >
                  disfasia
                </Link>
                .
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
                Los estudios que reúne la{" "}
                <a href={ASHA_URL} target="_blank" rel="noopener noreferrer">
                  ASHA
                </a>{" "}
                lo sitúan entre <strong>6,4% y 8,5% de los niños</strong>, según
                el país y la edad.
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

              <h2>Causas posibles</h2>
              <p>
                El TEL/TDL no tiene una causa única identificable. Se considera
                un trastorno del neurodesarrollo con base multifactorial:
              </p>
              <ul>
                <li>
                  Factores genéticos: hay mayor prevalencia en familias con
                  antecedentes
                </li>
                <li>Dificultades en el procesamiento del lenguaje oral</li>
                <li>
                  Factores ambientales que pueden agravar o atenuar las
                  dificultades
                </li>
                <li>
                  No se debe a discapacidad intelectual, pérdida auditiva ni
                  daño neurológico
                </li>
              </ul>

              <h2>Ejemplos cotidianos y señales de alerta</h2>
              <ul>
                <li>Primeras palabras tardías (después de los 2 años)</li>
                <li>
                  A los 3 años dice muy pocas palabras y no arma frases de dos o
                  tres palabras
                </li>
                <li>
                  A los 4-5 años habla con frases muy simples, como de un niño
                  más chico
                </li>
                <li>Vocabulario muy limitado para la edad</li>
                <li>
                  Cuesta entender lo que quiere decir, aunque pronuncie bien
                </li>
                <li>Dificultad para aprender palabras nuevas o recordar lo que escuchó</li>
                <li>Problemas para contar lo que pasó en el colegio</li>
                <li>Dificultad para seguir instrucciones de 2-3 pasos</li>
                <li>
                  No entiende preguntas simples o responde de forma que no tiene
                  relación
                </li>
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
                  href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">
                    Tratamiento del TEL en Chillán
                  </h3>
                  <p className="text-sm text-gray-600">
                    Evaluación, diagnóstico y terapia presencial en Ñuble.
                  </p>
                </Link>
                <Link
                  href="/glosario/disfasia"
                  className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-rose-300"
                >
                  <h3 className="font-semibold text-gray-900">Disfasia</h3>
                  <p className="text-sm text-gray-600">
                    Nombre histórico del TEL/TDL en informes anteriores.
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
