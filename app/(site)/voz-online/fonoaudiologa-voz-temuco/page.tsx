import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { buildVoiceCityServiceJsonLd } from "@/lib/local-business-schema";
import { GeoFAQ } from "@/app/_components/GeoFAQ";

const faqItems = [
  {
    question: "¿Puedo hacer terapia vocal online si vivo en Temuco?",
    answer:
      "Sí. Atendemos a la Araucanía por videollamada, ideal para evitar traslados en invierno o jornadas docentes largas.",
  },
  {
    question: "¿Qué problemas de voz se tratan online desde Temuco?",
    answer:
      "Disfonía, fatiga vocal, nódulos en fase conservadora, higiene vocal y rehabilitación para profesionales de la voz.",
  },
];

export const metadata = buildPageMetadata({
  path: "/voz-online/fonoaudiologa-voz-temuco",
  title: "Fonoaudióloga de voz online en Temuco | Disfonía y nódulos",
  description:
    "¿Eres de Temuco y sientes molestia prolongada al hablar? Evaluación y terapia de voz por videollamada, coordinada con tu otorrino.",
});

export default function FonoaudiologaVozTemucoPage() {
  const jsonLd = buildVoiceCityServiceJsonLd({
    path: "/voz-online/fonoaudiologa-voz-temuco",
    city: "Temuco",
    region: "La Araucanía",
    description:
      "Evaluación y rehabilitación fonoaudiológica de la voz vía telemedicina para residentes de Temuco y la región de La Araucanía.",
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
            { label: "Temuco" },
          ]}
        />

        <article className="prose prose-green lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-green-950 mb-6">
              Fonoaudióloga especialista en Voz en Temuco: Telemedicina directa a ti
            </h1>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Si vives en <strong>Temuco</strong> o en otra comuna de La Araucanía y te cansas al hablar o andas con la voz ronca, puedes hacer la evaluación y la terapia de voz por videollamada. Si la ronquera lleva más de dos semanas, el primer paso es que un médico, idealmente otorrinolaringólogo, revise tu laringe.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-green-800">
              <strong>Dato:</strong> Se estima que los docentes tienen entre 2 y 3 veces más probabilidades que la población general de desarrollar un trastorno de la voz.
              <cite className="mt-1 block text-xs text-green-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-green-900"
                >
                  American Speech-Language-Hearing Association (ASHA)
                </a>
                , Voice Disorders (en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-green-50 p-8 rounded-2xl border border-green-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-green-900 mt-0 mb-4">
                ¿Ronquera que no se va después de un resfrío?
              </h2>
              <p className="text-green-800 mb-6 text-left">
                La voz suele cambiar con un resfrío y volver cuando este pasa. Si la ronquera dura más de dos semanas, consulta a un <strong>médico u otorrinolaringólogo</strong>: ese examen permite saber qué ocurre en las cuerdas vocales. Con el diagnóstico claro, la terapia trabaja la técnica, la respiración y los hábitos vocales.
              </p>
              <WhatsAppCTA
                message="Hola, escribo desde Temuco y necesito evaluación para un problema de voz."
                className="bg-green-600 hover:bg-green-700 ring-green-300 w-full sm:w-auto"
              >
                Consultar desde La Araucanía
              </WhatsAppCTA>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-green-900 border-b pb-2">
              Cómo se trabaja la voz por videollamada
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Con diagnóstico médico:</strong> Si ya te diagnosticaron nódulos, disfonía funcional u otro cuadro, la terapia se ajusta a ese diagnóstico. Si corresponde o no una cirugía lo decide tu otorrino.
              </li>
              <li>
                <strong>Ejercicios guiados:</strong> En la sesión practicas con corrección en el momento y te quedan ejercicios breves para la semana. Así se trabaja también la <Link href="/voz-online/fatiga-vocal-tratamiento-online" className="text-green-600 font-bold border-b border-green-300">fatiga vocal</Link>.
              </li>
            </ul>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-green-100 bg-green-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
