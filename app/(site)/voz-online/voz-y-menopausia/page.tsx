import Link from "next/link";
import { VoiceClusterPage } from "@/app/(site)/voz-online/_components/VoiceClusterPage";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/voz-online/voz-y-menopausia";
const TITLE = "Voz y menopausia: cambios y terapia de voz";
const DESCRIPTION =
  "Si notas la voz distinta en la menopausia, la terapia online trabaja cómo hablas. No diagnostica hormonas. El otorrino ve las cuerdas. Adultos en Chile.";

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "voz y menopausia",
    "cambios de la voz en la menopausia",
    "ronquera en la menopausia",
    "terapia de voz online",
    "voz y hormonas",
  ],
});

const faqItems = [
  {
    question: "¿La menopausia puede cambiar la voz?",
    answer:
      "Algunas adultas notan la voz más seca, más ronca, menos estable o con otro tono en esa etapa. Eso no se confirma por videollamada. El médico ve el tema hormonal. Si la ronquera se queda, el otorrino mira las cuerdas.",
  },
  {
    question: "¿La terapia de voz online trata las hormonas?",
    answer:
      "No. No diagnostica menopausia, no indica hormonas y no promete que la voz vuelva a ser la de antes. Trabaja cómo hablas, la respiración y la higiene vocal, por videollamada, para adultas en todo Chile.",
  },
  {
    question: "¿Es lo mismo que la presbifonía?",
    answer:
      "No. La presbifonía es el nombre que se usa para cambios de la voz asociados a la edad. La menopausia es una etapa hormonal y no le ocurre solo a quien ya se define como adulto mayor. Pueden coincidir en la misma persona, y aun así son búsquedas distintas.",
  },
  {
    question: "¿Cuándo veo al otorrino?",
    answer:
      "Si la ronquera dura más de dos semanas sin resfriado, te duele hablar o la voz se apaga. Una ronquera no se archiva como «es la menopausia» sin que alguien mire las cuerdas. La videollamada no las ve.",
  },
  {
    question: "¿Atienden este motivo en todo Chile?",
    answer:
      "Sí, si eres adulta. La hora se coordina por WhatsApp. La fonoaudiología infantil sigue siendo presencial en Chillán.",
  },
  {
    question: "¿Hasta qué edad te puede cambiar la voz?",
    answer:
      "No hay una edad fija. La voz no queda igual para siempre y puede cambiar en distintas etapas de la vida adulta, incluida la menopausia y los años que siguen. Un cambio no es un problema por sí solo. Si dura o te molesta, conviene consultar; si es una ronquera que se queda, primero el otorrino.",
  },
  {
    question: "¿Se puede trabajar la voz con ejercicios en esta etapa?",
    answer:
      "Sí, se puede trabajar cómo usas la voz: la respiración al hablar, la tensión del cuello, el carraspeo y la higiene vocal. Los ejercicios se eligen después de escucharte en la evaluación vocal online. No prometen devolver la voz de antes y el avance depende de cada persona.",
  },
  {
    question: "¿Qué anoto antes de la primera sesión?",
    answer:
      "Desde cuándo notas el cambio, en qué momento del día está peor, cuántas horas hablas en tu jornada y si ya te vio un otorrino. No hace falta llegar con un diagnóstico: con eso se ordena la evaluación vocal online.",
  },
  {
    question: "¿Cuántas sesiones voy a necesitar?",
    answer:
      "No hay un número fijo ni un plazo prometido. Se conversa después de la evaluación vocal online, según lo que se escucha en tu forma de hablar y lo que necesitas de tu voz en el día a día.",
  },
  {
    question: "¿Sirve la terapia si además tengo reflujo o la garganta seca?",
    answer:
      "La terapia de voz no trata el reflujo ni la sequedad como tema médico; eso lo ve tu médico. Sí puede trabajar hábitos como el carraspeo, la tensión al hablar y la higiene vocal. Si la ronquera se queda, primero el otorrino.",
  },
];

