import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata } from "@/lib/seo";

const TITLE = "Parálisis cordal: rehabilitación online en español";
const DESCRIPTION =
  "Parálisis o paresia de cuerda vocal, de un lado o de los dos. Rehabilitación online en español, después del diagnóstico del otorrino.";

export const metadata = buildPageMetadata({
  path: "/voz-online/paralisis-cordal-rehabilitacion-online",
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "parálisis cuerda vocal",
    "paresia de cuerda vocal",
    "parálisis cordal",
    "rehabilitación vocal online",
    "parálisis cordal online en español",
    "fonoaudióloga especialista en voz",
  ],
});

const faqItems = [
  {
    question: "¿Qué es la parálisis de cuerda vocal?",
    answer:
      "Es la inmovilidad parcial o total de una o ambas cuerdas vocales, lo que produce voz soplada, débil o afonía, y a veces dificultad para tragar.",
  },
  {
    question: "¿Se puede rehabilitar la parálisis cordal online?",
    answer:
      "Sí en muchos casos unilaterales, con ejercicios de compensación, respiración y técnica vocal. Se coordina con el otorrinolaringólogo según el grado de cierre glótico.",
  },
  {
    question: "¿Cuánto demora recuperar la voz tras parálisis?",
    answer:
      "Depende de la causa y de cómo evoluciona el nervio, por eso no hay un plazo que se pueda asegurar. El otorrino controla la movilidad de la cuerda y define si hace falta otro tratamiento, como una inyección o una cirugía.",
  },
  {
    question: "¿Qué ejercicios se hacen para parálisis cordal?",
    answer:
      "Empujes laríngeos controlados, fonación en tubos de resonancia, ejercicios de flujo y esfuerzo vocal (LSVT, VFE), y técnicas de voz confidencial para mejorar el cierre glótico.",
  },
  {
    question: "¿La parálisis de cuerda vocal se cura?",
    answer:
      "Depende de la causa. En algunos casos el nervio se recupera en parte o por completo, y en otros la parálisis queda. El otorrino es quien controla esa evolución. La terapia vocal trabaja la voz con la movilidad que hay, sin prometer que el nervio vuelva a moverse.",
  },
];

