import Link from "next/link";
import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { StickyWhatsApp } from "@/app/_components/StickyWhatsApp";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL, whatsappUrl } from "@/lib/site";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";

const PAGE_PATH = "/tratamientos/dislalia-infantil-chillan";
const WHATSAPP_LINK = whatsappUrl("Hola, busco ayuda con dislalia o pronunciación de mi hijo en Chillán");

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: "Dislalia infantil en Chillán: tratamiento de pronunciación",
  description:
    "Tratamiento de la dislalia infantil en Chillán: la r, la s y otros sonidos, con ejercicios y juego. Evaluación presencial y práctica guiada en casa.",
  keywords: ["dislalia infantil Chillán", "tratamiento dislalia Chillán", "terapia pronunciación niños Chillán", "rotacismo niños", "problemas articulación"],
});

const signalsByAge = [
  { age: "3 años", concern: "Omite consonantes al inicio («ato» por gato); puede ser esperable en parte." },
  { age: "4 años", concern: "Persisten sustituciones («tasa» por casa) que dificultan entenderlo." },
  { age: "5 años", concern: "No dice la «r» o distorsiona otros fonemas (como s o l) que sus pares ya dominan." },
  { age: "6 años", concern: "A los 5-6 años persisten errores que deberían estar superados y el colegio o la familia le piden repetir." },
  { age: "7+ años", concern: "Errores de articulación afectan lectura, ortografía o autoestima." },
];

const benefits = [
  { icon: "🔤", title: "Sonidos más claros", description: "Enseñamos posición de lengua y labios con espejo, juego y repetición guiada." },
  { icon: "🎮", title: "Terapia lúdica", description: "Sesiones con soplo, praxias y juegos para que el niño participe sin presión." },
  { icon: "🩺", title: "Revisión OFA", description: "Evaluamos lengua, labios, paladar y frenillo antes de asumir que es solo hábito." },
  { icon: "📈", title: "Automatización", description: "Llevamos cada sonido de sílabas aisladas hasta el habla espontánea en casa." },
];

