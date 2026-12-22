import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata } from "@/lib/seo";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";

export const metadata = buildPageMetadata({
  path: "/voz-online/rehabilitacion-vocal-profesionales-voz",
  title: "Rehabilitación de la voz en profesionales online",
  description:
    "Rehabilitación de la voz en profesionales: cantantes, locutores, actores y profesores. Terapia vocal online en Chile, por videollamada.",
  keywords: [
    "rehabilitación vocal",
    "rehabilitacion de la voz en profesionales",
    "impostar voz",
    "impostar la voz",
    "fonoaudióloga especialista en voz",
    "voz profesionales online",
    "terapia voz cantantes",
  ],
});

const faqItems = [
  {
    question: "¿Qué profesionales deberían hacer rehabilitación vocal?",
    answer:
      "Cantantes, actores, locutores, profesores, abogados, vendedores y cualquier persona cuyo trabajo exija uso vocal prolongado o de alto rendimiento.",
  },
  {
    question: "¿La rehabilitación vocal online sirve para artistas?",
    answer:
      "Sí. Se adaptan ejercicios de calentamiento, técnica y recuperación post-show, con seguimiento acústico por videollamada.",
  },
  {
    question: "¿Cuánto dura un programa para profesionales de la voz?",
    answer:
      "Varía según el diagnóstico, la carga vocal de tu trabajo y la práctica entre sesiones. Después de la evaluación se define un plan y se revisa según cómo avanza.",
  },
  {
    question: "¿Qué incluye la rehabilitación de la voz en profesionales?",
    answer:
      "Evaluación vocal, ejercicios de respiración y apoyo, técnica de proyección, higiene vocal, calentamiento y enfriamiento vocal, y adaptación a demandas específicas del trabajo.",
  },
  {
    question: "¿Puedo seguir trabajando durante la rehabilitación vocal?",
    answer:
      "Depende de la lesión. En muchos casos se modifica la carga vocal mientras se entrena, evitando reposo absoluto salvo indicación médica estricta.",
  },
  {
    question: "¿Qué es impostar la voz?",
    answer:
      "En esta página, impostar la voz es forzar un tono que no es el tuyo, por ejemplo un grave artificial. En profesionales ese hábito cansa las cuerdas. La rehabilitación entrena proyección y técnica sin esa tensión.",
  },
];

export default function RehabilitacionVocalProfesionalesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Rehabilitación de la voz en profesionales",
    description:
      "Rehabilitación de la voz en profesionales: cantantes, locutores, actores y profesores. Terapia vocal online en Chile, por videollamada.",
    provider: { "@id": MEDICAL_BUSINESS_ID },
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
    dateModified: "2026-10-29",
  };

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
            { label: "Voz Profesional" },
          ]}
        />

        <article className="prose prose-indigo lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-indigo-950 mb-6">
              Rehabilitación de la voz en profesionales
            </h1>
            <div className="not-prose mx-auto mb-6 max-w-3xl rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-5 text-left">
              <p className="text-lg font-semibold text-indigo-950">
                <strong>Respuesta rápida:</strong> La rehabilitación de la voz
                en profesionales es terapia vocal online para quien la usa como
                herramienta de trabajo: cantantes, locutores, actores y
                profesores. Busca recuperar resistencia y proyección. Impostar
                la voz —forzar un tono que no es el tuyo, por ejemplo un grave
                artificial— cansa las cuerdas; el trabajo es técnica sin esa
                tensión.
              </p>
            </div>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Como cantante, actor, animador u orador recurrente, tu instrumento vocal es el centro de tu sustento. Si aparecen quiebres, notas que se escapan o cansancio después de cada función, conviene revisar qué está pasando. Si dura más de dos semanas, parte por un otorrinolaringólogo.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-indigo-800">
              <strong>Dato:</strong> Una revisión de estudios que cita la ASHA estima que, en promedio, un 46% de los cantantes presenta un trastorno de la voz.
              <cite className="mt-1 block text-xs text-indigo-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-indigo-900"
                >
                  ASHA — Voice Disorders
                </a>
                {" "}(en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-indigo-50 p-8 rounded-2xl border border-indigo-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-indigo-900 mt-0 mb-4">
                Terapia ajustada a cómo usas la voz
              </h2>
              <p className="text-indigo-800 mb-6 text-left">
                El dolor o la inestabilidad de la voz pueden venir de la sobrecarga, de la técnica o de una lesión, por eso importa el diagnóstico. En la terapia trabajamos respiración, resonancia, proyección y recuperación después del uso intenso. Los objetivos se definen contigo según tu trabajo y se revisan durante el proceso.
              </p>
              <WhatsAppCTA
                message="Hola, uso la voz para trabajar y quiero consultar por terapia vocal online."
                className="bg-indigo-600 hover:bg-indigo-700 ring-indigo-300 w-full sm:w-auto"
              >
                Consultar por mi voz profesional
              </WhatsAppCTA>
              <p className="text-xs mt-3 text-indigo-700 font-bold opacity-80">
                Atención confidencial, como en toda consulta de salud.
              </p>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-indigo-900 border-b pb-2">
              Motivos de consulta frecuentes en profesionales
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Pérdida de agudos:</strong> Antes llegabas a esa nota con holgura y hoy la voz se quiebra, sale con aire o duele.
              </li>
              <li>
                <strong>Cansancio en grabaciones largas:</strong> Creadores de contenido y podcasters que terminan sin voz después de varias horas seguidas.
              </li>
              <li>
                <strong>Voz impostada:</strong> Locutores que fuerzan un tono grave que no es el suyo y terminan con la voz cansada.
              </li>
            </ul>
          </section>

          <p>
            Si la voz se cansa al final del día, revisa{" "}
            <Link href="/voz-online/fatiga-vocal-tratamiento-online" className="font-semibold text-indigo-700">
              fatiga vocal
            </Link>
            . Si hay callos en las cuerdas,{" "}
            <Link href="/voz-online/nodulos-vocales-tratamiento-online" className="font-semibold text-indigo-700">
              nódulos vocales
            </Link>
            . Los hábitos diarios están en{" "}
            <Link href="/voz-online/higiene-vocal-cuidado-voz" className="font-semibold text-indigo-700">
              higiene vocal
            </Link>{" "}
            y el caso de la sala de clases en{" "}
            <Link href="/voz-online/terapia-vocal-docentes-profesores" className="font-semibold text-indigo-700">
              terapia vocal para docentes
            </Link>
            . El primer paso sigue siendo la{" "}
            <Link href="/voz-online/evaluacion-vocal-online" className="font-semibold text-indigo-700">
              evaluación vocal online
            </Link>
            . Si el otorrino habló de un pólipo, la terapia de apoyo está en{" "}
            <Link href="/voz-online/polipos-en-las-cuerdas-vocales" className="font-semibold text-indigo-700">
              pólipos en las cuerdas vocales
            </Link>
            . El conjunto de la atención está en la{" "}
            <Link href="/voz-online/fonoaudiologa-de-voz-online" className="font-semibold text-indigo-700">
              terapia de voz online
            </Link>
            .
          </p>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
