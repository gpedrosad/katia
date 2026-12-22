import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/voz-online/nodulos-vocales-tratamiento-online",
  title: "Nódulos en las cuerdas vocales: terapia vocal online",
  description:
    "¿Te diagnosticaron nódulos? Respiración, técnica e higiene vocal por videollamada para adultos en Chile. La cirugía la indica el otorrino.",
  keywords: [
    "nódulos vocales",
    "nodulos cuerdas vocales",
    "tratamiento nódulos sin cirugía",
    "fonoaudióloga especialista en voz",
    "terapia vocal online Chile",
  ],
});

const faqItems = [
  {
    question: "¿Los nódulos vocales siempre requieren cirugía?",
    answer:
      "No siempre. En muchos casos se parte con terapia vocal, que puede ayudar a reducir los nódulos y a usar la voz con menos esfuerzo. La decisión de operar es del otorrinolaringólogo.",
  },
  {
    question: "¿Se pueden tratar nódulos vocales online?",
    answer:
      "Sí. La rehabilitación se basa en ejercicios de respiración, relajación laríngea y técnica vocal por videollamada, con seguimiento acústico y perceptivo.",
  },
  {
    question: "¿Por qué reaparecen los nódulos después de operarse?",
    answer:
      "Pueden reaparecer si se mantiene la forma de usar la voz que los produjo. Por eso, después de una cirugía, el otorrino puede indicar terapia vocal.",
  },
  {
    question: "¿Cuánto tiempo tarda en mejorar un nódulo vocal con terapia?",
    answer:
      "Depende del tamaño y cronicidad. No hay un plazo igual para todos: el plan se ajusta según cómo evoluciona la voz y los controles con el otorrino.",
  },
  {
    question: "¿Qué es mejor: operar o hacer terapia vocal?",
    answer:
      "Lo define tu otorrino después de examinar la laringe. En muchos casos se comienza con terapia vocal y se controla la evolución; la cirugía se evalúa si no hay respuesta o si el tipo de lesión lo requiere.",
  },
];

export default function NodulosVocalesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Nódulos Vocales - Tratamiento Online",
    medicalSpecialty: "https://schema.org/SpeechPathology",
    about: {
      "@type": "MedicalCondition",
      name: "Nódulos Vocales",
      alternateName: "Nódulos de cuerdas vocales",
      possibleTreatment: {
        "@type": "TherapeuticProcedure",
        name: "Terapia Vocal Conservadora",
      },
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
            { label: "Nódulos Vocales" },
          ]}
        />

        <article className="prose prose-amber lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-amber-950 mb-6">
              ¿Se pueden tratar los nódulos vocales sin cirugía?
            </h1>
            <div className="not-prose mx-auto mb-6 max-w-3xl rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 text-left">
              <p className="text-lg font-semibold text-amber-950">
                <strong>Respuesta rápida:</strong> No siempre hay que operar.
                En muchos casos se parte con terapia vocal: busca reducir el
                golpe entre las cuerdas y mejorar la calidad de la voz. La
                cirugía queda para cuando no hay respuesta o el otorrino la
                indica.
              </p>
            </div>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Recibir este diagnóstico asusta, especialmente si tu trabajo depende de tu voz. En muchos casos se comienza con <strong>terapia vocal</strong> antes de pensar en cirugía. Tu otorrino confirma el diagnóstico, decide el tratamiento y controla la evolución.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-amber-800">
              <strong>Dato:</strong> Los nódulos pueden aparecer por el golpe repetido de las cuerdas al usar la voz con esfuerzo. Su diagnóstico corresponde al otorrinolaringólogo.
              <cite className="mt-1 block text-xs text-amber-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-amber-900"
                >
                  ASHA — Voice Disorders
                </a>{" "}
                (en inglés).
              </cite>
            </p>
          </header>

          <div className="bg-amber-50 p-8 rounded-2xl my-10 border border-amber-200 shadow-sm text-center">
            <h2 className="text-2xl font-bold text-amber-900 mt-0 mb-4">
              Qué aporta la terapia vocal cuando hay nódulos
            </h2>
            <p className="text-amber-800 mb-6 text-left">
              Los nódulos son callosidades que se forman por el choque repetido de las cuerdas vocales. Si la forma de usar la voz no cambia, <strong>pueden reaparecer</strong>, incluso después de una cirugía. La terapia trabaja ese patrón: respiración, resonancia, volumen y hábitos. Se hace con el diagnóstico y los controles de tu otorrino.
            </p>
            <WhatsAppCTA
              message="Hola, tengo diagnóstico de nódulos vocales y quiero consultar por terapia online."
              className="bg-amber-600 hover:bg-amber-700 ring-amber-300 w-full sm:w-auto"
            >
              Consultar por Rehabilitación
            </WhatsAppCTA>
          </div>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-amber-900 border-b pb-2">
              Síntomas frecuentes
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 not-prose mt-6 mb-8">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl inline-block mb-2">🗣️</span>
                <p className="font-medium text-gray-800">Ronquera constante que no se quita con nada.</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl inline-block mb-2">🎈</span>
                <p className="font-medium text-gray-800">Sientes que no te alcanza el aire y hablas &quot;soplado&quot;.</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl inline-block mb-2">🔇</span>
                <p className="font-medium text-gray-800">Perdiste tus notas agudas (si cantas, se nota más).</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-xl inline-block mb-2">😮‍💨</span>
                <p className="font-medium text-gray-800">Necesitas raspar y carraspear la garganta todo el día.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-12 text-amber-900">
              ¿Cómo es la terapia de nódulos por videollamada?
            </h2>
            <p>
              En la sesión practicas respiración, apoyo y resonancia, y recibes corrección en el momento. El objetivo es que hables con menos esfuerzo y que las cuerdas se golpeen menos, tanto en la sesión como en tu día de trabajo.
            </p>
            <p className="mt-4">
              La evolución se revisa en cada sesión y con los controles del otorrino, que es quien vuelve a mirar las cuerdas.
            </p>
            <p className="mt-4">
              La ronquera que no se va está en{" "}
              <Link href="/voz-online/voz-ronca-causas-tratamiento" className="font-semibold text-amber-700">
                voz ronca
              </Link>
              . Los hábitos para cuidar la voz están en{" "}
              <Link href="/voz-online/higiene-vocal-cuidado-voz" className="font-semibold text-amber-700">
                higiene vocal
              </Link>
              . Si la voz se agota antes de la lesión, mira{" "}
              <Link href="/voz-online/fatiga-vocal-tratamiento-online" className="font-semibold text-amber-700">
                fatiga vocal
              </Link>
              . Para partir, pide una{" "}
              <Link href="/voz-online/evaluacion-vocal-online" className="font-semibold text-amber-700">
                evaluación vocal online
              </Link>
              . Si el diagnóstico es un pólipo, mira{" "}
              <Link href="/voz-online/polipos-en-las-cuerdas-vocales" className="font-semibold text-amber-700">
                pólipos en las cuerdas vocales
              </Link>
              : ahí la terapia es de apoyo y el otorrino define el camino.
              Si usas la voz en el escenario o al aire, sigue en{" "}
              <Link href="/voz-online/rehabilitacion-vocal-profesionales-voz" className="font-semibold text-amber-700">
                rehabilitación de la voz en profesionales
              </Link>
              . El conjunto de la atención está en la{" "}
              <Link href="/voz-online/fonoaudiologa-de-voz-online" className="font-semibold text-amber-700">
                terapia de voz online
              </Link>
              .
            </p>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-amber-100 bg-amber-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
