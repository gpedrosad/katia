import Link from "next/link";
import { PreguntaArticle } from "@/app/preguntas/_components/PreguntaArticle";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/preguntas/que-hace-un-fonoaudiologo-infantil";
const TITLE = "¿Qué hace un fonoaudiólogo infantil? Evaluación y terapia";
const DESCRIPTION =
  "Evalúa y trata cómo tu hijo comprende, arma frases y pronuncia. Fonoaudióloga infantil en Chillán, presencial: primera hora, evaluación e informe.";

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "qué hace un fonoaudiólogo infantil",
    "fonoaudiólogo infantil",
    "qué es una fonoaudióloga infantil",
    "fonoaudióloga infantil Chillán",
    "evaluación de lenguaje",
    "terapia de habla",
  ],
  ogType: "article",
});

const answer =
  "Un fonoaudiólogo infantil evalúa y trata cómo tu hijo comprende, arma frases y pronuncia. Una fonoaudióloga infantil hace ese mismo trabajo. En Chillán, Katia Domínguez lo hace de forma presencial: la primera hora es una evaluación con informe y, si hace falta, un plan de terapia.";

const queEs =
  "Una fonoaudióloga infantil evalúa y trata cómo un niño comprende, arma frases y pronuncia. En Chillán, Katia Domínguez lo hace de forma presencial. La primera hora es una evaluación con informe y, si hace falta, un plan de terapia.";

