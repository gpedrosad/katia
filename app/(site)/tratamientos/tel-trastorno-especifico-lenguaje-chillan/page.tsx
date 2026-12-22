import Link from "next/link";
import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { StickyWhatsApp } from "@/app/_components/StickyWhatsApp";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL, whatsappUrl } from "@/lib/site";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";

const PAGE_PATH = "/tratamientos/tel-trastorno-especifico-lenguaje-chillan";
const WHATSAPP_LINK = whatsappUrl("Hola, necesito evaluación o tratamiento por TEL en Chillán");

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "Tratamiento del TEL en Chillán | Cómo es la terapia",
  description:
    "Tratamiento del TEL en Chillán: cómo es la terapia, qué puedes esperar y cómo se diagnostica. Presencial, con informe para el colegio. Agenda por WhatsApp.",
  keywords: [
    "tratamiento del TEL en Chillán",
    "tratamiento TEL Chillán",
    "TEL y TDL Chillán",
    "trastorno específico del lenguaje",
    "trastorno del desarrollo del lenguaje",
    "TDL",
    "tel diagnostico",
    "evaluación TEL",
    "TEL niños Chillán",
    "terapia de lenguaje TEL",
    "escuela de lenguaje",
    "fonoaudióloga TEL Chillán",
  ],
});

const telTypes = [
  {
    type: "TEL Expresivo",
    description: "Dificultad principalmente para expresarse",
    signs: [
      "Vocabulario limitado para su edad",
      "Oraciones cortas o mal estructuradas",
      "Dificultad para contar experiencias",
      "Comprensión relativamente mejor que expresión",
    ],
  },
  {
    type: "TEL Mixto",
    description: "Dificultad tanto para expresarse como para comprender",
    signs: [
      "Problemas de vocabulario y comprensión",
      "Dificultad para seguir instrucciones complejas",
      "Respuestas inapropiadas a preguntas",
      "Mayor impacto en el aprendizaje escolar",
    ],
  },
];

const workAreas = [
  {
    icon: "🔍",
    title: "Evaluación exhaustiva",
    description:
      "Identificamos el perfil específico del niño: qué áreas están más afectadas y cuáles son sus fortalezas.",
  },
  {
    icon: "📚",
    title: "Trabajo en vocabulario",
    description:
      "Ampliamos su vocabulario con estrategias específicas y múltiples exposiciones a nuevas palabras.",
  },
  {
    icon: "🗣️",
    title: "Estructura del lenguaje",
    description:
      "Enseñamos a construir oraciones más complejas y a organizar ideas para expresarse mejor.",
  },
  {
    icon: "👂",
    title: "Comprensión",
    description:
      "Trabajamos la comprensión de instrucciones, textos y conceptos abstractos.",
  },
  {
    icon: "🏫",
    title: "Apoyo escolar",
    description:
      "Coordinamos con el colegio y damos orientaciones para que los profesores apoyen al niño.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Trabajo familiar",
    description:
      "Te enseñamos estrategias para estimular el lenguaje en la vida diaria de tu hijo.",
  },
];

const signalsByAge = [
  { age: "2-3 años", concern: "Pocas palabras y dificultad para unir dos términos con sentido." },
  { age: "3-4 años", concern: "Frases cortas, errores gramaticales frecuentes («yo dido»)." },
  { age: "4-5 años", concern: "No relata experiencias; vocabulario claramente por debajo de pares." },
  { age: "5-6 años", concern: "Le cuesta seguir instrucciones verbales en el jardín o colegio." },
  { age: "6+ años", concern: "Problemas persistentes en lectura inicial y redacción oral." },
];

const benefits = [
  { icon: "📊", title: "Diagnóstico diferencial", description: "Usamos baterías clínicas para distinguir TEL de otros cuadros y orientar el colegio." },
  { icon: "🧩", title: "Intervención integral", description: "Trabajamos fonología, morfosintaxis y pragmática según el perfil del niño." },
  { icon: "🏫", title: "Apoyo escolar", description: "Informes útiles para PIE y coordinación con educadoras de párvulos o básica." },
  { icon: "👨‍👩‍👧", title: "Guía familiar", description: "Estrategias concretas para reforzar el lenguaje en rutinas diarias." },
];