export default function ParalisisCordalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    dateModified: "2026-12-22",
    name: TITLE,
    medicalSpecialty: "https://schema.org/SpeechPathology",
    about: {
      "@type": "MedicalCondition",
      name: "Parálisis de Cuerda Vocal",
      alternateName: "Parálisis Cordal",
      description:
        "Inmovilidad de una o ambas cuerdas vocales que afecta la calidad de la voz, la deglución y, en algunos casos, la respiración.",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Voz Online", href: "/voz-online/fonoaudiologa-de-voz-online" },
            { label: "Parálisis Cordal" },
          ]}
        />

        <article className="prose prose-slate lg:prose-lg max-w-none">
          <h1 className="text-4xl font-extrabold text-slate-950">{TITLE}</h1>
          <p className="lead font-medium text-gray-700" data-speakable>
            La parálisis de cuerda vocal ocurre cuando una (unilateral) o ambas
            (bilateral) cuerdas vocales no se mueven correctamente. Esto
            produce una voz soplada, débil, con escasa proyección y, en
            algunos casos, dificultad para tragar. <strong>La rehabilitación
            fonoaudiológica</strong> trabaja la voz con la movilidad que hay,
            después del diagnóstico del otorrino. Si tienes dificultad para
            respirar o te atoras al tragar, consulta a un médico cuanto antes.
          </p>
          <section>
            <h2 className="text-2xl font-bold mt-8 text-slate-900">
              Qué es la parálisis o la paresia de una cuerda vocal
            </h2>
            <p>
              La parálisis de una cuerda vocal es cuando esa cuerda no se mueve.
              La paresia de cuerda vocal es cuando se mueve, pero con menos
              fuerza. Puede ser de un solo lado —la cuerda vocal derecha o la
              izquierda— o de las dos. Si las cuerdas vocales quedan
              paralizadas, la voz puede salir soplada o débil. Tu otorrino es
              quien diagnostica la parálisis o la paresia, al mirar la laringe.
              Después de ese diagnóstico, la fonoaudióloga trabaja la voz que te
              queda: el aire, el cierre al hablar y el cuidado vocal. La terapia
              no reemplaza al otorrino ni promete que el nervio vuelva a
              moverse.
            </p>
          </section>
          <p className="not-prose mb-6">
            <Link
              href="/voz-online/fonoaudiologa-de-voz-online"
              className="font-medium text-slate-600 underline hover:text-slate-800"
            >
              terapia de voz online para adultos
            </Link>
          </p>
          <p className="not-prose my-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-900">
            <strong>Dato:</strong> La ASHA incluye la parálisis de las cuerdas
            vocales entre las causas neurológicas de los trastornos de la voz e
            indica que toda persona con un trastorno de la voz debe ser
            examinada por un médico.
            <cite className="mt-1 block text-xs text-slate-700 not-italic">
              Fuente:{" "}
              <a
                href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-900"
              >
                ASHA — Voice Disorders
              </a>{" "}
              (en inglés).
            </cite>
          </p>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-slate-900">
              Causas frecuentes
            </h2>
            <ul>
              <li>
                <strong>Post-quirúrgica:</strong> Cirugía de tiroides, cervical,
                cardíaca o torácica que afecta el nervio laríngeo recurrente.
              </li>
              <li>
                <strong>Viral:</strong> Infecciones que inflaman el nervio
                vago o laríngeo.
              </li>
              <li>
                <strong>Neurológica:</strong> Accidentes cerebrovasculares,
                enfermedades degenerativas.
              </li>
              <li>
                <strong>Idiopática:</strong> Sin una causa que se logre
                identificar.
              </li>
              <li>
                <strong>Intubación prolongada:</strong> Tras cirugías o
                hospitalización en UCI.
              </li>
            </ul>
          </section>

          <div className="bg-slate-100 p-6 rounded-xl my-8 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mt-0">
              ¿Cómo funciona la rehabilitación online?
            </h3>
            <p className="text-slate-700">
              La terapia vocal para parálisis cordal busca mejorar el cierre
              glótico a través de ejercicios específicos: empujes laríngeos
              controlados, fonación en tubos de resonancia, ejercicios de
              flujo/esfuerzo vocal (LSVT, VFE) y técnicas de voz confidencial.
              Se puede hacer por videollamada porque el trabajo es
              principalmente vocal y respiratorio. Te guío en tiempo real
              y ajusto los ejercicios según tu respuesta.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-slate-900">
              ¿La parálisis cordal se recupera?
            </h2>
            <p>
              Depende de la causa. En algunos casos el nervio se recupera en
              parte o por completo, y en otros la parálisis queda. No hay un
              plazo que se pueda asegurar: <strong>el otorrino controla esa
              evolución</strong>. Mientras tanto, la terapia vocal trabaja la
              voz con la movilidad disponible. Si la parálisis es permanente,
              el objetivo es aprender a compensar para hablar con menos
              esfuerzo.
            </p>
          </section>

          <p>
            Siempre coordinamos con tu otorrinolaringólogo o cirujano tratante
            para alinear el plan de rehabilitación. Solicita primero una{" "}
            <Link
              href="/voz-online/evaluacion-vocal-online"
              className="font-semibold text-slate-600"
            >
              evaluación vocal online
            </Link>{" "}
            para establecer tu línea base.
          </p>

          <p>
            La misma videollamada sirve si te conectas desde otro país. El
            horario se coordina a tu zona horaria. Si estás en Miami, entra por{" "}
            <Link href="/voz-online/miami" className="font-semibold text-slate-700">
              fonoaudióloga en español en Miami
            </Link>
            . La guía general está en{" "}
            <Link
              href="/voz-online/terapia-de-voz-desde-otro-pais"
              className="font-semibold text-slate-700"
            >
              terapia de voz desde otro país
            </Link>
            .
          </p>

          <p>
            Si además hay ronquera persistente, revisa{" "}
            <Link href="/voz-online/voz-ronca-causas-tratamiento" className="font-semibold text-slate-700">
              voz ronca
            </Link>
            .
          </p>

          <GeoFAQ
            items={faqItems}
            includeJsonLd={false}
            className="not-prose my-12 rounded-2xl border border-slate-200 bg-slate-50/40 p-8"
          />

          <div className="mt-12 flex justify-center">
            <WhatsAppCTA
              message="Hola, tengo parálisis de cuerda vocal y busco rehabilitación online"
              className="bg-slate-700 hover:bg-slate-800 ring-slate-400"
            >
              Rehabilitar mi Voz Online
            </WhatsAppCTA>
          </div>
        </article>
      </main>
    </>
  );
}