export default function QueHaceUnFonoaudiologoInfantilPage() {
  return (
    <PreguntaArticle
      path={PATH}
      crumb="Qué hace"
      title={TITLE}
      answer={answer}
      whatsappMessage="Hola, quiero saber qué hace la fonoaudióloga infantil y agendar una evaluación en Chillán"
      ctaLabel="Agendar evaluación por WhatsApp"
      related={[
        { href: "/servicios", label: "Servicios de fonoaudiología" },
        {
          href: "/servicios/evaluacion-fonoaudiologica",
          label: "Evaluación fonoaudiológica",
        },
        {
          href: "/servicios/terapia-lenguaje-infantil",
          label: "Terapia de lenguaje infantil",
        },
        {
          href: "/sobre-katia-dominguez-fonoaudiologa-chillan",
          label: "Sobre Katia Domínguez",
        },
        {
          href: "/glosario/logopeda",
          label: "¿Logopeda y fonoaudiólogo son lo mismo?",
        },
        {
          href: "/preguntas/necesito-orden-medica-para-fonoaudiologo",
          label: "¿Necesito orden médica?",
        },
        {
          href: "/voz-online/fonoaudiologa-de-voz-online",
          label: "Fonoaudióloga de voz online (adultos)",
        },
      ]}
      tambien={[
        "/preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo",
        "/preguntas/puedo-pedir-solo-una-evaluacion",
        "/preguntas/que-preguntar-en-la-primera-visita",
        "/preguntas/necesito-orden-medica-para-fonoaudiologo",
      ]}
      faqs={[
        {
          question: "¿Qué es una fonoaudióloga infantil?",
          answer: queEs,
        },
        {
          question: "¿Atiende solo a niños que no hablan?",
          answer:
            "No. También consulta quien habla y no se le entiende, quien comprende poco, quien no arma frases o quien ya está en el colegio y le cuesta leer o escribir. El motivo lo cuentas tú al escribir.",
        },
        {
          question: "¿La primera hora ya es terapia?",
          answer:
            "La primera hora es una evaluación: entrevista contigo, observación, pruebas según la edad y una devolución preliminar. El informe y la decisión de terapia vienen después de esa sesión.",
        },
        {
          question: "¿Dónde es la atención infantil?",
          answer:
            "La fonoaudiología infantil de Katia Domínguez es presencial en Chillán, de lunes a viernes, de 10:00 a 18:00. La hora se coordina por WhatsApp.",
        },
        {
          question: "¿Qué hace un fonoaudiólogo?",
          answer:
            "La fonoaudiología trabaja la comunicación humana en niños y adultos: lenguaje, habla, voz y fluidez, entre otras áreas. Un fonoaudiólogo infantil se enfoca en niños. En este sitio, la atención infantil es presencial en Chillán y la terapia de voz para adultos es online.",
        },
        {
          question: "¿Fonoaudiólogo infantil y logopeda son lo mismo?",
          answer:
            "Se refieren a la misma área profesional. En Chile se dice fonoaudiólogo o fonoaudióloga; en España se usa logopeda. Si buscas logopeda infantil en Chillán, lo que corresponde es una fonoaudióloga infantil.",
        },
        {
          question: "¿Necesito orden médica para ir a la fonoaudióloga infantil?",
          answer:
            "Depende de tu caso y de cómo vayas a costear la atención. Para coordinar una hora puedes escribir por WhatsApp y contar el motivo. Las situaciones en que se pide una orden se explican en la pregunta «¿Necesito orden médica para ir al fonoaudiólogo?» de esta misma sección.",
        },
        {
          question: "¿Qué es la fonoaudiología infantil?",
          answer:
            "Es la parte de la fonoaudiología que trabaja con niños: lenguaje, habla, lectoescritura y comunicación, entre otras áreas. Parte con una evaluación y, si hace falta, sigue con terapia. En Chillán, Katia Domínguez la atiende de forma presencial.",
        },
        {
          question: "¿Qué hace un fonoaudiólogo con adultos?",
          answer:
            "La fonoaudiología también trabaja con adultos, por ejemplo en la voz. En este sitio, la línea de adultos es la terapia de voz online. La atención de niños es presencial en Chillán.",
        },
      ]}
    >
      <h2>¿Qué es una fonoaudióloga infantil?</h2>
      <p>{queEs}</p>
      <h2>Áreas que trabaja una fonoaudióloga infantil</h2>
      <p>
        El trabajo se ordena por áreas, aunque en un mismo niño pueden
        mezclarse. La primera es el lenguaje: comprender lo que le dicen,
        sumar vocabulario y armar frases cada vez más completas. Ahí entran
        el{" "}
        <Link href="/tratamientos/retraso-del-lenguaje-chillan">
          retraso del lenguaje
        </Link>
        , el{" "}
        <Link href="/tratamientos/tel-trastorno-especifico-lenguaje-chillan">
          TEL
        </Link>{" "}
        y, en niños más pequeños, la{" "}
        <Link href="/servicios/estimulacion-temprana-del-lenguaje-chillan">
          estimulación temprana del lenguaje
        </Link>
        .
      </p>
      <p>
        Otra área es el habla y la pronunciación: que los sonidos salgan
        claros y que otras personas puedan entenderlo. Según lo que se
        observe, puede tratarse de una{" "}
        <Link href="/tratamientos/dislalia-infantil-chillan">dislalia</Link>,
        un{" "}
        <Link href="/tratamientos/trastorno-fonologico-chillan">
          trastorno fonológico
        </Link>{" "}
        o una{" "}
        <Link href="/tratamientos/apraxia-del-habla-infantil-chillan">
          apraxia del habla
        </Link>
        . El conjunto se explica en{" "}
        <Link href="/servicios/terapia-del-habla-infantil-chillan">
          terapia del habla infantil
        </Link>
        .
      </p>
      <p>
        También se trabaja la{" "}
        <Link href="/servicios/conciencia-fonologica-chillan">
          conciencia fonológica
        </Link>
        , es decir, reconocer y jugar con los sonidos de las palabras, algo
        que acompaña el aprendizaje de la lectura. Cuando tu hijo ya está en
        el colegio y le cuesta leer o escribir, el foco pasa a la{" "}
        <Link href="/servicios/dificultades-lectoescritura">
          lectoescritura
        </Link>
        .
      </p>
      <p>
        Además se apoya la{" "}
        <Link href="/servicios/tea-trastorno-espectro-autista">
          comunicación en niños con TEA
        </Link>{" "}
        y la fluidez del habla cuando aparece{" "}
        <Link href="/tartamudez">tartamudez</Link>.
      </p>
      <h2>¿Qué hace un fonoaudiólogo en general?</h2>
      <p>
        La fonoaudiología trabaja la comunicación humana en niños y adultos.
        En términos generales, un fonoaudiólogo evalúa y trata el lenguaje,
        el habla, la voz y la fluidez, y según su área de trabajo también
        puede abordar aspectos relacionados con la audición o con los
        movimientos de la boca y la cara (
        <Link href="/glosario/praxias-orofaciales">praxias orofaciales</Link>
        ). Cada profesional suele dedicarse a algunas de estas áreas y a un
        grupo de edad.
      </p>
      <p>
        En este sitio hay dos líneas: la fonoaudiología infantil, presencial
        en Chillán, y la terapia de voz para adultos, que es online. Si la
        consulta es por tu propia voz, revisa la página de{" "}
        <Link href="/voz-online/fonoaudiologa-de-voz-online">
          fonoaudióloga de voz online
        </Link>
        .
      </p>
      <h2>Cuándo consultar con una fonoaudióloga infantil</h2>
      <p>
        Algunas señales generales que suelen llevar a pedir una evaluación:
      </p>
      <ul>
        <li>
          En la casa se le entiende, pero fuera de ella cuesta seguirlo
          cuando habla (
          <Link href="/dislalia/lo-entienden-en-casa-no-afuera">
            lo entienden en casa y no afuera
          </Link>
          ).
        </li>
        <li>
          Parece comprender poco lo que le dicen o le cuesta seguir
          instrucciones (
          <Link href="/sintomas/mi-hijo-no-comprende-chillan">
            mi hijo no comprende
          </Link>
          ).
        </li>
        <li>
          No arma frases como otros niños de su edad (
          <Link href="/sintomas/hijo-no-arma-frases-chillan">
            no arma frases
          </Link>
          ).
        </li>
        <li>
          El jardín o el colegio sugirió una evaluación (
          <Link href="/preguntas/el-jardin-me-derivo-a-fonoaudiologia">
            el jardín me derivó a fonoaudiología
          </Link>
          ).
        </li>
        <li>
          Ya está en el colegio y le cuesta leer o escribir (
          <Link href="/lectoescritura/le-cuesta-leer-en-primero">
            le cuesta leer en primero
          </Link>
          ).
        </li>
      </ul>
      <p>
        Para revisar tu caso con más calma, lee{" "}
        <Link href="/preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo">
          cuándo llevar a mi hijo al fonoaudiólogo
        </Link>{" "}
        y la guía de{" "}
        <Link href="/recursos/senales-de-alerta-del-lenguaje-y-habla">
          señales de alerta del lenguaje y el habla
        </Link>
        . Los{" "}
        <Link href="/recursos/hitos-del-lenguaje-por-edad">
          hitos del lenguaje por edad
        </Link>{" "}
        sirven como orientación general, no como diagnóstico.
      </p>
      <h2>Qué se mira en la evaluación</h2>
      <p>
        La consulta parte por lo que tú ves en la casa y por lo que comenta el
        jardín o el colegio. En la sesión se observa cómo tu hijo se comunica
        cuando juega y cuando le piden algo, y se eligen pruebas según la edad
        y el motivo. No es el mismo trabajo si la duda es el vocabulario, la
        comprensión, la pronunciación o la lectura.
      </p>
      <p>
        En lenguaje se mira si entiende lo que le dicen, cuántas ideas logra
        armar y cómo usa las frases en una situación real. En habla se mira si
        los sonidos salen claros y si una persona que no vive con él puede
        seguirlo. Si ya lee o escribe, también puede revisarse la conciencia
        fonológica y la lectoescritura. El detalle de cada vía está en la{" "}
        <Link href="/servicios/evaluacion-del-lenguaje-infantil-chillan">
          evaluación del lenguaje
        </Link>{" "}
        y en la{" "}
        <Link href="/servicios/evaluacion-del-habla-infantil-chillan">
          evaluación del habla
        </Link>
        .
      </p>
      <h2>Qué puede venir después</h2>
      <p>
        Con lo observado se elabora un informe: qué se vio, qué está firme y
        qué conviene apoyar. A veces el paso siguiente es orientación para la
        casa. A veces es terapia de lenguaje, terapia del habla o un trabajo
        de lectoescritura. También hay consultas por retraso del lenguaje,
        retraso del habla, TEL, dislalia, trastorno fonológico, apraxia del
        habla o comunicación en niños con TEA. Cada una tiene su página de
        tratamiento porque el plan no es el mismo.
      </p>
      <p>
        Katia Domínguez lleva más de 20 años en trastornos del habla infantil.
        La atención de niños es presencial en Chillán. Si el colegio pide un
        documento para el PIE o para una escuela de lenguaje, ese informe se
        explica en la página de{" "}
        <Link href="/servicios/informe-fonoaudiologico-pie-chillan">
          informe fonoaudiológico
        </Link>
        .
      </p>
      <h2>Fonoaudiología infantil: qué es y qué abarca</h2>
      <p>
        Un fonoaudiólogo o una fonoaudióloga infantil es el profesional de la
        comunicación que trabaja con niños. También se le dice fono infantil o
        fonoaudiólogo pediátrico. La fonoaudiología infantil abarca, entre
        otras áreas, el lenguaje, el habla, la lectoescritura y la
        comunicación.
      </p>
      <p>
        Cada área tiene su puerta de entrada. Si tu duda es de lenguaje, lee{" "}
        <Link href="/preguntas/hay-que-esperar-a-los-4-anos">
          ¿hay que esperar a los 4 años?
        </Link>
        . Si es de habla, mira{" "}
        <Link href="/preguntas/a-que-edad-se-le-entiende">
          ¿a qué edad se le entiende lo que dice?
        </Link>{" "}
        o{" "}
        <Link href="/preguntas/es-normal-no-pronunciar-la-r-a-los-4">
          ¿es normal no pronunciar la r a los 4?
        </Link>
        . Si es lectoescritura, revisa{" "}
        <Link href="/preguntas/es-tarde-consultar-en-basica">
          ¿es tarde consultar en básica?
        </Link>
        . Si es la comunicación con otros, está{" "}
        <Link href="/preguntas/habla-en-casa-y-calla-en-el-jardin">
          habla en casa y calla en el jardín
        </Link>
        . Y si no sabes a quién consultar, parte por{" "}
        <Link href="/preguntas/fonoaudiologo-o-psicologo">
          ¿fonoaudiólogo o psicólogo?
        </Link>
        .
      </p>
      <h2>¿Y con adultos?</h2>
      <p>
        La fonoaudiología no es solo infantil. Con adultos también trabaja, por
        ejemplo, la voz. Katia Domínguez atiende voz online para adultos; la
        atención de niños sigue siendo presencial en Chillán. Esa línea está
        en{" "}
        <Link href="/voz-online/fonoaudiologa-de-voz-online">
          fonoaudióloga de voz online
        </Link>
        .
      </p>
      <h2>Qué haces tú en ese proceso</h2>
      <p>
        Tú cuentas la historia: desde cuándo lo notas, en qué momentos se
        entiende mejor y qué dijo la educadora. Entre sesiones, si hay
        terapia, la práctica entra en la rutina. No se trata de convertir la
        casa en una clase. La guía de{" "}
        <Link href="/recursos/estimular-lenguaje-en-casa">
          terapia de lenguaje en casa
        </Link>{" "}
        ordena esa idea para el día a día.
      </p>
      <p>
        Si quieres ver el conjunto de la consulta antes de escribir, entra a{" "}
        <Link href="/fonoaudiologa-ninos-chillan">
          fonoaudióloga infantil en Chillán
        </Link>
        . Ahí está el recorrido de evaluación, informe y terapia.
      </p>
    </PreguntaArticle>
  );
}
