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

const PAGE_PATH = "/servicios/terapia-lenguaje-infantil";
const WHATSAPP_HREF = whatsappUrl("Hola, quiero consultar por terapia de lenguaje infantil");

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "Terapia de lenguaje infantil en Chillán | Presencial",
  description:
    "Para niños que hablan poco, no arman frases o no comprenden bien. Terapia presencial en Chillán, con la familia y ejercicios para casa. Agenda por WhatsApp.",
  keywords: ["terapia de lenguaje infantil Chillán",
    "especialista en terapia de lenguaje para niños",
    "terapia de lenguaje infantil",
    "retraso del lenguaje niños",
    "terapia del lenguaje niños Chillán",
    "terapia de lenguaje para niños",],
});

const signals = [
  {
    age: "18-24 meses",
    concern: "No dice ninguna palabra o dice menos de 10",
  },
  {
    age: "2 años",
    concern: "No junta dos palabras (ej: 'mamá agua')",
  },
  {
    age: "3 años",
    concern: "Habla que solo entienden los padres, no arma oraciones",
  },
  {
    age: "4 años",
    concern: "Dificultad para contar experiencias o seguir conversaciones",
  },
  {
    age: "5+ años",
    concern: "Problemas para expresar ideas, vocabulario limitado",
  },
];

const benefits = [
  {
    icon: "🎯",
    title: "Mejor expresión",
    description: "Tu hijo podrá comunicar sus ideas, necesidades y emociones con claridad.",
  },
  {
    icon: "📚",
    title: "Mejor rendimiento escolar",
    description: "El lenguaje es la base para el aprendizaje de lectura, escritura y matemáticas.",
  },
  {
    icon: "👫",
    title: "Mejores relaciones sociales",
    description: "Comunicarse bien facilita hacer amigos y participar en actividades grupales.",
  },
  {
    icon: "😊",
    title: "Mayor autoestima",
    description: "Los niños que se expresan bien se sienten más seguros y confiados.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PAGE_PATH}#service`,
  name: "Terapia de Lenguaje Infantil",
  description:
    "Evaluación y tratamiento de trastornos del lenguaje en niños de 2 a 10 años en Chillán.",
  provider: { "@id": MEDICAL_BUSINESS_ID },
  areaServed: {
    "@type": "City",
    name: "Chillán",
  },
  serviceType: "Terapia de lenguaje infantil",
  audience: {
    "@type": "PeopleAudience",
    audienceType: "Niños de 2 a 10 años con dificultades del lenguaje",
  },
  dateModified: "2026-10-24",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿A qué edad debe hablar un niño?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A los 12 meses suelen decir sus primeras palabras. A los 2 años deben juntar dos palabras y tener al menos 50 palabras. A los 3 años deben formar oraciones de 3-4 palabras. Si tu hijo no alcanza estos hitos, es recomendable consultar.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto dura la terapia de lenguaje infantil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende del diagnóstico. Casos leves pueden resolverse en 3-4 meses. Casos moderados requieren 6-12 meses. Casos severos o TEL pueden necesitar tratamiento más prolongado. En la evaluación inicial te daré un estimado para tu hijo.",
      },
    },
    {
      "@type": "Question",
      name: "¿Las sesiones son solo con el niño?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, los padres participan activamente. Te enseño ejercicios y estrategias para practicar en casa, lo que acelera significativamente el progreso del niño.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta la terapia de lenguaje?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Los valores varían según el tipo de sesión (evaluación o terapia). Escríbeme por WhatsApp y te envío la información de precios actualizada.",
      },
    },
  ],
};