export default function VozYMenopausiaPage() {
  return (
    <VoiceClusterPage
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      breadcrumb="Voz y menopausia"
      quickAnswer="Si en la menopausia notas la voz más seca, ronca o distinta, la terapia de voz online —adultas, por videollamada, en todo Chile— trabaja cómo hablas y la higiene. No diagnostica hormonas ni promete un resultado. El médico ve esa parte. Si la ronquera se queda, el otorrino mira las cuerdas: la videollamada no las ve."
      serviceName="Terapia de voz online ante cambios de la voz en la menopausia"
      serviceDescription="Acompañamiento fonoaudiológico online para adultas que notan cambios de la voz en la menopausia, en todo Chile, sin diagnosticar hormonas ni reemplazar al otorrino."
      areaServed={{ "@type": "Country", name: "Chile" }}
      whatsappMessage="Hola, noté cambios en la voz en la menopausia y quiero consultar la terapia de voz online."
      faq={faqItems}
      dateModified="2026-12-23"
    >
      <section>
        <h2 className="text-2xl font-bold text-sky-950">Para quién es</h2>
        <p>
          Para adultas que relacionan un cambio de la voz con la menopausia o con otra etapa
          hormonal, y quieren saber qué puede hacer la terapia de voz. El mapa está en{" "}
          <Link href="/voz-online/fonoaudiologa-de-voz-online">
            terapia de voz online para adultos
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Qué se puede decir, y qué no</h2>
        <p>
          Algunas personas cuentan la voz más seca, con menos estabilidad, más ronca o en un tono
          que no reconocen. Esa descripción no es un diagnóstico. Esta consulta no pide exámenes
          hormonales, no indica tratamientos médicos y no afirma que la hormona sea la causa. Eso
          lo conversas con tu médico.
        </p>
        <p>
          La terapia mira lo que sí se puede trabajar por videollamada: cómo tomas aire, si
          aprietas el cuello, si carraspeas y cómo está tu{" "}
          <Link href="/voz-online/higiene-vocal-cuidado-voz">higiene vocal</Link>. No hay un plazo
          prometido para que la voz «vuelva».
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">
          Menopausia no es lo mismo que presbifonía
        </h2>
        <p>
          Si la búsqueda es el cambio de la voz con la edad, la página distinta es{" "}
          <Link href="/voz-online/presbifonia">presbifonía: la voz en la adultez mayor</Link>. Una
          persona puede estar en las dos situaciones. Aun así, la menopausia no se explica como «es
          la edad» y la presbifonía no se trata aquí como un tema hormonal.
        </p>
        <p>
          Si la queja principal es la ronquera, sin importar la etapa, parte también por{" "}
          <Link href="/voz-online/voz-ronca-causas-tratamiento">voz ronca: causas y tratamiento</Link>
          . Esa página no cierra la causa.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Cuándo va primero el otorrino</h2>
        <p>
          Una ronquera de más de dos semanas, sin resfriado, no se atribuye a la menopausia sin
          examen. También si duele hablar o la voz se apaga. El otorrinolaringólogo mira las
          cuerdas. En la{" "}
          <Link href="/voz-online/evaluacion-vocal-online">evaluación vocal online</Link> se
          escucha cómo hablas. Esa hora no reemplaza la nasofibrolaringoscopía.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">¿Hasta qué edad puede cambiar la voz?</h2>
        <p>
          La voz no queda fija en un momento de la vida. Además de los cambios de la infancia y la
          adolescencia, en la adultez puede seguir moviéndose: con etapas hormonales como la
          menopausia, con el uso que le das, con el cansancio o con los años. No hay una edad en la
          que se «cierre».
        </p>
        <p>
          Notar la voz distinta no significa, por sí solo, que algo ande mal. A veces es parte de la
          etapa y se puede convivir con ese cambio. Si dura, te molesta o te limita para trabajar o
          conversar, vale la pena consultar. Los cambios que se asocian a la edad tienen su propia
          página:{" "}
          <Link href="/voz-online/presbifonia">cambios de la voz con la edad (presbifonía)</Link>.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">
          Qué puedes trabajar en terapia de voz online
        </h2>
        <p>El trabajo parte de lo que se escucha en tu forma de hablar y se ajusta a tu día:</p>
        <ul>
          <li>
            <strong>Higiene vocal:</strong> revisar hábitos concretos, como hablar mucho rato
            seguido, subir la voz sobre el ruido o no hacer pausas. Más detalle en{" "}
            <Link href="/voz-online/higiene-vocal-cuidado-voz">cuidado de la voz</Link>.
          </li>
          <li>
            <strong>Respiración al hablar:</strong> coordinar el aire con las frases para no
            terminarlas forzando la voz.
          </li>
          <li>
            <strong>Tensión del cuello:</strong> notar cuándo aprietas el cuello o la mandíbula al
            hablar y practicar formas de hablar con menos esfuerzo.
          </li>
          <li>
            <strong>Carraspeo:</strong> darte cuenta de cuándo aparece y practicar alternativas
            para no convertirlo en costumbre.
          </li>
        </ul>
        <p>
          El punto de partida es la{" "}
          <Link href="/voz-online/evaluacion-vocal-online">evaluación vocal online</Link>. A partir
          de ahí se arma un plan de práctica; no hay un resultado garantizado y cada persona avanza
          a su ritmo.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Si usas la voz en tu trabajo</h2>
        <p>
          Si eres docente o pasas muchas horas hablando —en sala de clases, atención de público,
          reuniones o teléfono—, un cambio de la voz se nota más porque casi no tiene descanso. En
          terapia se mira tu jornada real: cuándo puedes hacer pausas, cómo te haces escuchar sin
          apretar y qué hábitos de{" "}
          <Link href="/voz-online/higiene-vocal-cuidado-voz">higiene vocal</Link> caben en tu
          rutina. El panorama completo del servicio está en{" "}
          <Link href="/voz-online/fonoaudiologa-de-voz-online">
            fonoaudióloga de voz online
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">
          Si además notas sequedad, carraspeo o cansancio
        </h2>
        <p>
          Algunas adultas no describen solo un cambio de tono: cuentan la garganta seca, ganas de
          carraspear o una voz que llega cansada al final del día. En la evaluación se ordena qué
          aparece y en qué momento, sin ponerle una causa por videollamada.
        </p>
        <p>
          Si el carraspeo viene junto con ardor o acidez, la relación entre el estómago y la voz
          está en <Link href="/voz-online/reflujo-y-voz">reflujo y voz</Link>; el reflujo lo ve el
          médico. Si lo que más pesa es que la voz se agota con el uso, revisa{" "}
          <Link href="/voz-online/fatiga-vocal-tratamiento-online">fatiga vocal</Link>. Puede haber
          más de una pista a la vez, y la terapia trabaja los hábitos que sí dependen de cómo usas
          la voz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">
          Qué anotar antes de la primera sesión
        </h2>
        <p>
          No necesitas llegar con un diagnóstico. Sirve más lo que observes durante una semana:
        </p>
        <ul>
          <li>Desde cuándo notas la voz distinta y si el cambio fue de a poco o de golpe.</li>
          <li>
            En qué momento del día está peor: al despertar, después de hablar mucho o en la noche.
          </li>
          <li>
            Cuántas horas hablas en tu jornada y en qué condiciones: ruido, teléfono o sala de
            clases.
          </li>
          <li>Si ya te vio un otorrino y qué te dijo, o si tienes un informe.</li>
        </ul>
        <p>
          Cómo se ordena la hora por videollamada está en{" "}
          <Link href="/voz-online/como-es-la-sesion-de-voz-online">
            cómo es la sesión de voz online
          </Link>
          , y cómo se decide la cantidad de sesiones, en{" "}
          <Link href="/voz-online/cuanto-dura-la-terapia-de-voz">
            cuánto dura la terapia de voz
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-sky-950">Cómo es la atención</h2>
        <p>
          La terapia de voz es en español y por videollamada, con atención desde Chile para adultas
          en todo el país. Si vives fuera de Chile y prefieres trabajar tu voz en español, también
          puedes consultar: el horario se coordina por WhatsApp considerando tu zona horaria, y las
          sesiones se hacen desde tu casa o tu lugar de trabajo.
        </p>
      </section>
    </VoiceClusterPage>
  );
}
