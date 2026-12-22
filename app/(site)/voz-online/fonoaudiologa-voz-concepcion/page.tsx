import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { buildVoiceCityServiceJsonLd } from "@/lib/local-business-schema";
import { GeoFAQ } from "@/app/_components/GeoFAQ";

const faqItems = [
  {
    question: "¿Puedo hacer terapia vocal online si vivo en Concepción?",
    answer:
      "Sí. Atendemos al Gran Concepción y región del Biobío por videollamada, sin cruzar puentes ni perder horas en traslados.",
  },
  {
    question: "¿Qué problemas de voz se tratan online desde Concepción?",
    answer:
      "Disfonía, fatiga vocal, nódulos en fase conservadora, higiene vocal y programas para docentes y profesionales de la voz.",
  },
];

export const metadata = buildPageMetadata({
  path: "/voz-online/fonoaudiologa-voz-concepcion",
  title: "Fonoaudióloga de voz online en Concepción",
  description:
    "Terapia de voz por videollamada para Concepción y el Biobío: disfonía, fatiga vocal y nódulos con diagnóstico médico. Agenda por WhatsApp.",
});

export default function FonoaudiologaVozConcepcionPage() {
  const jsonLd = buildVoiceCityServiceJsonLd({
    path: "/voz-online/fonoaudiologa-voz-concepcion",
    city: "Concepción",
    region: "Biobío",
    description:
      "Evaluación y rehabilitación fonoaudiológica de la voz vía telemedicina para residentes de Concepción y región del Biobío.",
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
            { label: "Concepción" },
          ]}
        />

        <article className="prose prose-blue lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-blue-950 mb-6">
              Fonoaudióloga de Voz para Concepción: terapia online desde tu casa
            </h1>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Si vives en <strong>Concepción o el Gran Concepción</strong> y los traslados te dificultan sostener una terapia de voz, puedes hacerla por videollamada. Si la ronquera lleva más de dos semanas, primero corresponde una evaluación médica, idealmente con otorrinolaringólogo.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-blue-800">
              <strong>Dato:</strong> La ASHA exige que la atención fonoaudiológica a distancia sea segura, efectiva y de calidad equivalente a la presencial.
              <cite className="mt-1 block text-xs text-blue-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/professional-issues/telepractice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-900"
                >
                  ASHA — Telepractice
                </a>
                {" "}(en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-blue-50 p-8 rounded-2xl border border-blue-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-blue-900 mt-0 mb-4">
                Terapia de voz por videollamada, desde tu casa
              </h2>
              <p className="text-blue-800 mb-6 text-left">
                En las sesiones trabajamos en directo respiración, resonancia y proyección, con ejercicios que puedes repetir en casa. Si hace falta examinar la laringe, ese control es presencial con el otorrino, y la terapia se ajusta a lo que indique.
              </p>
              <WhatsAppCTA
                message="Hola, vivo en Concepción y necesito terapia vocal online."
                className="bg-blue-600 hover:bg-blue-700 ring-blue-300 w-full sm:w-auto"
              >
                Consultar desde Concepción
              </WhatsAppCTA>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-blue-900 border-b pb-2">
              ¿Cuándo te puede servir la terapia online?
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Si haces clases:</strong> Para <Link href="/voz-online/terapia-vocal-docentes-profesores" className="text-blue-600 font-bold border-b border-blue-300">educadores</Link> de Talcahuano o Pedro de Valdivia que terminan la jornada con la voz cansada y prefieren conectarse desde su casa.
              </li>
              <li>
                <strong>Si el clima complica los traslados:</strong> En días de lluvia o viento puedes tener tu sesión sin salir de casa.
              </li>
              <li>
                <strong>Observación por video:</strong> frente a la cámara te enseño paso a paso la resonancia adecuada y corrijo en el momento.
              </li>
            </ul>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-blue-100 bg-blue-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
