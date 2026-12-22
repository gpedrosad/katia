import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { buildVoiceCityServiceJsonLd } from "@/lib/local-business-schema";
import { GeoFAQ } from "@/app/_components/GeoFAQ";

const faqItems = [
  {
    question: "¿Puedo hacer terapia vocal online si vivo en Viña del Mar?",
    answer:
      "Sí. Atendemos a pacientes de Viña, Valparaíso y la región por videollamada desde su hogar u oficina.",
  },
  {
    question: "¿Qué trastornos de la voz se tratan online desde la Quinta Región?",
    answer:
      "Disfonía, fatiga vocal, nódulos en tratamiento conservador, higiene vocal y rehabilitación para profesionales de la voz.",
  },
];

export const metadata = buildPageMetadata({
  path: "/voz-online/fonoaudiologa-voz-vina-del-mar",
  title: "Fonoaudióloga de voz online en Viña del Mar",
  description:
    "Terapia de voz por videollamada para Viña del Mar y Valparaíso: disfonía, fatiga vocal y nódulos con diagnóstico médico. Agenda por WhatsApp.",
});

export default function FonoaudiologaVozVinaDelMarPage() {
  const jsonLd = buildVoiceCityServiceJsonLd({
    path: "/voz-online/fonoaudiologa-voz-vina-del-mar",
    city: "Viña del Mar",
    region: "Valparaíso",
    description:
      "Evaluación y rehabilitación fonoaudiológica de la voz vía telemedicina para pacientes en Viña del Mar, Valparaíso y alrededores.",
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
            { label: "Viña del Mar" },
          ]}
        />

        <article className="prose prose-teal lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-teal-950 mb-6">
              Fonoaudióloga especialista en Voz: Atención Online para Viña del Mar
            </h1>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Evaluación y terapia de voz por videollamada para personas de <strong>Viña del Mar y Valparaíso</strong>, sin cruzar el tráfico de la Av. España. Trabajamos ronquera, cansancio al hablar y uso intenso de la voz, en coordinación con tu otorrino cuando hay un diagnóstico.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-purple-800">
              <strong>Dato:</strong> La ASHA exige que la atención fonoaudiológica a distancia sea segura, efectiva y de calidad equivalente a la presencial.
              <cite className="mt-1 block text-xs text-purple-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/professional-issues/telepractice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-purple-900"
                >
                  American Speech-Language-Hearing Association (ASHA)
                </a>
                , Telepractice (en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-teal-50 p-8 rounded-2xl border border-teal-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-teal-900 mt-0 mb-4">
                ¿Tu garganta raspa de tanto hablar o cantar en la V Región?
              </h2>
              <p className="text-teal-800 mb-6 text-left">
                La ronquera tiene varias causas posibles y no se distinguen solo por cómo suena la voz. Si llevas más de dos semanas así, consulta primero a un médico u otorrinolaringólogo para que examine tu laringe. Con ese diagnóstico, en la terapia trabajamos respiración, resonancia y proyección para que hables o cantes con menos esfuerzo.
              </p>
              <WhatsAppCTA
                message="Hola, soy de Viña y necesito tratar mi fatiga vocal online."
                className="bg-teal-600 hover:bg-teal-700 ring-teal-300 w-full sm:w-auto"
              >
                Consultar por terapia de voz
              </WhatsAppCTA>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-teal-900 border-b pb-2">
              Para quién puede servir
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Universitarios y oradores:</strong> Si la voz se cansa o se corta en exposiciones largas, trabajamos respiración, pausas y proyección.
              </li>
              <li>
                <strong>Trabajadores de gastronomía y turismo:</strong> Hablar fuerte sobre el ruido, varias horas al día, sobrecarga la voz. Practicamos cómo proyectar sin gritar.
              </li>
              <li>
                <strong>Personas con diagnóstico del otorrino:</strong> Si tienes <Link href="/voz-online/nodulos-vocales-tratamiento-online" className="text-teal-600 font-bold border-b border-teal-300">nódulos vocales</Link> diagnosticados y tu médico indicó terapia vocal, la hacemos por videollamada y con seguimiento.
              </li>
            </ul>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-purple-100 bg-purple-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
