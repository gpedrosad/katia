import Link from "next/link";
import { Breadcrumbs } from "../_components/Breadcrumbs";
import { Footer } from "../_components/Footer";
import { Header } from "../_components/Header";
import { GLOSARIO_CATEGORIES, GLOSARIO_TERMINOS } from "./terminos";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { TrackedWhatsAppLink } from "@/app/_components/TrackedWhatsAppLink";

export const metadata = buildPageMetadata({
  path: "/glosario",
  title: "Glosario Fonoaudiológico | Términos de Lenguaje y Habla",
  description:
    "Glosario fonoaudiológico en español (Chile): dislalia, TEL/TDL, TEA y más. Definiciones claras para padres en Chillán, Ñuble.",
  keywords: [
    "glosario fonoaudiológico",
    "términos fonoaudiología",
    "qué es dislalia",
    "qué es TEL",
    "trastornos del lenguaje definición",
    "vocabulario fonoaudiología",
  ],
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Qué es la dislalia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La dislalia es un trastorno del habla en el que el niño tiene dificultad para pronunciar sonidos correctamente (omite, sustituye o distorsiona fonemas). Con evaluación y tratamiento fonoaudiológico, la mayoría de los casos mejora de forma significativa.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué es el TEL?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El TEL o TDL (Trastorno del Desarrollo del Lenguaje) es un trastorno del neurodesarrollo que afecta la adquisición del lenguaje sin causa aparente como sordera o discapacidad intelectual. Afecta aproximadamente al 7% de los niños y mejora con intervención temprana.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuándo llevar a mi hijo al fonoaudiólogo en Chillán?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Conviene consultar si el lenguaje o la pronunciación van claramente por detrás de otros niños de su edad, si persisten dificultades más de 6 meses sin mejoría, o si el colegio o el pediatra lo recomiendan. En Chillán puedes agendar una evaluación fonoaudiológica presencial.",
      },
    },
  ],
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Glosario fonoaudiológico",
  description:
    "Términos de fonoaudiología explicados para padres en Chillán, Chile",
  numberOfItems: GLOSARIO_TERMINOS.length,
  itemListElement: GLOSARIO_TERMINOS.map((term, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: term.term,
    url: `${SITE_URL}/glosario/${term.slug}`,
  })),
};

export default function GlosarioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Breadcrumbs
              items={[{ label: "Inicio", href: "/" }, { label: "Glosario" }]}
            />
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">
                Glosario fonoaudiológico
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Términos de fonoaudiología explicados para padres en{" "}
                <strong>Chillán, Región de Ñuble, Chile</strong>. Definiciones
                claras de trastornos del lenguaje y del habla.
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-gray-700">
                Si buscas logopeda o logopedia, en Chile esa profesión se llama
                fonoaudiología. La explicación está en{" "}
                <Link
                  href="/glosario/logopeda"
                  className="font-semibold text-rose-700 underline"
                >
                  qué es un logopeda
                </Link>
                .
              </p>
            </div>

            <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/glosario/dislalia"
                className="rounded-xl border border-rose-200 bg-white p-4 hover:border-rose-400"
              >
                <h2 className="font-semibold text-gray-900">Dislalia</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Qué es y cuándo consultar en Chillán
                </p>
              </Link>
              <Link
                href="/glosario/tel"
                className="rounded-xl border border-rose-200 bg-white p-4 hover:border-rose-400"
              >
                <h2 className="font-semibold text-gray-900">TEL / TDL</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Definición y tratamiento infantil
                </p>
              </Link>
              <Link
                href="/glosario/retraso-del-habla"
                className="rounded-xl border border-rose-200 bg-white p-4 hover:border-rose-400"
              >
                <h2 className="font-semibold text-gray-900">Retraso del habla</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Pronunciación, señales y evaluación
                </p>
              </Link>
              <Link
                href="/fonoaudiologa-ninos-chillan"
                className="rounded-xl border border-rose-200 bg-rose-50 p-4 hover:border-rose-400"
              >
                <h2 className="font-semibold text-gray-900">
                  Fonoaudióloga infantil
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Evaluación presencial en Chillán
                </p>
              </Link>
            </div>

            <div className="mb-10">
              <h2 className="mb-4 text-xl font-bold text-gray-900">
                Comparaciones útiles
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  href="/comparaciones/dislalia-vs-trastorno-fonologico"
                  className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-rose-300 hover:shadow-md"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-rose-600">
                    Dislalia vs trastorno fonológico
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Diferencias clínicas, tabla comparativa y cuándo consultar.
                  </p>
                </Link>
                <Link
                  href="/comparaciones/tel-vs-retraso-del-lenguaje"
                  className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-rose-300 hover:shadow-md"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-rose-600">
                    TEL vs retraso del lenguaje
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Cómo distinguir un retraso transitorio del TEL/TDL.
                  </p>
                </Link>
                <Link
                  href="/comparaciones/retraso-del-habla-vs-retraso-del-lenguaje"
                  className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-rose-300 hover:shadow-md"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-rose-600">
                    Retraso del habla vs retraso del lenguaje
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Diferencias entre pronunciación y comprensión/vocabulario.
                  </p>
                </Link>
                <Link
                  href="/comparaciones/dislexia-vs-dislalia"
                  className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-rose-300 hover:shadow-md"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-rose-600">
                    Dislexia vs dislalia
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Leer y escribir no es lo mismo que pronunciar los sonidos.
                  </p>
                </Link>
                <Link
                  href="/comparaciones/dislalia-vs-disartria"
                  className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-rose-300 hover:shadow-md"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-rose-600">
                    Dislalia vs disartria
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Un sonido puntual o el habla entera por causa motora.
                  </p>
                </Link>
              </div>
            </div>

            {GLOSARIO_CATEGORIES.map((category) => (
              <div key={category} className="mb-10">
                <h2 className="mb-4 text-xl font-bold text-gray-900">
                  {category}
                </h2>
                <div className="space-y-3">
                  {GLOSARIO_TERMINOS.filter((t) => t.category === category).map(
                    (term) => (
                      <Link
                        key={term.slug}
                        href={`/glosario/${term.slug}`}
                        className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-rose-300 hover:shadow-md"
                      >
                        <h3 className="mb-1 font-semibold text-gray-900 hover:text-rose-600">
                          {term.term}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {term.shortDescription}
                        </p>
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}

            <div className="mt-12 rounded-2xl bg-rose-50 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                ¿Tienes dudas sobre el desarrollo de tu hijo?
              </h2>
              <p className="mb-6 text-gray-600">
                Si alguno de estos términos te suena familiar, una evaluación
                profesional puede aclarar tus dudas.
              </p>
              <Link
                href="/agendar-hora-fonoaudiologo-infantil-chillan"
                className="mb-4 inline-block text-sm font-medium text-rose-600 underline"
              >
                Agendar evaluación en Chillán
              </Link>
              <br />
              <TrackedWhatsAppLink
                href="https://wa.me/56995497838?text=Hola%2C%20tengo%20una%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-3 font-semibold text-white transition-all hover:bg-green-600"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Consultar por WhatsApp
              </TrackedWhatsAppLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