const faqs = [
  { q: "¿Cómo es el tratamiento de la dislalia infantil?", a: "Parte con una evaluación presencial en Chillán para ver qué sonidos fallan. Después se enseña cada sonido con espejo, praxias y juego, y se practica en palabras, frases y conversación hasta que aparece en el habla espontánea." },
  { q: "¿Qué es la dislalia?", a: "Es la dificultad para articular uno o más fonemas: el niño omite, sustituye o distorsiona sonidos. Puede persistir más allá de la edad esperada sin intervención." },
  { q: "¿A qué edad debería decir bien la «r»?", a: "La «r» fuerte suele consolidarse entre 4 y 6 años. Si a los 5-6 años sigue muy alterada y afecta la inteligibilidad, conviene evaluar." },
  { q: "¿La dislalia se corrige con terapia?", a: "En la mayoría de los casos sí, con un plan fonoaudiológico ordenado y práctica en casa. El tiempo depende de cuántos sonidos están involucrados." },
  { q: "¿Puede ser el frenillo?", a: "A veces un frenillo corto limita la movilidad de la lengua. Lo revisamos en la evaluación y, si corresponde, coordinamos con el equipo médico." },
  { q: "¿Dónde se atiende la dislalia en Chillán?", a: "Atención presencial en Chillán. La evaluación dura aproximadamente 60 minutos e incluye informe con diagnóstico y plan de tratamiento. Se agenda por WhatsApp." },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PAGE_PATH}#service`,
  name: "Tratamiento de dislalia infantil",
  description: "Terapia fonoaudiológica para corrección de errores de articulación en niños en Chillán.",
  provider: { "@id": MEDICAL_BUSINESS_ID },
  areaServed: { "@type": "City", name: "Chillán" },
  dateModified: "2026-12-22",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function DislaliaInfantilPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Tratamientos", href: "/fonoaudiologa-ninos-chillan" }, { label: "Dislalia" }]} />
            <span className="mb-4 mt-6 inline-block rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-700">Pronunciación y articulación</span>
            <h1 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">Tratamiento de dislalia infantil en Chillán</h1>
            <div data-speakable className="mb-6 rounded-2xl border border-teal-200 bg-white p-5 text-lg text-gray-700">
              <p>
                <strong>Respuesta rápida:</strong> El tratamiento de la dislalia infantil en Chillán enseña el sonido que falta (por ejemplo la «r» o la «s»): posición de lengua y labios, praxias, juego y práctica hasta el habla espontánea. Es presencial y parte con una evaluación.
              </p>
            </div>
            <WhatsAppCTA href={WHATSAPP_LINK} className="bg-teal-600 hover:bg-teal-700 ring-teal-300">Agendar evaluación</WhatsAppCTA>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="mb-8 text-center text-lg text-gray-600">
              La{" "}
              <a href="https://www.asha.org/practice-portal/clinical-topics/articulation-and-phonology/" target="_blank" rel="noopener noreferrer" className="font-medium text-teal-600 underline">ASHA</a>{" "}
              describe tres errores al producir un sonido: omitirlo, cambiarlo por otro o distorsionarlo. En la evaluación se revisa cuál aparece, en qué sonidos y qué tanto se le entiende al niño.
            </p>
            <h2 className="mb-10 text-center text-3xl font-bold">Señales por edad</h2>
            <div className="space-y-4">
              {signalsByAge.map((s) => (
                <div key={s.age} className="flex gap-4 rounded-xl border border-teal-100 p-4 shadow-sm">
                  <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100 text-sm font-bold text-teal-700">{s.age}</div>
                  <p className="text-gray-700">{s.concern}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-teal-50 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center text-gray-600">
            <p className="text-lg">
              Si quieres saber qué es, revisa <Link href="/glosario/dislalia" className="font-semibold text-teal-600 underline">qué es la dislalia</Link>. Si buscas la atención general, mira la <Link href="/fonoaudiologa-ninos-chillan" className="font-semibold text-teal-600 underline">fonoaudiología infantil en Chillán</Link>. También: <Link href="/servicios/trastornos-del-habla" className="font-semibold text-teal-600 underline">trastornos del habla</Link> y{" "}
              <Link href="/servicios/evaluacion-fonoaudiologica" className="font-semibold text-teal-600 underline">evaluación fonoaudiológica</Link>. Para dudas de padres (la ese, sonidos que cambian, solo se entiende en casa): <Link href="/dislalia" className="font-semibold text-teal-600 underline">guías de dislalia</Link>. Si lo que se desordena es el patrón de los sonidos, y no un fonema aislado, el tratamiento está en <Link href="/tratamientos/trastorno-fonologico-chillan" className="font-semibold text-teal-600 underline">trastorno fonológico en Chillán</Link>. La diferencia con la lectura está en <Link href="/comparaciones/dislexia-vs-dislalia" className="font-semibold text-teal-600 underline">dislexia y dislalia</Link>.
            </p>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold">Beneficios del tratamiento</h2>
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

        <section className="bg-teal-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center text-3xl font-bold">Preguntas frecuentes</h2>
            {faqs.map((f) => (
              <details key={f.q} className="group mb-4 rounded-2xl border bg-white p-6">
                <summary className="flex cursor-pointer justify-between font-semibold">{f.q}<span className="text-teal-500 group-open:rotate-180">▼</span></summary>
                <p className="mt-4 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-gray-900 px-4 py-16 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold">¿Quieres mejorar su pronunciación?</h2>
          <WhatsAppCTA href={WHATSAPP_LINK}>Escribir por WhatsApp</WhatsAppCTA>
        </section>
      </main>
      <StickyWhatsApp href={WHATSAPP_LINK} />
    </>
  );
}
