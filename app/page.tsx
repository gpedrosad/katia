import { Portrait } from "@/app/_components/Portrait";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import {
  buildMedicalBusinessJsonLd,
  buildPersonJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/local-business-schema";
import { Header } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { ServiceCard } from "./_components/ServiceCard";
import { GoogleReviewsSection } from "./_components/GoogleReviewsSection";
import { GOOGLE_REVIEWS_AGGREGATE } from "@/lib/google-reviews";
import { TrackedWhatsAppLink } from "@/app/_components/TrackedWhatsAppLink";

const homeFaqItems = [
  {
    question: "¿Dónde está la consulta de fonoaudiología infantil en Chillán?",
    answer:
      "Atención presencial en Chillán, Región de Ñuble. Coordina tu hora por WhatsApp; respondemos en horario hábil de lunes a viernes (10:00–18:00). También atendemos familias de San Carlos, Bulnes, Coihueco y otras comunas de Ñuble.",
  },
  {
    question: "¿Qué problemas trata una fonoaudióloga infantil?",
    answer:
      "Retraso del lenguaje y del habla, dislalia, trastorno fonológico, TEL (Trastorno Específico del Lenguaje), dificultades de comprensión, lectoescritura, pronunciación y apoyo comunicativo en TEA. También evaluaciones para informe PIE.",
  },
  {
    question: "¿Cómo es la primera consulta con el fonoaudiólogo?",
    answer:
      "Inicia con evaluación fonoaudiológica de aproximadamente 60 minutos: pruebas estandarizadas según edad, observación del niño e informe detallado con diagnóstico y plan de tratamiento personalizado.",
  },
  {
    question: "¿A qué edad conviene evaluar el lenguaje de mi hijo?",
    answer:
      "Si tu hijo de 2 años no forma frases, habla poco para su edad, no se le entiende al hablar o el colegio recomienda evaluación, es momento de consultar. La ASHA señala que los trastornos del lenguaje afectan alrededor del 7% de los escolares; la intervención temprana mejora resultados. Fuente: https://www.asha.org/public/speech/disorders/language-disorders/",
  },
];

const WHATSAPP_LINK =
  "https://wa.me/56995497838?text=Hola%2C%20quiero%20agendar%20una%20hora";
const PAGE_PATH = "/";
const HOME_TITLE = "Fonoaudióloga en Chillán | Fonoaudiología infantil";
const HOME_DESCRIPTION =
  "Katia Domínguez, fonoaudióloga en Chillán. Más de 20 años. Fonoaudiología infantil: evaluación y terapia para niños. Voz online para adultos en todo Chile.";

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    "fonoaudióloga Chillán",
    "fonoaudiólogo Chillán",
    "fonoaudiología Chillán",
    "fonoaudiología infantil Chillán",
    "evaluación fonoaudiológica infantil Chillán",
    "terapia de lenguaje Chillán",
  ],
});

const services = [
  {
    href: "/servicios/terapia-lenguaje-infantil",
    emoji: "👶",
    title: "Terapia de lenguaje en Chillán",
    description:
      "Para niños que hablan poco, no arman frases o tienen retraso del lenguaje.",
  },
  {
    href: "/servicios/trastornos-del-habla",
    emoji: "🗣️",
    title: "Trastornos del habla",
    description:
      "Dislalias, trastornos fonológicos y dificultades de pronunciación.",
  },
  {
    href: "/servicios/evaluacion-fonoaudiologica",
    emoji: "📋",
    title: "Evaluación fonoaudiológica",
    description:
      "Evaluación completa con informe detallado y plan de tratamiento.",
  },
  {
    href: "/servicios/tel-trastorno-especifico-lenguaje",
    emoji: "💬",
    title: "TEL",
    description: "Trastorno Específico del Lenguaje: diagnóstico y tratamiento.",
  },
  {
    href: "/servicios/tea-trastorno-espectro-autista",
    emoji: "🧩",
    title: "TEA y comunicación",
    description: "Apoyo en comunicación para niños con Trastorno del Espectro Autista.",
  },
  {
    href: "/servicios/dificultades-lectoescritura",
    emoji: "📚",
    title: "Lectoescritura",
    description: "Dificultades de aprendizaje de lectura y escritura.",
  },
];

// Grafo de entidades: WebSite + negocio + persona con @id estables.
// Sin aggregateRating/review: las reseñas son de Google Maps (self-serving
// para LocalBusiness); siguen visibles en GoogleReviewsSection con enlace a Maps.
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebSiteJsonLd(),
    buildMedicalBusinessJsonLd({
      description: HOME_DESCRIPTION,
      includeReviews: false,
    }),
    buildPersonJsonLd(),
  ],
};

