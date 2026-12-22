import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/voz-online/fatiga-vocal-tratamiento-online",
  title: "Fatiga vocal: ¿por qué se me cansa la voz?",
  description:
    "¿Por qué se te cansa la voz al hablar? La fatiga vocal se trabaja online en Chile: respiración, técnica y proyección, por videollamada.",
  keywords: [
    "fatiga vocal",
    "se me cansa la voz",
    "tratamiento fatiga vocal",
    "fonoaudióloga especialista en voz",
    "voz cansada tratamiento online",
  ],
});

const faqItems = [
  {
    question: "¿Qué es la fatiga vocal?",
    answer:
      "Es cansancio, debilidad o esfuerzo al hablar, sobre todo al final de la jornada. Suele deberse a uso vocal ineficiente y puede anticipar disfonía o lesiones en cuerdas vocales.",
  },
  {
    question: "¿La fatiga vocal se puede tratar online?",
    answer:
      "Sí. Por videollamada se trabaja respiración, resonancia e higiene vocal con adultos. En la evaluación se revisa si tu caso se puede llevar a distancia o si primero conviene un examen con el otorrino.",
  },
  {
    question: "¿La fatiga vocal siempre termina en nódulos?",
    answer:
      "No. El uso de la voz con esfuerzo sostenido puede contribuir a que aparezcan nódulos, pero no todas las personas con fatiga vocal los desarrollan. Si además hay ronquera por más de dos semanas, corresponde que un médico examine la laringe.",
  },
  {
    question: "¿Por qué se me cansa la voz al final del día?",
    answer:
      "Por tensión laríngea, respiración superficial, volumen inadecuado o mala higiene vocal. La terapia enseña técnicas de proyección y apoyo respiratorio que reducen el esfuerzo.",
  },
  {
    question: "¿Cuánto dura el tratamiento para fatiga vocal?",
    answer:
      "La duración depende de cada caso y de la severidad de los hábitos vocales. El plan se define en la evaluación inicial según tus necesidades específicas.",
  },
];

export default function FatigaVocalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: "2026-12-22",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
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
            { label: "Fatiga Vocal" },
          ]}
        />

        <article className="prose prose-orange lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-orange-950 mb-6">
              Voz cansada: ¿por qué se me cansa la voz?
            </h1>
            <div className="not-prose mx-auto mb-6 max-w-3xl rounded-2xl border-2 border-orange-200 bg-white p-5 text-left">
              <p className="text-lg font-semibold text-orange-950">
                <strong>Respuesta rápida:</strong> La voz cansada (fatiga vocal)
                es cansancio, debilidad o esfuerzo al hablar, sobre todo al
                final del día. Suele venir de un uso vocal ineficiente. El
                tratamiento online trabaja respiración, técnica y proyección
                sin tensión.
              </p>
            </div>
            <p
              className="lead font-medium text-gray-700 max-w-3xl mx-auto"
              data-speakable
            >
              Llegas al final del día con el cuello apretado y tienes que empujar el aire para que te escuchen. La fatiga vocal es <strong>una señal de que la voz se está usando con mucho esfuerzo</strong>. Si se repite, vale la pena consultar. Si hay dolor, dificultad para tragar o ronquera por más de dos semanas, parte por un médico u otorrino.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-orange-800">
              <strong>Dato:</strong> Los docentes tienen entre 2 y 3 veces más probabilidades que la población general de desarrollar un trastorno de la voz, según las estimaciones que reúne la ASHA.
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
                Hablar no debería doler
              </h2>
              <p className="text-orange-800 mb-6 text-left">
                Es como caminar todo el día con zapatos que no te quedan: se puede, pero cansa más de la cuenta. En las sesiones trabajamos respiración, resonancia y proyección para que hables con menos esfuerzo. Si el dolor persiste, primero corresponde que un médico examine tu garganta.
              </p>
              <WhatsAppCTA
                message="Hola, se me cansa mucho la voz diariamente y necesito ayuda via online."
                className="bg-orange-600 hover:bg-orange-700 ring-orange-300 w-full sm:w-auto"
              >
                Consultar por mi voz cansada
              </WhatsAppCTA>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-orange-900 border-b pb-2">
              Cómo se nota en tu rutina diaria
            </h2>
            <ul className="space-y-3 mt-4 text-gray-800">
              <li>
                <strong>Lunes vs Viernes:</strong> Tu voz suena completamente diferente el fin de semana por el nivel de desgaste.
              </li>
              <li>
                <strong>Esfuerzo extra:</strong> Sientes que debes &quot;empujar&quot; físicamente las palabras desde tu pecho para hablar en una reunión de zoom.
              </li>
              <li>
                <strong>Tensión extrema:</strong> Los masajes en el cuello y hombros no bastan para quitar la pesadez que sientes al final de tu jornada.
              </li>
              <li>
                <strong>Pérdida de volumen:</strong> Tu voz se &quot;esconde&quot; y ya nadie te logra escuchar en lugares con algo de ruido.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-12 text-orange-900">
              Cómo se trabaja por videollamada
            </h2>
            <p>
              La videollamada <strong>permite trabajar en el lugar donde usas la voz</strong>. Puedo ver cómo te sientas y respiras en tu escritorio, qué tensiones aparecen al hablar, y adaptar la técnica a esa situación.
            </p>
            <p className="mt-4">
              Practicamos respiración costo-diafragmática para que proyectes la voz con apoyo de aire y no apretando la garganta.
            </p>
            <p className="mt-4">
              Los hábitos de base están en{" "}
              <Link href="/voz-online/higiene-vocal-cuidado-voz" className="font-semibold text-orange-700">
                higiene vocal
              </Link>
              . Si ya hay lesión, revisa{" "}
              <Link href="/voz-online/nodulos-vocales-tratamiento-online" className="font-semibold text-orange-700">
                nódulos vocales
              </Link>
              . Si das clases,{" "}
              <Link href="/voz-online/terapia-vocal-docentes-profesores" className="font-semibold text-orange-700">
                terapia vocal para docentes
              </Link>
              . El punto de partida es la{" "}
              <Link href="/voz-online/evaluacion-vocal-online" className="font-semibold text-orange-700">
                evaluación vocal online
              </Link>
              . El formato de la videollamada está en{" "}
              <Link href="/voz-online/como-es-la-sesion-de-voz-online" className="font-semibold text-orange-700">
                cómo es la sesión de voz online
              </Link>
              . Si la ronquera ya es lo que más se nota, mira{" "}
              <Link href="/voz-online/voz-ronca-causas-tratamiento" className="font-semibold text-orange-700">
                voz ronca
              </Link>
              . El conjunto de la atención está en la{" "}
              <Link href="/voz-online/fonoaudiologa-de-voz-online" className="font-semibold text-orange-700">
                terapia de voz online
              </Link>
              .
            </p>
          </section>

          <GeoFAQ
            items={faqItems}
            includeJsonLd={false}
            className="not-prose my-12 rounded-2xl border border-orange-100 bg-orange-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