export default function TerapiaLenguajeInfantilPage() {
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
                { label: "Terapia de lenguaje infantil" },
              ]}
            />
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-700">
                  👶 Niños de 2 a 10 años
                </span>
                <h1 className="mb-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
                  Especialista en terapia de lenguaje infantil
                </h1>
                <div className="mb-6 rounded-2xl border border-rose-200 bg-white p-5 text-gray-700">
                  <p>
                    <strong>Respuesta rápida:</strong> La terapia de lenguaje
                    infantil la hace una especialista cuando tu hijo dice pocas
                    palabras, no junta dos palabras o no arma oraciones. En
                    Chillán el primer paso es la evaluación: de ahí sale un plan
                    y los padres participan en casa. Si buscas la fonoaudiología
                    infantil en general, esa es otra página.
                  </p>
                  <p className="mt-3 text-sm">
                    <Link
                      href="/fonoaudiologa-ninos-chillan"
                      className="font-semibold text-rose-700 underline"
                    >
                      Fonoaudiología infantil en Chillán
                    </Link>
                    {" · "}
                    <Link
                      href="/agendar-hora-fonoaudiologo-infantil-chillan"
                      className="font-semibold text-rose-700 underline"
                    >
                      Agendar la evaluación
                    </Link>
                    {" · "}
                    <Link
                      href="/lenguaje-infantil"
                      className="font-semibold text-rose-700 underline"
                    >
                      Guías de lenguaje infantil
                    </Link>
                  </p>
                </div>
                <ul className="mb-8 space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Evaluación completa</strong> con informe y plan de
                      tratamiento
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Sesiones personalizadas</strong> según las
                      necesidades de tu hijo
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      ✓
                    </span>
                    <span>
                      <strong>Participación activa de padres</strong> con
                      ejercicios para casa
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
                    alt="Retrato de Katia Domínguez, fonoaudióloga especialista en lenguaje infantil en Chillán"
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Warning Signs by Age */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="mb-8 text-center text-lg leading-relaxed text-gray-600">
              Los trastornos del lenguaje en la infancia afectan aproximadamente al{" "}
              <strong>7% de los niños en edad escolar</strong>, según la{" "}
              <a
                href="https://www.asha.org/public/speech/disorders/language-disorders/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-rose-600 underline hover:text-rose-700"
              >
                ASHA
              </a>{" "}
              y referencias de la{" "}
              <a
                href="https://www.who.int/news-room/fact-sheets/detail/developmental-disabilities-in-children"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-rose-600 underline hover:text-rose-700"
              >
                OMS
              </a>
              . Detectar señales a tiempo facilita una intervención más efectiva.
            </p>
            <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
              Señales de alerta según la edad
            </h2>
            <p className="mb-10 text-center text-lg text-gray-600">
              ¿Tu hijo presenta alguna de estas situaciones? Una evaluación
              puede ayudar a detectar problemas a tiempo.
            </p>
            <div className="space-y-4">
              {signals.map((signal) => (
                <div
                  key={signal.age}
                  className="flex items-center gap-4 rounded-xl border border-rose-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-16 w-20 flex-shrink-0 items-center justify-center rounded-lg bg-rose-100 text-center">
                    <span className="text-sm font-bold text-rose-700">
                      {signal.age}
                    </span>
                  </div>
                  <p className="text-gray-700">{signal.concern}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <WhatsAppCTA href={WHATSAPP_HREF}>
                Consultar mi caso por WhatsApp
              </WhatsAppCTA>
            </div>
          </div>
        </section>

        {/* What We Treat */}
        <section className="bg-rose-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              ¿Qué tratamos en terapia de lenguaje infantil?
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  Retraso del lenguaje
                </h3>
                <p className="text-gray-600">
                  Cuando el niño no alcanza los hitos del lenguaje esperados
                  para su edad. Puede ser expresivo, comprensivo o mixto.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  Vocabulario limitado
                </h3>
                <p className="text-gray-600">
                  Pocos palabras, dificultad para aprender nuevos términos o
                  usar las palabras correctas en contexto.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  Dificultades de expresión
                </h3>
                <p className="text-gray-600">
                  Problemas para armar oraciones, contar experiencias o
                  expresar ideas de forma ordenada.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  Problemas de comprensión
                </h3>
                <p className="text-gray-600">
                  Dificultad para seguir instrucciones, entender preguntas o
                  comprender lo que otros dicen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              Beneficios de la terapia de lenguaje
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50 p-6"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-rose-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
              Preguntas frecuentes sobre terapia de lenguaje infantil
            </h2>
            <div className="space-y-4">
              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿A qué edad debe hablar un niño?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  A los 12 meses suelen decir sus primeras palabras. A los 2
                  años deben juntar dos palabras y tener al menos 50 palabras. A
                  los 3 años deben formar oraciones de 3-4 palabras. Si tu hijo
                  no alcanza estos hitos, es recomendable consultar.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Cuánto dura la terapia de lenguaje infantil?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Depende del diagnóstico. Casos leves pueden resolverse en 3-4
                  meses. Casos moderados requieren 6-12 meses. Casos severos o
                  TEL pueden necesitar tratamiento más prolongado. En la
                  evaluación inicial te daré un estimado para tu hijo.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Las sesiones son solo con el niño?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  No, los padres participan activamente. Te enseño ejercicios y
                  estrategias para practicar en casa, lo que acelera
                  significativamente el progreso del niño.
                </p>
              </details>

              <details className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-gray-900">
                  <span>¿Cuánto cuesta la terapia de lenguaje?</span>
                  <span className="flex-shrink-0 text-rose-500 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">
                  Los valores varían según el tipo de sesión (evaluación o
                  terapia). Escríbeme por WhatsApp y te envío la información de
                  precios actualizada.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
              Servicios relacionados
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <a
                href="/servicios/trastornos-del-habla"
                className="rounded-xl border border-gray-200 p-4 text-center transition-colors hover:border-rose-300 hover:bg-rose-50"
              >
                <span className="text-2xl">🗣️</span>
                <p className="mt-2 font-medium text-gray-900">
                  Trastornos del habla
                </p>
              </a>
              <a
                href="/servicios/tel-trastorno-especifico-lenguaje"
                className="rounded-xl border border-gray-200 p-4 text-center transition-colors hover:border-rose-300 hover:bg-rose-50"
              >
                <span className="text-2xl">💬</span>
                <p className="mt-2 font-medium text-gray-900">TEL</p>
              </a>
              <a
                href="/servicios/evaluacion-fonoaudiologica"
                className="rounded-xl border border-gray-200 p-4 text-center transition-colors hover:border-rose-300 hover:bg-rose-50"
              >
                <span className="text-2xl">📋</span>
                <p className="mt-2 font-medium text-gray-900">
                  Evaluación fonoaudiológica
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              ¿Tu hijo tiene dificultades con el lenguaje?
            </h2>
            <p className="mb-8 text-xl text-gray-200">
              Una evaluación a tiempo puede marcar la diferencia. Escríbeme y
              conversemos sobre su caso.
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
