import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { MEDICAL_BUSINESS_ID } from "@/lib/local-business-schema";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const PATH = "/voz-online/afonia-perdi-la-voz";
const TITLE = "Me quedé sin voz (afonía): qué hacer y cuándo consultar";
const DESCRIPTION =
  "¿No te sale la voz o no tienes voz? Qué hacer ahora, señales para ir al otorrino y cuándo sirve la terapia de voz online para adultos en Chile.";

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "me quedé sin voz",
    "afonía",
    "perdí la voz",
    "terapia de voz online",
    "afonía tratamiento",
    "no tengo voz",
    "qué hacer si me quedé sin voz",
    "afonía o disfonía",
  ],
});

const faqItems = [
  {
    question: "¿Me quedé sin voz: tengo que ver al otorrino?",
    answer:
      "Si la voz se apagó de golpe, te duele hablar, te falta el aire, o la ronquera lleva más de dos semanas sin resfriado, sí. El otorrino mira las cuerdas. La videollamada no reemplaza ese examen.",
  },
  {
    question: "¿La terapia de voz online devuelve la voz?",
    answer:
      "No se puede prometer un plazo. Si la afonía se repite por forzar la voz, la terapia —por videollamada, para adultos en todo Chile— revisa cómo hablas y trabaja higiene y técnica. Una lesión la diagnostica el otorrinolaringólogo.",
  },
  {
    question: "¿Qué puedo hacer mientras consulto?",
    answer:
      "En la higiene vocal de esta consulta están el silencio vocal durante el día, no carraspear y no gritar. Eso no reemplaza la evaluación ni el examen del otorrino.",
  },
  {
    question: "¿Atienden esta afonía en todo Chile?",
    answer:
      "Sí, si eres adulto. La hora se coordina por WhatsApp. La fonoaudiología infantil sigue siendo presencial en Chillán.",
  },
  {
    question: "¿Qué hago si me quedé sin voz de repente?",
    answer:
      "Cuida la voz mientras consultas: haz períodos de silencio vocal durante el día, habla lo menos posible y sin forzar, no carraspees y no grites. Si la voz se apagó de golpe, te duele hablar o te falta el aire, consulta al otorrino. Él mira las cuerdas, y la videollamada no reemplaza ese examen.",
  },
  {
    question: "¿Puedo hablar en susurros si estoy afónica?",
    answer:
      "Conviene preguntarlo en la evaluación, porque depende de cómo lo hagas. La indicación general de la higiene vocal es descansar la voz: silencio vocal durante el día, no carraspear y no gritar.",
  },
  {
    question: "¿Puedo hacer terapia de voz online si vivo fuera de Chile?",
    answer:
      "Sí, si eres adulto. Las sesiones son en español, por videollamada desde Chile. La hora se coordina por WhatsApp según tu zona horaria.",
  },
  {
    question: "¿Por qué no me sale la voz si no estoy resfriado?",
    answer:
      "Puede relacionarse con haber gritado, con muchas horas hablando, con tensión o con algo en las cuerdas que solo se ve en un examen. Por eso, si no hubo resfrío y la voz se apagó de golpe o se te va seguido, el otorrino va primero.",
  },
  {
    question: "¿La voz vuelve sola después de una afonía?",
    answer:
      "Depende de la causa, así que no se puede asegurar. Mientras tanto, descansa la voz, no la fuerces y no carraspees. Si vuelve pero se te va otra vez, conviene revisar las cuerdas con el otorrino y después mirar cómo usas la voz.",
  },
];

export default function AfoniaPerdiLaVozPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Terapia de voz online ante afonía",
    serviceType: "Terapia de voz online",
    description:
      "Acompañamiento fonoaudiológico online para adultos con afonía o pérdida de voz recurrente, en todo Chile, sin reemplazar el examen del otorrino.",
    url: `${SITE_URL}${PATH}`,
    areaServed: { "@type": "Country", name: "Chile" },
    provider: { "@id": MEDICAL_BUSINESS_ID },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceType: "Videollamada",
      availableLanguage: "es-CL",
    },
  };

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    inLanguage: "es-CL",
    datePublished: "2026-10-21",
    dateModified: "2027-01-01",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Voz Online", href: "/voz-online/fonoaudiologa-de-voz-online" },
            { label: "Afonía" },
          ]}
        />

        <article className="prose prose-rose lg:prose-lg max-w-none">
          <header className="mb-10">
            <h1 className="text-4xl font-extrabold text-rose-950">
              Me quedé sin voz (afonía): qué hacer y cuándo consultar
            </h1>
            <div className="not-prose my-6 rounded-2xl border-2 border-rose-200 bg-rose-50 p-5">
              <p className="text-lg font-semibold text-rose-950" data-speakable>
                <strong>Respuesta rápida:</strong> Si te quedaste sin voz de
                golpe, el otorrino es quien mira las cuerdas. La videollamada
                no reemplaza ese examen. La terapia de voz online, para adultos
                en todo Chile, se usa cuando la afonía vuelve por forzar la
                voz: se escucha cómo hablas y se trabaja higiene y técnica. No
                hay un plazo prometido para recuperar la voz.
              </p>
            </div>
          </header>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">Para quién es</h2>
            <p>
              Para adultos que se quedaron sin voz de un momento a otro, o a
              los que la afonía se les repite después de hablar mucho. El mapa
              del servicio está en{" "}
              <Link href="/voz-online/fonoaudiologa-de-voz-online">
                terapia de voz online para adultos
              </Link>
              . Si buscas fonoaudiología para un niño en Chillán, esa atención
              es presencial:{" "}
              <Link href="/fonoaudiologa-ninos-chillan">
                fonoaudióloga infantil en Chillán
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">
              No tengo voz: qué hacer hoy
            </h2>
            <p>
              Si hoy no te sale la voz, o te sale muy poca, lo general es darle
              descanso mientras consultas. Si estás afónica o afónico y no
              puedes hablar, la{" "}
              <Link href="/voz-online/higiene-vocal-cuidado-voz">
                higiene vocal
              </Link>{" "}
              de esta consulta parte por lo básico:
            </p>
            <ul>
              <li>Haz períodos de silencio vocal durante el día.</li>
              <li>Habla lo menos posible y sin forzar.</li>
              <li>No carraspees.</li>
              <li>No grites.</li>
            </ul>
            <p>
              Son cuidados generales. No reemplazan la evaluación ni el examen
              del otorrino. Si la voz se apagó de golpe, te duele hablar o te
              falta el aire, revisa la lista de cuándo ver al otorrino primero
              y la pregunta «¿Me quedé sin voz: tengo que ver al otorrino?» en
              las preguntas frecuentes, más abajo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">
              Qué es la afonía y cuándo ayuda la terapia
            </h2>
            <p>
              La afonía es quedarte sin voz. En esta consulta, la{" "}
              <Link href="/voz-online/tratamiento-disfonia-online">
                disfonía
              </Link>{" "}
              incluye la ronquera, la voz tensa o soplada y la afonía parcial.
              Puede venir del uso de la voz o de una lesión: esa diferencia no
              se cierra por videollamada.
            </p>
            <p>
              La terapia ayuda cuando los episodios vuelven por forzar la voz
              —gritar o hablar en ruido— y el otorrino ya descartó lo que hay
              que mirar en las cuerdas. Se revisa cómo hablas, con{" "}
              <Link href="/voz-online/higiene-vocal-cuidado-voz">
                higiene vocal
              </Link>{" "}
              y técnica. Si lo que se agota es la voz al final del día, el
              camino cercano es{" "}
              <Link href="/voz-online/fatiga-vocal-tratamiento-online">
                voz cansada
              </Link>
              . Si la ronquera no se va, está en{" "}
              <Link href="/voz-online/voz-ronca-causas-tratamiento">
                ronquera persistente
              </Link>
              . Los{" "}
              <Link href="/voz-online/ejercicios-para-la-voz">
                ejercicios para la voz
              </Link>{" "}
              se indican después de la evaluación. Si das clases, mira la{" "}
              <Link href="/voz-online/terapia-vocal-docentes-profesores">
                terapia vocal para docentes
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">
              Afonía o disfonía: quedarte sin voz o tener la voz ronca
            </h2>
            <p>
              Se confunden seguido. La afonía es cuando no sale voz. La
              disfonía es cuando la voz sale, pero ronca, débil o te cuesta
              sacarla. Si lo tuyo es ronquera que no se va, mira{" "}
              <Link href="/voz-online/voz-ronca-causas-tratamiento">
                voz ronca: causas y tratamiento
              </Link>
              . El trabajo por videollamada está en{" "}
              <Link href="/voz-online/tratamiento-disfonia-online">
                tratamiento de disfonía online
              </Link>
              . En los dos casos, el otorrino es quien mira las cuerdas.
            </p>
            <h3 className="text-xl font-semibold text-rose-950">
              Cuando se te va la voz seguido
            </h3>
            <p>
              Si la voz se te apaga una y otra vez, conviene revisar en qué
              momentos pasa. Estos temas ya están tratados en el sitio:
            </p>
            <ul>
              <li>
                Si se te va después de enfermarte, conviene revisar cómo la
                usas mientras te recuperas:{" "}
                <Link href="/voz-online/voz-despues-de-un-resfrio">
                  voz después de un resfrío
                </Link>
                .
              </li>
              <li>
                La tensión puede relacionarse con una voz que se cierra o se
                apaga:{" "}
                <Link href="/voz-online/disfonia-por-estres">
                  disfonía por estrés
                </Link>
                .
              </li>
              <li>
                Si te dijeron que el ácido podría influir, conviene revisarlo
                con tu médico:{" "}
                <Link href="/voz-online/reflujo-y-voz">reflujo y voz</Link>.
              </li>
              <li>
                Si la voz se agota al final de un día de hablar mucho, puede
                relacionarse con{" "}
                <Link href="/voz-online/fatiga-vocal-tratamiento-online">
                  fatiga vocal
                </Link>
                .
              </li>
            </ul>
            <p>
              La terapia de voz online es para adultos, en español y por
              videollamada, con la hora coordinada por WhatsApp. Si vives fuera
              de Chile, mira{" "}
              <Link href="/voz-online/terapia-de-voz-desde-otro-pais">
                terapia de voz desde otro país
              </Link>
              : la hora se ajusta a tu zona horaria.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">
              ¿Cuántos días dura una afonía?
            </h2>
            <p>
              No hay un número de días que sirva para todas las personas,
              porque depende de por qué te quedaste sin voz. No es lo mismo
              haber gritado en un evento que estar con un resfrío o tener algo
              en las cuerdas que todavía nadie ha mirado.
            </p>
            <p>
              Más que contar días, fíjate en cómo cambia. Si la voz vuelve de a
              poco, sigue cuidándola y no la pruebes a cada rato. Si vuelve
              ronca y esa ronquera pasa de dos semanas sin que estés
              resfriado, pide hora con el otorrino. Si todo partió con una
              gripe, sigue en{" "}
              <Link href="/voz-online/voz-despues-de-un-resfrio">
                por qué se va la voz con un resfrío
              </Link>
              .
            </p>
            <p>
              Cuánto dura la afonía y cuánto dura la terapia son preguntas
              distintas. La segunda está en{" "}
              <Link href="/voz-online/cuanto-dura-la-terapia-de-voz">
                cuánto dura la terapia de voz online
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">
              No me sale la voz: qué anotar antes de consultar
            </h2>
            <p>
              Si te cuesta hablar, llevar esto escrito te ahorra explicarlo:
            </p>
            <ul>
              <li>Si no sale nada de voz o sale un hilo, un soplo o un susurro.</li>
              <li>Si se fue de golpe o se fue apagando durante el día.</li>
              <li>
                Qué pasó antes: un resfrío, gritos, ruido o muchas horas
                hablando.
              </li>
              <li>Si ya te había pasado y cómo volvió la voz esa vez.</li>
              <li>Si te duele hablar o tragar.</li>
            </ul>
            <p>
              Esas notas sirven para el otorrino y también para la{" "}
              <Link href="/voz-online/evaluacion-vocal-online">
                evaluación vocal por videollamada
              </Link>
              . Puedes mandarlas por WhatsApp al coordinar la hora, sin
              necesidad de hablar. Si te cuesta respirar, ve a urgencias.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-rose-950">
              Cuándo ver al otorrino primero
            </h2>
            <p>
              Antes de empezar ejercicios, conviene que un otorrino mire las
              cuerdas si:
            </p>
            <ul>
              <li>La voz se apagó de golpe.</li>
              <li>Te duele hablar o te falta el aire.</li>
              <li>La ronquera dura más de dos semanas y no estás resfriado.</li>
              <li>La afonía se repite una y otra vez.</li>
            </ul>
            <p>
              La videollamada no reemplaza la nasofibrolaringoscopía. En la{" "}
              <Link href="/voz-online/evaluacion-vocal-online">
                evaluación vocal online
              </Link>{" "}
              se escucha y se describe el uso de la voz. El formato de la hora
              está en{" "}
              <Link href="/voz-online/como-es-la-sesion-de-voz-online">
                cómo es una sesión de voz online
              </Link>
              . Mientras consultas, la higiene vocal ya publicada pide
              períodos de silencio, no carraspear y no gritar. Si te dijeron
              que el ácido también influye, mira{" "}
              <Link href="/voz-online/reflujo-y-voz">voz ronca por reflujo</Link>
              .
            </p>
          </section>

          <div className="not-prose my-10 flex justify-center">
            <WhatsAppCTA message="Hola, me quedé sin voz y quiero saber si la terapia de voz online me sirve.">
              Escribir por WhatsApp
            </WhatsAppCTA>
          </div>

          <GeoFAQ
            items={faqItems}
            className="not-prose my-12 rounded-2xl border border-rose-100 bg-rose-50/40 p-8"
          />
        </article>
      </main>
    </>
  );
}
