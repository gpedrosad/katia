import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const PATH = "/voz-online/polipos-en-las-cuerdas-vocales";

export const metadata = buildPageMetadata({
  path: PATH,
  title: "Pólipos en las cuerdas vocales: qué hacer online",
  description:
    "Un pólipo en la cuerda vocal lo confirma el otorrino. La terapia de voz online acompaña ese plan, con higiene vocal y técnica, en español.",
  keywords: [
    "pólipos en las cuerdas vocales",
    "polipos cuerdas vocales",
    "pólipo cuerda vocal",
    "polipo cuerda vocal",
    "terapia de voz online",
    "fonoaudióloga voz online",
    "síntomas de pólipos en las cuerdas vocales",
    "pólipos laríngeos",
    "pólipo vocal",
  ],
});

const faqItems = [
  {
    question: "¿Qué es un pólipo en la cuerda vocal?",
    answer:
      "Un pólipo en la cuerda vocal lo confirma el otorrino cuando mira las cuerdas. La terapia de voz online acompaña ese plan con higiene vocal y técnica, por videollamada, en español, para adultos.",
  },
  {
    question: "¿Puedo empezar la terapia sin ver al otorrino?",
    answer:
      "Si la ronquera lleva más de dos semanas sin resfriado, o ya te mencionaron un pólipo, el primer paso es el otorrino: él mira las cuerdas. En la videollamada se escucha y se describe cómo usas la voz.",
  },
  {
    question: "¿En qué se diferencia de un nódulo?",
    answer:
      "Son lesiones distintas. Las dos las confirma el otorrino. Esta página es la terapia de apoyo cuando el diagnóstico es un pólipo. Si te hablaron de nódulos, el camino está en la página de nódulos en las cuerdas vocales.",
  },
  {
    question: "¿La terapia del pólipo es online y en español?",
    answer:
      "Sí, si eres adulto. Es por videollamada, en español, y la hora se coordina por WhatsApp según tu zona horaria. La fonoaudiología infantil de esta consulta sigue siendo presencial en Chillán.",
  },
  {
    question: "¿Cuáles son los síntomas de un pólipo en las cuerdas vocales?",
    answer:
      "En general se mencionan una voz ronca o áspera que dura, una voz que se quiebra o cambia de tono, cansancio al hablar y la sensación de tener algo en la garganta. Son señales de orientación, no un diagnóstico: otras lesiones dan señales parecidas y solo el otorrino las distingue mirando las cuerdas.",
  },
  {
    question: "¿Los pólipos vocales se curan solos?",
    answer:
      "Eso lo decide el otorrino según tu caso, después de mirar las cuerdas y hacer los controles que él indique. La terapia de voz online acompaña ese plan con higiene vocal y técnica, por videollamada, en español, para adultos.",
  },
  {
    question: "¿Los pólipos laríngeos son lo mismo que los pólipos en las cuerdas vocales?",
    answer:
      "Son formas de nombrar la misma zona: las cuerdas vocales están en la laringe. El informe del otorrino usa el término que corresponda en tu caso. Si en el informe aparece otra palabra, se la muestras a la fonoaudióloga en la sesión.",
  },
];

export default function PoliposCuerdasVocalesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Terapia de apoyo para pólipos en las cuerdas vocales",
    serviceType: "Terapia de voz online",
    description:
      "Terapia de voz online para adultos con pólipos en las cuerdas vocales, junto al plan del otorrino, por videollamada en español.",
    url: `${SITE_URL}${PATH}`,
    areaServed: { "@type": "AdministrativeArea", name: "Países de habla hispana" },
    provider: { "@id": MEDICAL_BUSINESS_ID },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceType: "Videollamada",
      availableLanguage: "es-CL",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Voz Online", href: "/voz-online/fonoaudiologa-de-voz-online" },
            { label: "Pólipos en las cuerdas" },
          ]}
        />

        <article className="prose prose-fuchsia lg:prose-lg max-w-none">
          <header className="mb-10">
            <h1 className="text-4xl font-extrabold text-fuchsia-950">
              Pólipos en las cuerdas vocales: terapia de apoyo
            </h1>
            <div className="not-prose my-6 rounded-2xl border-2 border-fuchsia-200 bg-fuchsia-50 p-5">
              <p className="text-lg font-semibold text-fuchsia-950" data-speakable>
                <strong>Respuesta rápida:</strong> Un pólipo en las cuerdas
                vocales lo confirma el otorrino. La terapia de voz online
                acompaña el plan que él indique, con higiene vocal y técnica,
                por videollamada, en español, para adultos.
              </p>
            </div>
          </header>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">
              ¿Qué es un pólipo en la cuerda vocal?
            </h2>
            <p>
              Un pólipo en la cuerda vocal lo confirma el otorrino cuando mira
              las cuerdas. La terapia de voz online acompaña ese plan con
              higiene vocal y técnica, por videollamada, en español, para
              adultos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">Para quién es</h2>
            <p>
              Para adultos a los que el otorrino les habló de un pólipo, o que
              llevan una ronquera que no cede y quieren el paso siguiente antes
              de ponerse a hacer ejercicios. También si ya tienes el informe y
              te indicaron fonoaudiología junto con el control médico.
            </p>
            <p>
              Si el diagnóstico fue un nódulo, el texto que corresponde es{" "}
              <Link href="/voz-online/nodulos-vocales-tratamiento-online">
                terapia para nódulos en las cuerdas vocales
              </Link>
              . El otorrino es quien dice qué lesión es. Si la voz se cansa
              antes, mira{" "}
              <Link href="/voz-online/fatiga-vocal-tratamiento-online">
                fatiga vocal
              </Link>
              . El conjunto de la atención está en la{" "}
              <Link href="/voz-online/fonoaudiologa-de-voz-online">
                terapia de voz online
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">
              Síntomas de un pólipo en la cuerda vocal
            </h2>
            <p>
              Estas son señales que se mencionan en general cuando se habla de
              un pólipo en la cuerda vocal. Sirven como orientación para
              decidir el paso siguiente, no para diagnosticarte:
            </p>
            <ul>
              <li>Voz ronca o áspera que dura y no se va.</li>
              <li>Voz que se quiebra o cambia de tono sin que lo busques.</li>
              <li>Cansancio al hablar, sobre todo al final del día.</li>
              <li>Sensación de tener algo en la garganta.</li>
            </ul>
            <p>
              Señales parecidas aparecen también con nódulos y con otras
              lesiones de las cuerdas. Solo el otorrino las distingue, porque
              mira las cuerdas directamente. Si tu caso es una voz ronca que no
              cede, revisa también{" "}
              <Link href="/voz-online/voz-ronca-causas-tratamiento">
                ronquera persistente
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">
              Pólipos laríngeos y pólipos vocales: ¿es lo mismo?
            </h2>
            <p>
              Son formas de nombrar la misma zona: las cuerdas vocales están en
              la laringe, por eso vas a leer «pólipo laríngeo», «pólipo vocal»
              o «pólipo en la cuerda vocal». El informe del otorrino usa el
              término que corresponda en tu caso. Si en el informe aparece otra
              palabra, se la muestras a la fonoaudióloga en la sesión y la
              revisan juntas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">¿Y en niños?</h2>
            <p>
              La terapia de voz online de esta página es para adultos. Si un
              niño tiene la voz ronca o te hablaron de un pólipo vocal
              infantil, el primer paso es el otorrino, y la voz del niño se
              evalúa en la consulta infantil presencial en Chillán. La hora se
              coordina por WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">Cómo son las sesiones online</h2>
            <p>
              La atención es por videollamada con Katia Domínguez, fonoaudióloga.
              Necesitas cámara, micrófono y un lugar tranquilo. La hora se
              coordina por WhatsApp.
            </p>
            <ul>
              <li>
                Si el otorrino dejó indicada la vía de terapia, la sesión
                revisa cómo usas la voz: respiración, proyección e{" "}
                <Link href="/voz-online/higiene-vocal-cuidado-voz">
                  higiene vocal
                </Link>
                .
              </li>
              <li>
                Si indicó cirugía, la sesión se coordina con esa indicación.
              </li>
              <li>
                Entre sesiones practicas lo que quedó claro en la
                videollamada. El detalle del formato está en{" "}
                <Link href="/voz-online/como-es-la-sesion-de-voz-online">
                  cómo es una sesión de voz online
                </Link>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-fuchsia-950">Cuándo ver al otorrino primero</h2>
            <p>
              Antes de empezar ejercicios, conviene que un otorrino mire las
              cuerdas si:
            </p>
            <ul>
              <li>La ronquera dura más de dos semanas y no estás resfriado.</li>
              <li>Ya te mencionaron un pólipo, un nódulo u otra lesión.</li>
              <li>Te duele hablar, te falta el aire o la voz se apaga de golpe.</li>
            </ul>
            <p>
              La nasofibrolaringoscopía la hace el otorrino. En la{" "}
              <Link href="/voz-online/evaluacion-vocal-online">
                evaluación vocal online
              </Link>{" "}
              se escucha y se describe el uso de la voz. Si hace falta ver la
              lesión, se deriva. La ronquera que no se va también está explicada
              en{" "}
              <Link href="/voz-online/voz-ronca-causas-tratamiento">
                ronquera persistente
              </Link>{" "}
              y el marco general en{" "}
              <Link href="/voz-online/tratamiento-disfonia-online">
                tratamiento de disfonía online
              </Link>
              .
            </p>
          </section>

          <div className="not-prose my-10 flex justify-center">
            <WhatsAppCTA message="Hola, el otorrino me habló de un pólipo en las cuerdas y quiero terapia de voz online.">
              Escribir por WhatsApp
            </WhatsAppCTA>
          </div>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-fuchsia-100 bg-fuchsia-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
