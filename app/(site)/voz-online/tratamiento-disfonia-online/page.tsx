import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/voz-online/tratamiento-disfonia-online",
  title: "Tratamiento disfonía online Chile | ¿Ronquera persistente?",
  description:
    "Tratamiento de disfonía online para todo Chile: voz ronca, áspera o tensa que persiste. Rehabilitación vocal 100% por videollamada. Agenda evaluación hoy.",
  keywords: [
    "tratamiento disfonía online",
    "disfonía tratamiento",
    "voz ronca tratamiento",
    "rehabilitación vocal online Chile",
    "fonoaudióloga voz online",
  ],
});

const faqItems = [
  {
    question: "¿Qué es la disfonía?",
    answer:
      "Es cualquier alteración de la calidad vocal: ronquera, voz tensa, soplada o afonía parcial. Puede ser funcional (por mal uso) u orgánica (nódulos, edema, parálisis cordal).",
  },
  {
    question: "¿Cuánto dura el tratamiento de disfonía online?",
    answer:
      "Depende del tipo y antigüedad del cuadro. Después de la evaluación se define un plan y se revisa según cómo avanza. Si hay una lesión en las cuerdas, se coordina con el otorrino.",
  },
  {
    question: "¿Cuándo debo consultar por disfonía?",
    answer:
      "Si la ronquera o el cambio de voz dura más de dos semanas sin resfriado, empeora o duele al hablar, consulta a un médico u otorrinolaringólogo. Si aparece dificultad para respirar o pierdes la voz de golpe, no esperes. La terapia de voz acompaña ese diagnóstico.",
  },
];

export default function TratamientoDisfoniaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Tratamiento de Disfonía Online",
    medicalSpecialty: "https://schema.org/SpeechPathology",
    about: {
      "@type": "MedicalCondition",
      name: "Disfonía",
      alternateName: "Trastorno de la Voz",
      description:
        "Alteración de la calidad de la voz que puede manifestarse como ronquera, voz soplada, voz tensa o pérdida parcial/total de la voz.",
    },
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
            { label: "Tratamiento Disfonía" },
          ]}
        />

        <article className="prose prose-rose lg:prose-lg max-w-none">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-rose-950 mb-6">
              Tratamiento de disfonía online
            </h1>
            <div className="not-prose mx-auto mb-6 max-w-3xl rounded-2xl border-2 border-rose-200 bg-rose-50 p-5 text-left">
              <p className="text-lg font-semibold text-rose-950" data-speakable>
                <strong>Respuesta rápida:</strong> El tratamiento de disfonía
                es rehabilitación vocal por videollamada para adultos en todo
                Chile, cuando la voz está ronca, áspera o tensa. Si la ronquera
                persiste más de dos semanas sin resfriado, conviene evaluar. Si
                puede haber una lesión, el otorrino mira las cuerdas y la
                terapia acompaña ese diagnóstico.
              </p>
            </div>
            <p className="lead font-medium text-gray-700 max-w-3xl mx-auto">
              Si llevas semanas con la voz áspera o &quot;rasposa&quot;, conviene averiguar la causa. La disfonía es un síntoma: puede venir de cómo usas la voz o de una lesión en las cuerdas, y eso se aclara con un examen médico.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-rose-800">
              <strong>Dato:</strong> La ASHA indica que toda persona con un trastorno de la voz debe ser examinada por un médico.
              <cite className="mt-1 block text-xs text-rose-700 not-italic">
                Fuente:{" "}
                <a
                  href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-rose-900"
                >
                  American Speech-Language-Hearing Association (ASHA)
                </a>
                , Voice Disorders (en inglés).
              </cite>
            </p>
          </header>

          <section className="my-10">
            <div className="bg-rose-50 p-8 rounded-2xl border border-rose-200 shadow-sm text-center">
              <h2 className="text-2xl font-bold text-rose-900 mt-0 mb-4">
                Si la ronquera no se pasa sola
              </h2>
              <p className="text-rose-800 mb-6 text-left">
                Primero, el otorrinolaringólogo examina la laringe y descarta una lesión que necesite otro tratamiento. Después, la rehabilitación vocal busca que hables con menos esfuerzo, que la voz se canse menos y que sepas cuidarla en el día a día. El avance depende de la causa y de la práctica, y se revisa en cada sesión.
              </p>
              <WhatsAppCTA
                message="Hola, tengo disfonía hace semanas y quiero consultar por rehabilitación online."
                className="bg-rose-600 hover:bg-rose-700 ring-rose-300 w-full sm:w-auto"
              >
                Consultar por mi disfonía
              </WhatsAppCTA>
              <p className="text-xs mt-3 text-rose-700 font-bold opacity-80">
                Coordinamos la primera sesión por WhatsApp.
              </p>
            </div>
          </section>

          <section className="my-12">
            <h2 className="text-2xl font-bold mt-8 text-rose-900 border-b pb-2">
              Tipos de disfonía que se trabajan online
            </h2>
            <ul className="space-y-4 mt-4 text-gray-800">
              <li>
                <strong>Disfonía funcional:</strong> Has hablado mucho tiempo, con fuerza o sin técnica, y ahora la voz suena opaca o &quot;rota&quot;. La terapia trabaja justamente esa forma de usar la voz.
              </li>
              <li>
                <strong>Disfonía orgánica:</strong> Tienes <Link href="/voz-online/nodulos-vocales-tratamiento-online" className="text-rose-600 font-bold border-b border-rose-300">nódulos vocales</Link>, <Link href="/voz-online/polipos-en-las-cuerdas-vocales" className="text-rose-600 font-bold border-b border-rose-300">pólipos</Link> o parálisis, y ya tienes un informe del otorrino. La terapia acompaña esa indicación: no la reemplaza.
              </li>
              <li>
                <strong>Disfonía por tensión muscular (DTM):</strong> Los músculos del cuello y la laringe se aprietan al hablar. Puede haber dolor o sensación de garganta apretada.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-12 text-rose-900">
              Cómo son las sesiones
            </h2>
            <p>
              Las sesiones son por videollamada. Avanzamos paso a paso con ejercicios de técnica vocal, desde la relajación de la laringe hasta el trabajo de resonancia. Te guío y te corrijo en el momento, por lo que veo y escucho.
            </p>
          </section>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-rose-100 bg-rose-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
