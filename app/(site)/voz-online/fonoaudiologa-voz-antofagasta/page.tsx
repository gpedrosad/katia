import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { buildVoiceCityServiceJsonLd } from "@/lib/local-business-schema";
import { GeoFAQ } from "@/app/_components/GeoFAQ";

const faqItems = [
  {
    question: "¿Puedo hacer terapia vocal online si vivo en Antofagasta?",
    answer:
      "Sí. Atendemos al norte de Chile por videollamada, con horarios que se coordinan según tus turnos. Si la ronquera lleva más de dos semanas, consulta primero a un médico u otorrinolaringólogo.",
  },
  {
    question: "¿Qué trastornos de la voz se tratan online desde Antofagasta?",
    answer:
      "Disfonía, fatiga vocal por turnos, nódulos en tratamiento conservador e higiene vocal para profesionales.",
  },
];

export const metadata = buildPageMetadata({
  path: "/voz-online/fonoaudiologa-voz-antofagasta",
  title: "Fonoaudióloga de voz online en Antofagasta",
  description:
    "Terapia de voz online desde Antofagasta: disfonía, fatiga vocal, nódulos. Atención 100% por videollamada sin traslados. Fonoaudióloga U. de Chile.",
  keywords: [
    "fonoaudióloga voz Antofagasta",
    "fonoaudiólogo Antofagasta",
    "terapia vocal online Antofagasta",
    "fonoaudióloga de voz online",
    "tratamiento disfonía online",
  ],
});

export default function FonoaudiologaVozAntofagastaPage() {
  const jsonLd = buildVoiceCityServiceJsonLd({
    path: "/voz-online/fonoaudiologa-voz-antofagasta",
    city: "Antofagasta",
    region: "Antofagasta",
    description:
      "Evaluación y rehabilitación fonoaudiológica de la voz vía telemedicina para pacientes de Antofagasta y norte de Chile.",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Voz Online", href: "/voz-online/fonoaudiologa-de-voz-online" },
            { label: "Antofagasta" },
          ]}
        />

        <article className="prose prose-orange lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-orange-950 mb-6">
              Fonoaudióloga de Voz Online para Antofagasta y el Norte
            </h1>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Si vives en <strong>Antofagasta</strong> y terminas los turnos con la voz cansada o ronca, puedes hacer la terapia de voz por videollamada. Si la ronquera lleva más de dos semanas, consulta primero a un médico u otorrinolaringólogo: la terapia acompaña esa evaluación, no la reemplaza.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-orange-800">
              <strong>Dato:</strong> Se estima que los docentes, que usan la voz de forma intensiva, tienen entre 2 y 3 veces más probabilidades que la población general de desarrollar un trastorno de la voz.
              <cite className="mt-1 block text-xs text-orange-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-orange-900"
                >
                  ASHA — Voice Disorders
                </a>
                {" "}(en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-orange-50 p-8 rounded-2xl border border-orange-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-orange-900 mt-0 mb-4">
                Cuándo consultar por una ronquera que no se va
              </h2>
              <p className="text-orange-800 mb-6 text-left">
                Si tu voz sigue ronca después de dos semanas, aunque descanses y tomes agua, puede tratarse de una <Link href="/voz-online/tratamiento-disfonia-online" className="text-orange-600 font-bold border-b border-orange-300">disfonía persistente</Link>. El primer paso es que un otorrinolaringólogo examine tu laringe. Con ese diagnóstico armamos un plan de ejercicios y hábitos vocales, y lo revisamos por videollamada.
              </p>
              <WhatsAppCTA
                message="Hola, busco fonoaudióloga para la voz desde Antofagasta(Online)."
                className="bg-orange-600 hover:bg-orange-700 ring-orange-300 w-full sm:w-auto"
              >
                Consultar por terapia de voz
              </WhatsAppCTA>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-orange-900 border-b pb-2">
              Cómo se adapta la terapia a tu trabajo
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Si hablas mucho en el trabajo:</strong> Revisamos cómo usas la voz al presentar, coordinar o dar instrucciones, y practicamos técnica para hacerlo con menos esfuerzo. El diagnóstico de la laringe lo hace el otorrino.
              </li>
              <li>
                <strong>Si trabajas por turnos:</strong> Coordinamos las sesiones según tu calendario de turnos y descansos.
              </li>
            </ul>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-orange-100 bg-orange-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
