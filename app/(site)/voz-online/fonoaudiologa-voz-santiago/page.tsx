import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { buildVoiceCityServiceJsonLd } from "@/lib/local-business-schema";
import { GeoFAQ } from "@/app/_components/GeoFAQ";

const faqItems = [
  {
    question: "¿Puedo hacer terapia vocal online si vivo en Santiago?",
    answer:
      "Sí. Atendemos pacientes de la Región Metropolitana por videollamada, sin traslados ni salas de espera.",
  },
  {
    question: "¿Qué trastornos de la voz se tratan online desde Santiago?",
    answer:
      "Disfonía, fatiga vocal, nódulos en tratamiento conservador, higiene vocal y rehabilitación para docentes y profesionales de la voz.",
  },
];

export const metadata = buildPageMetadata({
  path: "/voz-online/fonoaudiologa-voz-santiago",
  title: "Fonoaudióloga de voz online en Santiago",
  description:
    "Terapia de voz por videollamada para Santiago y la RM: disfonía, fatiga vocal y nódulos con diagnóstico médico. Agenda por WhatsApp.",
});

export default function FonoaudiologaVozSantiagoPage() {
  const jsonLd = buildVoiceCityServiceJsonLd({
    path: "/voz-online/fonoaudiologa-voz-santiago",
    city: "Santiago",
    region: "Región Metropolitana",
    description:
      "Evaluación y rehabilitación fonoaudiológica de la voz vía telemedicina para residentes de Santiago, RM.",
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
            { label: "Santiago" },
          ]}
        />

        <article className="prose prose-sky lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-sky-950 mb-6">
              Fonoaudióloga de Voz en Santiago: terapia online sin sumarte al taco
            </h1>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Si vives en <strong>Santiago</strong> y sientes la garganta apretada o la voz se te quiebra al hablar, puedes hacer la terapia de voz por videollamada, desde tu casa u oficina. Si la ronquera lleva más de dos semanas, consulta primero a un médico u otorrinolaringólogo.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-sky-800">
              <strong>Dato:</strong> La ASHA exige que la atención fonoaudiológica a distancia sea segura, efectiva y de calidad equivalente a la presencial.
              <cite className="mt-1 block text-xs text-sky-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/professional-issues/telepractice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-sky-900"
                >
                  American Speech-Language-Hearing Association (ASHA)
                </a>
                , Telepractice (en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-sky-50 p-8 rounded-2xl border border-sky-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-sky-900 mt-0 mb-4">
                Terapia de voz por videollamada para toda la RM
              </h2>
              <p className="text-sky-800 mb-6 text-left">
                Desde Providencia, Maipú o cualquier comuna de la RM puedes trabajar disfonía, fatiga vocal o nódulos ya diagnosticados por videollamada. Los ejercicios de voz y respiración se guían a distancia. <strong>El examen de la laringe sí es presencial</strong> y lo hace el otorrinolaringólogo.
              </p>
              <WhatsAppCTA
                message="Hola, vivo en Santiago y necesito evaluación vocal online."
                className="bg-sky-600 hover:bg-sky-700 ring-sky-300 w-full sm:w-auto"
              >
                Agendar Mi Hora en Santiago
              </WhatsAppCTA>
              <p className="text-xs mt-3 text-sky-700 font-bold opacity-80">
                Ahorra horas de traslado.
              </p>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-sky-900 border-b pb-2">
              ¿Qué problemas de voz se trabajan por videollamada desde la RM?
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Pérdida de voz por Estrés Laboral (Disfonía Funcional):</strong> Habitual en ejecutivos de Santiago Centro y Las Condes.
              </li>
              <li>
                <strong>Sobrecarga vocal en docentes:</strong> Si hablar sobre el ruido de la sala te deja la voz ronca al final del día, revisa la terapia para <Link href="/voz-online/terapia-vocal-docentes-profesores" className="text-sky-600 font-bold border-b border-sky-300">profesionales de la educación</Link>.
              </li>
              <li>
                <strong>Nódulos y problemas de resonancia:</strong> Terapia vocal conservadora cuando tu otorrino ya hizo el diagnóstico y la indicó.
              </li>
            </ul>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-sky-100 bg-sky-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
