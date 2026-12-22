import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { WhatsAppCTA } from "@/app/_components/WhatsAppCTA";
import Link from "next/link";
import { GeoFAQ } from "@/app/_components/GeoFAQ";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/voz-online/higiene-vocal-cuidado-voz",
  title: "Higiene vocal: cómo cuidar tu voz cada día",
  description:
    "Higiene vocal para cuidar la voz cada día: hidratación, descanso y un uso más suave. Si ya hay molestia, sigue la terapia de voz online en Chile.",
  keywords: [
    "higiene vocal",
    "cómo cuidar la voz",
    "cuidado de la voz",
    "fonoaudióloga especialista en voz",
    "consejos voz profesionales",
  ],
});

const faqItems = [
  {
    question: "¿Qué es la higiene vocal?",
    answer:
      "Conjunto de hábitos que protegen las cuerdas vocales: hidratación, evitar carraspear y gritar, descansos vocales y reducir irritantes como tabaco y alcohol.",
  },
  {
    question: "¿Cuánta agua debo tomar para cuidar mi voz?",
    answer:
      "No hay una cantidad única para todas las personas: depende de tu cuerpo, la actividad y el clima. Lo práctico es tomar agua a sorbos durante el día, sobre todo cuando hablas mucho. Si tienes una enfermedad renal o cardíaca, sigue la indicación de tu médico.",
  },
  {
    question: "¿Carraspear daña la voz?",
    answer:
      "Sí. Carraspear golpea las cuerdas vocales y puede generar edema. Mejor tragar saliva, beber agua o hacer un bostezo suave.",
  },
  {
    question: "¿Qué alimentos son malos para la voz?",
    answer:
      "Alcohol, cafeína en exceso, comidas muy condimentadas y productos lácteos antes de uso vocal intenso pueden aumentar la mucosidad o deshidratar.",
  },
  {
    question: "¿Cómo descansar la voz correctamente?",
    answer:
      "Evita hablar en exceso fuera del trabajo, reduce el volumen en ambientes ruidosos, y respeta períodos de reposo vocal regular después de uso intenso.",
  },
  {
    question: "¿Qué incluye una pauta de higiene vocal?",
    answer:
      "Una pauta de higiene vocal ordena hábitos concretos para tu día: hidratación, pausas de silencio entre bloques de uso, calentamiento antes de hablar mucho, volumen conversacional, cuidado del ambiente y evitar carraspear o gritar. En la evaluación se ajusta a tu profesión, tus horarios y la forma en que usas la voz.",
  },
  {
    question: "¿Existe la «limpieza vocal»?",
    answer:
      "No es un término de fonoaudiología. Quien busca «limpieza vocal» suele querer despejar la voz, quitar la sensación de flema o dejar de sentirla «sucia». En terapia eso se trabaja con higiene vocal, ejercicios específicos para la voz y una evaluación para entender qué está pasando.",
  },
  {
    question:
      "¿Cuáles son los hábitos de higiene vocal más importantes si trabajo con mi voz?",
    answer:
      "Tener agua a mano durante la jornada, alternar bloques de habla con tareas en silencio, calentar la voz antes de las horas de más uso, no competir con el ruido y usar micrófono o audífonos con micrófono cuando puedas. Si igual terminas el día ronco o cansado, conviene evaluar tu voz.",
  },
];