const faqs = [
  {
    q: "¿Cómo es el tratamiento del TEL en Chillán?",
    a: "Es terapia fonoaudiológica presencial. Empieza con una evaluación y sigue con un plan de lenguaje (fonología, morfosintaxis y pragmática), guía para la familia e informe para el colegio si lo necesitas.",
  },
  {
    q: "¿Qué puedes esperar de la terapia del TEL?",
    a: "Avances en comunicación, comprensión y rendimiento escolar cuando la intervención es temprana y sostenida. El proceso suele ser prolongado: en general de 1 a 3 años, con 1 o 2 sesiones por semana, según la severidad.",
  },
  {
    q: "¿Cómo se diagnostica el TEL?",
    a: "Con evaluación fonoaudiológica: entrevista, observación y pruebas según la edad, como TEPROSIF-R, TECAL o STSG. Se considera TEL cuando hay dificultades persistentes de lenguaje sin otra causa evidente y con inteligencia conservada.",
  },
  {
    q: "¿La terapia particular es una escuela de lenguaje?",
    a: "No. La terapia particular es atención en consulta. Una escuela de lenguaje es un establecimiento educacional. El informe de la evaluación puede servir para postular a una escuela de lenguaje o para el PIE.",
  },
  {
    q: "¿Sirve el informe para el colegio?",
    a: "Sí. Elaboramos informes fonoaudiológicos que pueden aportar al proceso PIE o a las adaptaciones curriculares que requiera el niño.",
  },
  {
    q: "¿El TEL afecta la inteligencia?",
    a: "No. El TEL afecta específicamente el lenguaje, no la inteligencia general. De hecho, para diagnosticar TEL se requiere que el niño tenga inteligencia normal. Sin embargo, las dificultades de lenguaje pueden impactar el rendimiento académico.",
  },
  {
    q: "¿Cómo se diferencia el TEL del retraso del lenguaje?",
    a: "El retraso del lenguaje es temporal: el niño va más lento pero eventualmente alcanza a sus pares. El TEL (hoy también llamado TDL) es un trastorno persistente que requiere intervención especializada. Una evaluación profesional puede diferenciar entre ambos.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PAGE_PATH}#service`,
  name: "Tratamiento TEL (Trastorno Específico del Lenguaje)",
  description:
    "Tratamiento fonoaudiológico presencial del TEL en Chillán: evaluación, terapia de lenguaje e informe para el colegio.",
  dateModified: "2026-10-15",
  provider: { "@id": MEDICAL_BUSINESS_ID },
  areaServed: { "@type": "City", name: "Chillán" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function TratamientoTELPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Tratamientos", href: "/fonoaudiologa-ninos-chillan" }, { label: "TEL" }]} />
            <span className="mb-4 mt-6 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">TEL / TDL</span>
            <h1 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">Tratamiento del TEL en Chillán</h1>
            <div className="mb-6 rounded-2xl border-2 border-purple-200 bg-white p-5 text-left">
              <p className="text-lg font-semibold text-gray-900">
                <strong>Respuesta rápida:</strong> El tratamiento del TEL en Chillán es terapia fonoaudiológica presencial. Empieza con una evaluación (según la edad, pruebas como TEPROSIF-R, TECAL o STSG) y sigue con un plan de lenguaje: fonología, morfosintaxis y pragmática, más guía para la casa e informe para el colegio si lo necesitas.
              </p>
            </div>
            <p data-speakable className="mb-6 text-xl text-gray-600">
              En consulta presencial en Chillán evaluamos, diagnosticamos y armamos el plan de terapia del TEL (también llamado TDL, trastorno del desarrollo del lenguaje) según cómo tu hijo comprende y se expresa, y según la realidad escolar chilena.
            </p>
            <WhatsAppCTA href={WHATSAPP_LINK} className="bg-purple-600 hover:bg-purple-700 ring-purple-300">Agendar evaluación TEL</WhatsAppCTA>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="mb-8 text-center text-lg text-gray-600">
              Los estudios que reúne la{" "}
              <a href="https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/" target="_blank" rel="noopener noreferrer" className="text-purple-600 underline">ASHA</a>{" "}
              sitúan el TEL (TDL) entre <strong>6,4% y 8,5% de los niños</strong>, según el país y la edad. Una evaluación oportuna evita atribuirlo solo a «flojera» o falta de atención.
            </p>
            <h2 className="mb-10 text-center text-3xl font-bold">Señales por edad</h2>
            <div className="space-y-4">
              {signalsByAge.map((s) => (
                <div key={s.age} className="flex gap-4 rounded-xl border border-purple-100 p-4">
                  <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100 text-sm font-bold text-purple-700">{s.age}</div>
                  <p className="text-gray-700">{s.concern}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">Cómo es la terapia del TEL (TDL)</h2>
            <p className="mb-6 text-lg text-gray-600">
              En consulta presencial en Chillán partimos por una evaluación completa (~60 minutos) para identificar el perfil expresivo o mixto del niño y definir objetivos claros junto a la familia y el colegio.
            </p>
            <div className="mb-8 space-y-4">
              {telTypes.map((type) => (
                <div
                  key={type.type}
                  className="rounded-2xl border border-purple-100 bg-purple-50/40 p-6"
                >
                  <h3 className="mb-1 text-xl font-semibold text-gray-900">
                    {type.type}
                  </h3>
                  <p className="mb-3 text-gray-600">{type.description}</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {type.signs.map((sign) => (
                      <li key={sign} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="mt-0.5 text-purple-600">•</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul className="space-y-4 text-gray-700">
              <li className="rounded-xl border border-purple-100 p-4">
                <strong>Evaluación.</strong> Entrevista, observación y pruebas según la edad (TEPROSIF-R, TECAL o STSG).
              </li>
              <li className="rounded-xl border border-purple-100 p-4">
                <strong>Plan de lenguaje.</strong> Fonología, morfosintaxis y pragmática, según el perfil de tu hijo.
              </li>
              <li className="rounded-xl border border-purple-100 p-4">
                <strong>Sesiones.</strong> En general 1 o 2 por semana. El proceso suele ser prolongado, de 1 a 3 años, según la severidad.
              </li>
              <li className="rounded-xl border border-purple-100 p-4">
                <strong>Casa y colegio.</strong> Estrategias para las rutinas diarias e informe útil para el PIE o para adaptaciones escolares.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-purple-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">Terapia particular y escuela de lenguaje</h2>
            <p className="text-lg text-gray-700">
              Esta página es de <strong>tratamiento fonoaudiológico particular en Chillán</strong>. Una escuela de lenguaje es un establecimiento educacional: para postular se pide un diagnóstico formal. En la consulta elaboramos el informe, también útil para el PIE. No es lo mismo que atenderse en una escuela de lenguaje.
            </p>
            <p className="mt-4 text-gray-700">
              Si no sabes si buscar escuela de lenguaje o consulta particular, la respuesta está en{" "}
              <Link href="/preguntas/escuela-de-lenguaje-o-fonoaudiologa" className="font-semibold text-purple-700 underline">
                escuela de lenguaje o fonoaudióloga
              </Link>
              . Si el colegio te pidió el documento, revisa el{" "}
              <Link href="/servicios/informe-fonoaudiologico-pie-chillan" className="font-semibold text-purple-700 underline">
                informe fonoaudiológico para PIE y escuelas de lenguaje
              </Link>
              . La definición breve está en el{" "}
              <Link href="/glosario/tel" className="font-semibold text-purple-700 underline">glosario de TEL</Link>
              . Si preguntas si el TEL se cura, la respuesta está en{" "}
              <Link href="/preguntas/el-tel-se-cura" className="font-semibold text-purple-700 underline">
                ¿el TEL se cura?
              </Link>
              . La diferencia con un retraso simple está en{" "}
              <Link href="/comparaciones/tel-vs-retraso-del-lenguaje" className="font-semibold text-purple-700 underline">
                TEL vs retraso del lenguaje
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-purple-50 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center text-gray-600">
            <p>
              Lee más en el <Link href="/glosario/tel" className="font-semibold text-purple-600 underline">glosario: qué es el TEL (TDL)</Link>, revisa{" "}
              <Link href="/preguntas/como-se-diagnostica-el-tel" className="font-semibold text-purple-600 underline">cómo se diagnostica el TEL</Link> y conoce la{" "}
              <Link href="/servicios/terapia-lenguaje-infantil" className="font-semibold text-purple-600 underline">terapia de lenguaje infantil</Link>. La{" "}
              <Link href="/servicios/evaluacion-fonoaudiologica" className="font-semibold text-purple-600 underline">evaluación fonoaudiológica</Link> es el primer paso.
            </p>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold">Cómo ayudamos a niños con TEL</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {workAreas.map((area) => (
                <div key={area.title} className="rounded-2xl bg-purple-50/40 p-6">
                  <div className="mb-3 text-3xl">{area.icon}</div>
                  <h3 className="mb-2 font-semibold text-gray-900">{area.title}</h3>
                  <p className="text-sm text-gray-600">{area.description}</p>
                </div>
              ))}
            </div>
            <h2 className="mb-10 mt-16 text-center text-3xl font-bold">Beneficios del tratamiento</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {benefits.map((b) => (
                <div key={b.title} className="flex gap-4 rounded-xl bg-gray-50 p-6">
                  <div className="text-2xl">{b.icon}</div>
                  <div><h3 className="font-semibold">{b.title}</h3><p className="text-sm text-gray-600">{b.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-purple-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center text-3xl font-bold">Preguntas frecuentes</h2>
            {faqs.map((f) => (
              <details key={f.q} className="group mb-4 rounded-2xl border bg-white p-6">
                <summary className="flex cursor-pointer justify-between font-semibold">{f.q}<span className="text-purple-500 group-open:rotate-180">▼</span></summary>
                <p className="mt-4 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">Recursos relacionados</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Link href="/servicios/terapia-lenguaje-infantil" className="rounded-xl border border-gray-200 p-4 text-center hover:border-purple-300 hover:bg-purple-50">
                <span className="text-2xl">💬</span>
                <p className="mt-2 font-medium">Terapia de lenguaje</p>
              </Link>
              <Link href="/servicios/evaluacion-fonoaudiologica" className="rounded-xl border border-gray-200 p-4 text-center hover:border-purple-300 hover:bg-purple-50">
                <span className="text-2xl">📋</span>
                <p className="mt-2 font-medium">Evaluación</p>
              </Link>
              <Link href="/glosario/tel" className="rounded-xl border border-gray-200 p-4 text-center hover:border-purple-300 hover:bg-purple-50">
                <span className="text-2xl">📖</span>
                <p className="mt-2 font-medium">Glosario TEL</p>
              </Link>
              <Link href="/sintomas/hijo-no-arma-frases-chillan" className="rounded-xl border border-gray-200 p-4 text-center hover:border-purple-300 hover:bg-purple-50">
                <span className="text-2xl">📝</span>
                <p className="mt-2 font-medium">No arma frases</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-gray-900 px-4 py-16 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold">¿Sospechas TEL en tu hijo?</h2>
          <WhatsAppCTA href={WHATSAPP_LINK} className="mt-6">Consultar por WhatsApp</WhatsAppCTA>
        </section>
      </main>
      <StickyWhatsApp href={WHATSAPP_LINK} />
    </>
  );
}
