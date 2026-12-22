import Link from "next/link";
import { VoiceClusterPage } from "@/app/(site)/voz-online/_components/VoiceClusterPage";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/voz-online/proyeccion-de-voz";
const TITLE = "Proyección de voz para hablar en público";
const DESCRIPTION =
  "Proyectar la voz al hablar en público no es gritar. La terapia online mira respiración y volumen. Adultos en Chile. Si la ronquera sigue, ve al otorrino.";

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "proyección de voz",
    "hablar en público sin gritar",
    "proyección vocal",
    "terapia de voz online",
    "voz para presentaciones",
  ],
});

const faqItems = [
  {
    question: "¿Qué es proyectar la voz?",
    answer:
      "En esta consulta, proyectar es hacerse oír en una sala o en una reunión sin apretar el cuello ni gritar. No es un tono falso ni un curso de oratoria. El plan sale de la evaluación, por videollamada, para adultos en todo Chile.",
  },
  {
    question: "¿Proyectar es hablar más fuerte?",
    answer:
      "No basta con subir el volumen a la fuerza. Quien grita para que lo escuchen suele cansarse y quedarse ronco. La terapia mira la respiración y el modo de usar la voz. No promete que una charla salga fácil.",
  },
  {
    question: "¿Sirve si doy una charla o hablo en reuniones, y no canto ni hago clases?",
    answer:
      "Sí, ese es el motivo de esta página. Cantantes y locutores tienen su página. Los profesores, otra. El call center y el teletrabajo, otra. Aquí la queja es hacerse oír en público sin vivir de la voz todo el día.",
  },
  {
    question: "¿Me van a pasar una lista de ejercicios?",
    answer:
      "No en frío. Los ejercicios se indican después de la evaluación vocal. Una rutina sacada de internet no reemplaza ese plan.",
  },
  {
    question: "¿Tengo que ver al otorrino antes?",
    answer:
      "Si la ronquera dura más de dos semanas sin resfriado, te duele hablar o la voz se apaga, sí. Proyectar mal no descarta una lesión. La videollamada no mira las cuerdas.",
  },
  {
    question: "¿Proyección vocal y proyección de voz son lo mismo?",
    answer:
      "Sí. En fonoaudiología se usan como sinónimos. Ambas expresiones se refieren a que tu voz llegue con claridad a quien te escucha, sin gritar ni forzar la garganta, apoyándote en la respiración, la resonancia y la articulación.",
  },
  {
    question: "¿Cómo proyectar la voz al hablar en público sin quedarte ronco?",
    answer:
      "La clave está en no sacar el volumen desde la garganta. Ayuda tomar aire en las pausas, mantener el cuello y la mandíbula sueltos, articular con claridad y no subir el tono para hacerte oír. Cómo lograrlo en tu caso se trabaja después de la evaluación vocal online, porque cada persona fuerza la voz de manera distinta. Si la ronquera se repite o no se pasa con el descanso, conviene que te vea un otorrino.",
  },
  {
    question: "¿Cuántas sesiones toma entrenar la proyección de voz online?",
    answer:
      "No hay un número fijo. Depende de cómo llegas, de cuánto usas la voz en tu trabajo y de lo que practicas entre sesiones. Después de la evaluación vocal online se conversa un plan estimado según tus objetivos, y ese plan se va ajustando según cómo respondes.",
  },
];