export default function HigieneVocalPage() {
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
            { label: "Higiene Vocal" },
          ]}
        />

        <article className="prose prose-teal lg:prose-lg max-w-none">
          <h1 className="text-4xl font-extrabold text-teal-950">
            Higiene vocal: cómo cuidar la voz
          </h1>
          <div className="not-prose my-6 rounded-2xl border-2 border-teal-200 bg-teal-50 p-5">
            <p className="text-lg font-semibold text-teal-950">
              <strong>Respuesta rápida:</strong> La higiene vocal son los
              hábitos que protegen las cuerdas: hidratarte, no carraspear, no
              gritar y descansar la voz. Es la base de cualquier tratamiento y
              no reemplaza la terapia si ya hay disfonía, fatiga o nódulos.
            </p>
          </div>
          <p className="lead font-medium text-gray-700" data-speakable>
            La higiene vocal son los hábitos diarios que protegen tus cuerdas
            vocales y previenen el deterioro de la voz. Es la base de cualquier
            tratamiento vocal y lo primero que trabajamos en terapia. Aquí te
            comparto las recomendaciones esenciales.
          </p>
          <p className="not-prose my-4 rounded-xl border border-teal-200 bg-teal-50/80 p-4 text-sm text-teal-900">
            <strong>Dato:</strong> Entre las medidas de higiene vocal, la ASHA
            incluye tomar suficiente agua, hablar a un volumen moderado y evitar
            gritar o hablar por encima del ruido.
            <cite className="mt-1 block text-xs text-teal-700 not-italic">
              Fuente:{" "}
              <a
                href="https://www.asha.org/practice-portal/clinical-topics/voice-disorders/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-teal-900"
              >
                American Speech-Language-Hearing Association (ASHA)
              </a>
              , Voice Disorders (en inglés).
            </cite>
          </p>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-teal-900">
              10 reglas de oro para cuidar tu voz
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 not-prose my-6">
              {[
                {
                  num: "1",
                  title: "Hidrátate",
                  desc: "Toma agua a sorbos durante el día, más seguido cuando hablas mucho.",
                },
                {
                  num: "2",
                  title: "No carraspees",
                  desc: "Es agresivo para las cuerdas. Traga saliva, toma agua o bosteza suavemente.",
                },
                {
                  num: "3",
                  title: "No grites",
                  desc: "Usa la técnica de proyección. Si necesitas volumen, acércate o usa amplificación.",
                },
                {
                  num: "4",
                  title: "Descansa tu voz",
                  desc: "Incluye períodos de silencio vocal durante el día, especialmente si usas la voz muchas horas.",
                },
                {
                  num: "5",
                  title: "Evita el tabaco",
                  desc: "El humo irrita directamente las cuerdas vocales y la mucosa laríngea.",
                },
                {
                  num: "6",
                  title: "Modera cafeína y alcohol",
                  desc: "Ambos deshidratan las mucosas de las cuerdas vocales.",
                },
                {
                  num: "7",
                  title: "Cuidado con el reflujo",
                  desc: "El ácido gástrico daña las cuerdas. Evita comer tarde y consulta si hay síntomas.",
                },
                {
                  num: "8",
                  title: "Calienta antes de usar la voz",
                  desc: "Bostezos, tarareos suaves y ejercicios de resonancia antes de hablar o cantar mucho.",
                },
                {
                  num: "9",
                  title: "Habla a volumen conversacional",
                  desc: "No hables por encima de ruido ambiental. Espera silencio o usa micrófono.",
                },
                {
                  num: "10",
                  title: "Consulta a tiempo",
                  desc: "Si la ronquera dura más de 2 semanas, pide hora con un médico u otorrinolaringólogo.",
                },
              ].map((r) => (
                <div
                  key={r.num}
                  className="rounded-xl border border-teal-100 bg-white p-4 shadow-sm"
                >
                  <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-sm font-bold text-teal-800">
                    {r.num}
                  </span>
                  <h3 className="mt-2 font-bold text-teal-900">{r.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{r.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-teal-900">
              Pauta de higiene vocal y hábitos en el día a día
            </h2>
            <p>
              Las reglas de arriba funcionan mejor cuando se convierten en una
              pauta concreta para tu jornada. La idea no es memorizar una lista,
              sino organizar tu día para que la voz no llegue agotada a la
              última reunión o a la última llamada.
            </p>
            <p>
              <strong>Hábitos que conviene sumar:</strong>
            </p>
            <ul>
              <li>
                Deja una botella de agua en tu escritorio o en tu puesto de
                trabajo, para tomar a sorbos entre llamadas sin tener que
                acordarte.
              </li>
              <li>
                Ordena tu agenda alternando bloques de habla con tareas en
                silencio (correos, informes, planificación), en vez de
                concentrar todas las reuniones seguidas.
              </li>
              <li>
                En videollamadas, usa audífonos con micrófono y revisa el
                volumen de salida: si te escuchas bien, no necesitas subir la
                voz para compensar.
              </li>
              <li>
                Antes de una presentación o un turno largo de atención, haz un
                calentamiento breve en vez de partir &ldquo;en frío&rdquo;.
              </li>
              <li>
                Al terminar la jornada, date un rato de silencio antes de
                seguir conversando en casa.
              </li>
            </ul>
            <p>
              <strong>Hábitos que conviene evitar:</strong>
            </p>
            <ul>
              <li>
                Hablar por teléfono en la calle, en el auto o en lugares con
                mucho ruido, donde terminas forzando sin darte cuenta.
              </li>
              <li>
                Sostener el celular entre el hombro y la oreja: la tensión del
                cuello y los hombros también se nota en la voz.
              </li>
              <li>
                Encadenar reuniones sin pausas y dejar la hidratación para el
                final del día.
              </li>
              <li>
                Interrumpir o hablar encima de otros en reuniones grupales; es
                mejor pedir el turno y hablar a tu volumen habitual.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-teal-900">
              Hidratación, ambiente y el término «limpieza vocal»
            </h2>
            <p>
              La hidratación tiene dos caras. Una es la del cuerpo: el agua que
              tomas a lo largo del día es la que mantiene lubricadas las mucosas
              de la laringe. La otra es la del ambiente: el aire que respiras
              mientras hablas también influye en cómo se sienten tus cuerdas
              vocales.
            </p>
            <p>
              La calefacción en invierno, el aire acondicionado en oficinas y
              los ambientes de aire seco tienden a resecar las mucosas. Como
              referencia práctica, ventila los espacios cuando puedas, evita
              hablar con el flujo de aire directo sobre la cara y, si usas
              humidificador, mantenlo limpio. Si notas la garganta seca al
              final del día, revisa tanto lo que tomas como el lugar donde
              pasas más horas hablando.
            </p>
            <p>
              Mucha gente busca «limpieza vocal» cuando siente la voz opaca,
              con flema o con ganas constantes de aclararla. No existe una
              técnica que «limpie» las cuerdas vocales, y la tentación de
              carraspear para despejarlas suele empeorar la sensación. En
              fonoaudiología eso se aborda con higiene vocal, con{" "}
              <Link
                href="/voz-online/ejercicios-para-la-voz"
                className="font-semibold text-teal-600"
              >
                ejercicios para la voz
              </Link>{" "}
              adaptados a tu caso y con una{" "}
              <Link
                href="/voz-online/evaluacion-vocal-online"
                className="font-semibold text-teal-600"
              >
                evaluación vocal
              </Link>{" "}
              que permite entender de dónde viene la molestia.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-8 text-teal-900">
              Salud vocal: cuándo consultar y acompañamiento online
            </h2>
            <p>
              La salud vocal no es solo evitar la ronquera: es poder usar tu voz
              cómodamente durante toda la jornada. Además de la ronquera que
              dura más de 2 semanas, vale la pena evaluar tu voz si notas que:
            </p>
            <ul>
              <li>Tu voz se cansa y empeora a medida que avanza el día.</li>
              <li>Sientes esfuerzo, tensión o molestia al hablar.</li>
              <li>Te cuesta que te escuchen sin subir el volumen.</li>
              <li>
                Al cantar perdiste notas o control que antes tenías.
              </li>
              <li>
                Los mismos síntomas vuelven una y otra vez, aunque descanses.
              </li>
            </ul>
            <p>
              Algunas profesiones exigen más a la voz y se benefician de una
              pauta específica. Si trabajas atendiendo llamadas, revisa la{" "}
              <Link
                href="/voz-online/voz-en-call-center"
                className="font-semibold text-teal-600"
              >
                voz en call center
              </Link>
              ; si haces clases, presentaciones o hablas en público, te sirve
              trabajar la{" "}
              <Link
                href="/voz-online/proyeccion-de-voz"
                className="font-semibold text-teal-600"
              >
                proyección de voz
              </Link>{" "}
              para ganar presencia sin forzar. Y si tienes ardor, carraspeo al
              despertar o voz más grave en las mañanas, mira la relación entre{" "}
              <Link
                href="/voz-online/reflujo-y-voz"
                className="font-semibold text-teal-600"
              >
                reflujo y voz
              </Link>
              .
            </p>
            <p>
              La terapia de voz se realiza en español por videollamada desde
              Chile, así que puedes hacerla desde tu casa o tu oficina. Si vives
              en otro país, coordinamos el horario según tu zona horaria para
              que las sesiones calcen con tu rutina. En la{" "}
              <Link
                href="/voz-online/fonoaudiologa-de-voz-online"
                className="font-semibold text-teal-600"
              >
                fonoaudióloga de voz online
              </Link>{" "}
              encuentras cómo se organiza el acompañamiento completo.
            </p>
          </section>

          <div className="bg-teal-50 p-6 rounded-xl my-8 border border-teal-100">
            <h3 className="text-xl font-bold text-teal-900 mt-0">
              ¿La higiene vocal sola es suficiente?
            </h3>
            <p className="text-teal-800">
              La higiene vocal es fundamental pero no reemplaza la terapia
              cuando ya existe un problema. Si tienes{" "}
              <Link
                href="/voz-online/tratamiento-disfonia-online"
                className="font-semibold text-teal-700 underline"
              >
                disfonía
              </Link>
              ,{" "}
              <Link
                href="/voz-online/fatiga-vocal-tratamiento-online"
                className="font-semibold text-teal-700 underline"
              >
                fatiga vocal
              </Link>{" "}
              o{" "}
              <Link
                href="/voz-online/nodulos-vocales-tratamiento-online"
                className="font-semibold text-teal-700 underline"
              >
                nódulos
              </Link>
              , necesitas además un programa de rehabilitación vocal con
              ejercicios específicos. La higiene vocal es el cimiento
              sobre el que se construye todo lo demás.
            </p>
          </div>

          <p>
            ¿Quieres un plan de higiene vocal personalizado según tu profesión y
            estilo de vida? Agenda una{" "}
            <Link
              href="/voz-online/evaluacion-vocal-online"
              className="font-semibold text-teal-600"
            >
              evaluación vocal online
            </Link>{" "}
            y te entrego un protocolo a medida. Si usas la voz en el trabajo,
            mira también la{" "}
            <Link
              href="/voz-online/rehabilitacion-vocal-profesionales-voz"
              className="font-semibold text-teal-600"
            >
              rehabilitación de la voz en profesionales
            </Link>{" "}
            y la{" "}
            <Link
              href="/voz-online/terapia-vocal-docentes-profesores"
              className="font-semibold text-teal-600"
            >
              terapia vocal para docentes
            </Link>
            . El formato de la atención está en{" "}
            <Link
              href="/voz-online/como-es-la-sesion-de-voz-online"
              className="font-semibold text-teal-600"
            >
              cómo es la sesión de voz online
            </Link>
            . Si la voz ya está ronca, mira{" "}
            <Link
              href="/voz-online/voz-ronca-causas-tratamiento"
              className="font-semibold text-teal-600"
            >
              voz ronca
            </Link>
            . El conjunto de la atención está en la{" "}
            <Link
              href="/voz-online/fonoaudiologa-de-voz-online"
              className="font-semibold text-teal-600"
            >
              terapia de voz online
            </Link>
            .
          </p>

          <GeoFAQ
            items={faqItems}
            includeJsonLd={false}
            className="not-prose my-12 rounded-2xl border border-teal-100 bg-teal-50/40 p-8"
          />

          <div className="mt-12 flex justify-center">
            <WhatsAppCTA
              message="Hola, quiero aprender a cuidar mi voz correctamente, atención online"
              className="bg-teal-600 hover:bg-teal-700 ring-teal-300"
            >
              Quiero Cuidar mi Voz
            </WhatsAppCTA>
          </div>
        </article>
      </main>
    </>
  );
}
