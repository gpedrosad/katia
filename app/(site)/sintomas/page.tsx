import Link from "next/link";
import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

const PAGE_PATH = "/sintomas";

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "Síntomas de lenguaje y habla en niños | Chillán",
  description:
    "Guías por síntoma: hijo habla poco, pronuncia mal, no arma frases, no entiende instrucciones, tartamudea. Señales, causas y cuándo evaluar en Chillán.",
  keywords: [
    "síntomas lenguaje niños",
    "mi hijo no habla bien",
    "niño pronuncia mal",
    "hijo no arma frases",
    "síntomas habla infantil",
  ],
});

const sintomas = [
  {
    href: "/sintomas/mi-hijo-no-habla-bien-chillan",
    title: "Mi hijo no habla bien",
    description: "Señales de alerta y cuándo pedir evaluación fonoaudiológica.",
  },
  {
    href: "/sintomas/nino-pronuncia-mal-chillan",
    title: "Niño pronuncia mal",
    description: "Errores de articulación, dislalia y trastorno fonológico.",
  },
  {
    href: "/sintomas/hijo-habla-poco-edad-chillan",
    title: "Hijo habla poco para su edad",
    description: "Hitos del lenguaje y retraso del lenguaje en la infancia.",
  },
  {
    href: "/sintomas/hijo-no-arma-frases-chillan",
    title: "Hijo no arma frases",
    description: "Morfosintaxis, TEL y estimulación del lenguaje.",
  },
  {
    href: "/sintomas/nino-no-entiende-instrucciones-chillan",
    title: "Niño no entiende instrucciones",
    description: "Comprensión del lenguaje y dificultades auditivas vs lenguaje.",
  },
  {
    href: "/sintomas/mi-hijo-no-comprende-chillan",
    title: "Mi hijo no comprende",
    description: "Comprensión de preguntas, relatos y lenguaje comprensivo.",
  },
  {
    href: "/sintomas/nino-tartamudea-chillan",
    title: "Niño tartamudea",
    description: "Fluidez del habla, disfemia e intervención temprana.",
  },
];

export default function SintomasHubPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Síntomas" },
        ]}
      />
      <header className="mb-10 text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
          Síntomas frecuentes en niños
        </h1>
        <p className="text-lg text-gray-600">
          Si reconoces alguna de estas señales en tu hijo, estas guías te
          orientan sobre causas posibles y el momento de consultar en Chillán.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {sintomas.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-2xl border border-rose-100 bg-white p-6 shadow-sm transition hover:border-rose-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-gray-600">{item.description}</p>
              <span className="mt-4 inline-block text-sm font-medium text-rose-600">
                Ver guía →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Guías relacionadas" className="mt-10 text-gray-700">
        <h2 className="mb-3 text-xl font-semibold text-gray-900">
          Guías para entender la duda
        </h2>
        <ul className="space-y-2">
          <li>
            <Link href="/lenguaje-infantil" className="font-medium text-rose-700 underline">
              Lenguaje infantil
            </Link>
            : 18 meses, comprende y no habla, habla como bebé, palabras sin frases.
          </li>
          <li>
            <Link href="/dislalia" className="font-medium text-rose-700 underline">
              Dislalia
            </Link>
            : la ese, sonidos que cambian y un habla que solo se entiende en casa.
          </li>
          <li>
            <Link href="/tartamudez" className="font-medium text-rose-700 underline">
              Tartamudez
            </Link>
            : repeticiones, qué hacer cuando se traba y el silencio en el jardín.
          </li>
        </ul>
      </nav>
    </main>
  );
}