const webPageJsonLd = buildWebPageJsonLd({
  path: PAGE_PATH,
  name: HOME_TITLE,
  description: HOME_DESCRIPTION,
  speakable: true,
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        {/* Hero Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* Content */}
              <div className="text-center lg:text-left">
                <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-gray-900 sm:text-6xl">
                  Fonoaudióloga infantil en Chillán
                </h1>
                <p className="mb-4 text-2xl font-medium text-rose-600 sm:text-3xl">
                  Fonoaudiología en Chillán y voz online para adultos
                </p>
                <p
                  data-speakable
                  className="mb-8 text-xl leading-relaxed text-gray-600"
                >
                  Fonoaudióloga con más de 20 años de experiencia clínica en
                  Chillán, Ñuble. Evaluación, diagnóstico y tratamiento para
                  niños que hablan poco, no arman frases, pronuncian mal o no se
                  hacen entender. También{" "}
                  <Link
                    href="/voz-online/fonoaudiologa-de-voz-online"
                    prefetch={false}
                    className="font-medium text-sky-700 underline"
                  >
                    atención de voz online para todo Chile
                  </Link>
                  .
                </p>

                {/* CTAs */}
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                  <TrackedWhatsAppLink
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-8 py-5 text-lg font-bold text-white shadow-xl transition-all hover:scale-105 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-700"
                  >
                    <svg
                      className="h-6 w-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Agendar hora
                  </TrackedWhatsAppLink>
                  <Link
                    href="/servicios"
                    prefetch={false}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-rose-600 px-8 py-5 text-lg font-bold text-rose-700 transition-all hover:bg-rose-50"
                  >
                    Ver servicios
                  </Link>
                </div>

                <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row lg:justify-start">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="h-4 w-4 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-1 font-semibold text-gray-900">
                      {GOOGLE_REVIEWS_AGGREGATE.ratingValue}
                    </span>
                    <span className="text-gray-600">
                      ({GOOGLE_REVIEWS_AGGREGATE.reviewCount} reseñas)
                    </span>
                  </div>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <span className="text-sm text-gray-600">
                    📍 Chillán • Respondo en menos de 24 horas
                  </span>
                </div>
              </div>

              {/* Image */}
              <div className="relative mx-auto w-full max-w-md lg:mx-0">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-rose-100 shadow-2xl">
                  <Portrait
                    alt="Retrato de Katia Domínguez, fonoaudióloga infantil, atención presencial en Chillán"
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                Servicios de fonoaudiología en Chillán
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Atención especializada para niños con dificultades de lenguaje,
                habla y comunicación.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.href} {...service} />
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/voz-online/fonoaudiologa-de-voz-online"
                className="block rounded-2xl border border-sky-200 bg-sky-50 px-6 py-5 text-center transition hover:border-sky-300"
              >
                <p className="text-lg font-semibold text-sky-950">
                  ¿Eres adulto? Terapia de voz online en todo Chile
                </p>
                <p className="mt-1 text-sm text-sky-800">
                  Disfonía, ronquera, nódulos y voz cansada, por videollamada.
                  Distinto de la consulta infantil en Chillán.
                </p>
              </Link>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/servicios"
                className="text-lg font-medium text-rose-600 hover:underline"
              >
                Ver todos los servicios →
              </Link>
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-gray-600">
              Si buscas orientación por edad, revisa{" "}
              <Link href="/sintomas/hijo-habla-poco-edad-chillan" className="font-medium text-rose-600 underline">
                mi hijo de 2 años habla poco
              </Link>
              ,{" "}
              <Link href="/sintomas/hijo-no-arma-frases-chillan" className="font-medium text-rose-600 underline">
                mi hijo de 2 años no forma frases
              </Link>{" "}
              o{" "}
              <Link href="/sintomas/nino-pronuncia-mal-chillan" className="font-medium text-rose-600 underline">
                mi hijo de 3 años no se le entiende
              </Link>
              . También puedes consultar los{" "}
              <Link href="/recursos/hitos-del-lenguaje-por-edad" className="font-medium text-rose-600 underline">
                hitos del lenguaje por edad
              </Link>{" "}
              o{" "}
              <Link href="/agendar-hora-fonoaudiologo-infantil-chillan" className="font-medium text-rose-600 underline">
                agendar una hora
              </Link>
              . Si la pregunta es{" "}
              <Link href="/preguntas/que-hace-un-fonoaudiologo-infantil" className="font-medium text-rose-600 underline">
                qué hace un fonoaudiólogo infantil
              </Link>
              , también está respondida.
            </p>
          </div>
        </section>

        {/* Google reviews */}
        <section className="bg-rose-50 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <GoogleReviewsSection
              heading="Lo que dicen las familias"
              subheading={`Más de ${GOOGLE_REVIEWS_AGGREGATE.reviewCount} familias han dejado su valoración en Google`}
            />
          </div>
        </section>

        {/* About Section */}
        <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl bg-white p-8 shadow-lg sm:p-12">
              <h2 className="mb-6 text-3xl font-bold text-gray-900">
                Tu fonoaudióloga en Chillán
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-gray-700">
                Soy <strong>Katia Domínguez</strong>, fonoaudióloga con más de
                20 años de experiencia en evaluación y tratamiento de
                trastornos de la comunicación en niños. Ofrezco servicios especializados de{" "}
                <Link href="/fonoaudiologa-ninos-chillan" className="font-medium text-rose-600 underline hover:text-rose-700">
                  fonoaudiología infantil en Chillán
                </Link>
                {" "}con evaluaciones completas, terapias personalizadas y seguimiento continuo.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    ✓
                  </span>
                  <span>
                    <strong>Fonoaudióloga</strong> titulada Universidad de Chile
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    ✓
                  </span>
                  <span>
                    <strong>Postítulo</strong> en Trastorno Fonológico
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    ✓
                  </span>
                  <span>
                    <strong>Más de 20 años</strong> de experiencia clínica con
                    niños
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    ✓
                  </span>
                  <span>
                    <strong>Atención presencial</strong> en Chillán
                  </span>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/sobre-katia-dominguez-fonoaudiologa-chillan"
                  className="font-medium text-rose-600 hover:underline"
                >
                  Conoce mi perfil profesional →
                </Link>
                <Link
                  href="/contacto-fonoaudiologa-chillan"
                  className="font-medium text-rose-600 hover:underline"
                >
                  Contacto y consulta →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ — consulta Chillán */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <GeoFAQ
              items={homeFaqItems}
              heading="Preguntas sobre la consulta en Chillán"
              className="rounded-2xl border border-rose-100 bg-rose-50/50 p-8"
            />
          </div>
        </section>

        {/* Resources Preview */}
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900">
                Recursos para padres
              </h2>
              <p className="text-lg text-gray-600">
                Información útil sobre desarrollo del lenguaje y cuándo
                consultar
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Link
                href="/recursos/hitos-del-lenguaje-por-edad"
                className="rounded-xl border-2 border-gray-100 bg-gray-50 p-6 text-center transition-colors hover:border-rose-200"
              >
                <span className="mb-3 block text-3xl">📊</span>
                <h3 className="font-semibold text-gray-900">Hitos del desarrollo del lenguaje</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Etapas del desarrollo del lenguaje de 0 a 6 años
                </p>
              </Link>
              <Link
                href="/recursos/senales-de-alerta-del-lenguaje-y-habla"
                className="rounded-xl border-2 border-gray-100 bg-gray-50 p-6 text-center transition-colors hover:border-rose-200"
              >
                <span className="mb-3 block text-3xl">⚠️</span>
                <h3 className="font-semibold text-gray-900">Señales de alerta en el habla</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Cuándo consultar a un fonoaudiólogo y cuándo esperar
                </p>
              </Link>
              <Link
                href="/recursos/estimular-lenguaje-en-casa"
                className="rounded-xl border-2 border-gray-100 bg-gray-50 p-6 text-center transition-colors hover:border-rose-200"
              >
                <span className="mb-3 block text-3xl">🏠</span>
                <h3 className="font-semibold text-gray-900">Cómo estimular el lenguaje en casa</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Estrategias simples para el día a día junto a tu hijo
                </p>
              </Link>
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/recursos"
                className="text-base font-medium text-rose-600 hover:underline"
              >
                Ver todos los recursos y guías →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              ¿Tu hijo necesita una evaluación?
            </h2>
            <p className="mb-8 text-xl text-gray-200">
              Escríbeme por WhatsApp y conversemos sobre tu caso. Sin
              compromiso.
            </p>
            <TrackedWhatsAppLink
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-8 py-5 text-lg font-bold text-white shadow-xl transition-all hover:scale-105 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar hora por WhatsApp
            </TrackedWhatsAppLink>
            <p className="mt-6 text-gray-300">
              Respondo en menos de 24 horas • Lunes a Viernes
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