export default function ProyeccionDeVozPage() {
  return (
    <VoiceClusterPage
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      breadcrumb="Proyección de voz"
      quickAnswer="Proyectar la voz para hablar en público es hacerse oír sin gritar ni apretar el cuello. La terapia de voz online —adultos, por videollamada, en todo Chile— mira la respiración y el volumen. No es oratoria ni la página de cantantes o de profesores. Si la ronquera se queda, el otorrino mira las cuerdas."
      serviceName="Terapia de voz online para proyección al hablar en público"
      serviceDescription="Acompañamiento fonoaudiológico online para adultos que necesitan proyectar la voz al hablar en público, en todo Chile, sin reemplazar el examen del otorrino."
      areaServed={{ "@type": "Country", name: "Chile" }}
      whatsappMessage="Hola, quiero consultar la terapia de voz online para proyectar la voz al hablar en público."
      faq={faqItems}
      dateModified="2026-12-22"
    >
      <section>
        <h2 className="text-2xl font-bold text-sky-950">Para quién es</h2>
        <p>
          Para adultos a los que no les alcanza la voz en una charla, una reunión, una exposición
          o una sala, y terminan gritando o quedándose roncos. No hace falta vivir del canto ni
          hacer clases todos los días. El mapa está en{" "}
          <Link href="/voz-online/fonoaudiologa-de-voz-online">
            terapia de voz online para adultos
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Proyectar no es gritar ni impostar</h2>
        <p>
          Subir el volumen a costa del cuello cansa. Impostar, en la página de profesionales, es
          forzar un tono que no es el tuyo. Aquí el objetivo es más acotado: que te escuchen sin
          ese esfuerzo. La sesión mira cómo tomas aire y cómo armas la frase. No es un taller de
          oratoria y no promete seguridad al hablar.
        </p>
        <p>
          Los ejercicios no se entregan como lista. Se indican después de la{" "}
          <Link href="/voz-online/evaluacion-vocal-online">evaluación vocal online</Link>. El
          calentamiento general, cuando cabe, ya está explicado en{" "}
          <Link href="/voz-online/ejercicios-para-la-voz">ejercicios para la voz</Link>.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">¿Proyección vocal y proyección de voz son lo mismo?</h2>
        <p>
          Sí. En fonoaudiología, «proyección vocal» y «proyección de voz» se usan como sinónimos. Ambas describen lo mismo: lograr que tu voz llegue con claridad a quien te escucha, ya sea al fondo de una sala, en una reunión con varias personas o frente a un micrófono, sin gritar ni tensar el cuello.
        </p>
        <p>
          Solo cambia el registro. «Proyección vocal» aparece más en textos técnicos y «proyectar la voz» en el habla cotidiana. En los dos casos, la proyección no depende de la fuerza. Depende de cómo coordinas la respiración, la resonancia y la articulación para que tu voz rinda con menos esfuerzo.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Pilares para proyectar la voz sin forzarla y errores frecuentes</h2>
        <p>
          Proyectar la voz descansa en varios pilares que trabajan juntos. El apoyo respiratorio te permite sostener la frase sin quedarte sin aire a la mitad. Una postura estable y sin rigidez evita que el cuello y los hombros compitan con la voz. La resonancia ayuda a que el sonido gane presencia sin que tengas que empujarlo desde la garganta.
        </p>
        <p>
          A eso se suman la articulación y el ritmo. Cuando abres bien la boca y defines las consonantes, se te entiende mejor sin subir el volumen. Las pausas ordenan el mensaje y además son el momento natural para tomar aire, así la siguiente frase parte con apoyo.
        </p>
        <p>
          Los errores más frecuentes al intentar proyectar van en sentido contrario. Muchas personas suben el tono creyendo que así se escuchan más, aprietan el cuello o la mandíbula, adelantan la cabeza hacia el público o hablan rápido, encadenando frases sin tomar aire. Cada persona combina estos hábitos de forma distinta. Por eso la manera de corregirlos se define después de escuchar cómo usas tu voz, y no con una receta genérica.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Cómo se entrena la proyección de voz en terapia online</h2>
        <p>
          El trabajo parte por la <Link href="/voz-online/evaluacion-vocal-online">evaluación vocal online</Link>. Ahí se revisa cómo respiras, cómo suena tu voz, en qué situaciones te cuesta que te escuchen y qué sientes al terminar de hablar. Con esa información se define qué pilares priorizar, y recién entonces se indican los ejercicios que corresponden a tu caso.
        </p>
        <p>
          Luego vienen sesiones por videollamada, desde cualquier lugar de Chile, adaptadas a tu realidad. Si das charlas en salas grandes, pasas el día en reuniones o hablas con micrófono, el entrenamiento se ajusta a eso con situaciones parecidas a las tuyas. Si quieres saber qué pasa en cada encuentro, revisa <Link href="/voz-online/como-es-la-sesion-de-voz-online">cómo es una sesión de voz online</Link>. Sobre los plazos, en <Link href="/voz-online/cuanto-dura-la-terapia-de-voz">cuánto dura la terapia de voz</Link> se explica de qué dependen. No hay un número fijo de sesiones: el avance depende de tu punto de partida, tu constancia y lo que tu voz necesita en el día a día.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Páginas que no son esta</h2>
        <p>
          Si das clases toda la jornada, parte por{" "}
          <Link href="/voz-online/terapia-vocal-docentes-profesores">
            voz cansada en profesores
          </Link>
          . Si cantas o locutas como trabajo, la página es{" "}
          <Link href="/voz-online/rehabilitacion-vocal-profesionales-voz">
            cantantes y locutores
          </Link>
          . Si el día es un call center o reuniones seguidas con audífonos, mira{" "}
          <Link href="/voz-online/voz-en-call-center">voz en call center y teletrabajo</Link>.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Cuándo ver al otorrino</h2>
        <p>
          Querer más volumen no explica una ronquera de más de dos semanas, un dolor al hablar o
          una voz que se apaga. Eso lo mira el otorrinolaringólogo. La videollamada no reemplaza
          la nasofibrolaringoscopía. La{" "}
          <Link href="/voz-online/higiene-vocal-cuidado-voz">higiene vocal</Link> entra en el plan
          cuando corresponde, no como reemplazo del examen.
        </p>
      </section>
    </VoiceClusterPage>
  );
}
