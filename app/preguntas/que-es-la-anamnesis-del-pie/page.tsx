import Link from "next/link";
import { PreguntaArticle } from "@/app/preguntas/_components/PreguntaArticle";
import { guiaMetadata } from "@/app/guias-padres/guia-ui";

const PATH = "/preguntas/que-es-la-anamnesis-del-pie";
const TITLE = "¿Qué es la anamnesis del PIE? Guía para padres";
const DESCRIPTION =
  "La anamnesis es la entrevista sobre la historia de tu hijo. En el PIE la organiza el colegio. Qué es, cómo prepararte y en qué se diferencia del informe.";

export const metadata = guiaMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "anamnesis pie",
    "anamnesis PIE colegio",
    "qué es la anamnesis",
    "anamnesis para el colegio",
    "anamnesis e informe fonoaudiológico",
  ],
});

const answer =
  "La anamnesis es la historia del niño o niña contada por la familia: desarrollo, salud general, audición, historia escolar y lo que hoy les preocupa. En el PIE la organiza el establecimiento. El colegio informa cómo, cuándo y con qué documento. No es la evaluación ni el informe fonoaudiológico.";

export default function QueEsLaAnamnesisDelPiePage() {
  return (
    <PreguntaArticle
      path={PATH}
      crumb="Anamnesis PIE"
      title={TITLE}
      answer={answer}
      whatsappMessage="Hola, el colegio me pidió una anamnesis para el PIE. Busco evaluación o informe fonoaudiológico en Chillán"
      ctaLabel="Agendar la evaluación por WhatsApp"
      related={[
        {
          href: "/servicios/informe-fonoaudiologico-pie-chillan",
          label: "Informe para el PIE",
        },
        {
          href: "/servicios/evaluacion-fonoaudiologica",
          label: "Evaluación fonoaudiológica",
        },
        {
          href: "/recursos/primera-evaluacion-fonoaudiologica-infantil",
          label: "Primera evaluación fonoaudiológica",
        },
        {
          href: "/preguntas/el-colegio-pidio-un-informe",
          label: "El colegio pidió un informe",
        },
        {
          href: "/agendar-hora-fonoaudiologo-infantil-chillan",
          label: "Agendar la evaluación",
        },
      ]}
      tambien={[
        "/preguntas/el-pie-reemplaza-la-terapia",
        "/preguntas/el-colegio-pidio-un-informe",
        "/preguntas/que-preguntar-en-la-primera-visita",
      ]}
      faqs={[
        {
          question: "¿Quién hace la anamnesis del PIE?",
          answer:
            "Lo define el colegio. El establecimiento informa quién la hace y cómo. La familia aporta la historia: lo que sabe del desarrollo, la salud y el paso por el jardín o el colegio. Si algo no queda claro, pregunta antes de la reunión.",
        },
        {
          question: "¿Tengo que llevar un informe fonoaudiológico a la anamnesis?",
          answer:
            "Depende de lo que pida el colegio. Si ya tienes informes previos, llévalos. Si te piden una evaluación fonoaudiológica, esa es otra instancia: entrevista, observación, pruebas según la edad y una devolución.",
        },
        {
          question: "¿Qué hago si no recuerdo cuándo empezó a hablar?",
          answer:
            "Cuenta lo que recuerdas. Fotos, videos o los registros de los controles de salud pueden ayudarte. Decir «no lo recuerdo» es mejor que adivinar una fecha.",
        },
        {
          question: "¿La entrevista de la consulta es la misma anamnesis del colegio?",
          answer:
            "No. La evaluación en la consulta de Katia Domínguez parte con su propia entrevista con la familia: motivo de consulta, historia del niño y expectativas. Es parte de esa evaluación. No reemplaza lo que el colegio te pida completar.",
        },
      ]}
    >
      <h2>Qué es una anamnesis</h2>
      <p>
        La anamnesis es la historia del niño o niña contada por la familia. Se
        recoge en una entrevista o queda registrada en un documento. Ordena lo
        que ha pasado desde que nació hasta hoy.
      </p>
      <p>
        Toca categorías generales: el desarrollo, la salud general, la
        audición, la historia escolar y lo que hoy le preocupa a la familia. No
        es una prueba para tu hijo. Es lo que tú sabes de su historia.
      </p>

      <h2>La anamnesis en el PIE</h2>
      <p>
        Cuando el colegio la pide para el PIE, la organiza el establecimiento.
        Es el colegio quien te informa cómo se hace, cuándo y con qué
        documento. Si algo no queda claro, pregunta directamente ahí.
      </p>
      <p>
        Katia Domínguez no es el PIE del colegio ni atiende dentro del
        establecimiento. Si además te pidieron un informe, parte por{" "}
        <Link href="/preguntas/el-colegio-pidio-un-informe">
          el colegio pidió un informe
        </Link>
        . Si la duda es si el apoyo del colegio alcanza solo, revisa{" "}
        <Link href="/preguntas/el-pie-reemplaza-la-terapia">
          ¿el PIE reemplaza la terapia particular?
        </Link>
        .
      </p>

      <h2>Cómo prepararte</h2>
      <p>No necesitas saberlo todo de memoria. Ayuda tener a mano:</p>
      <ul>
        <li>Informes previos, si los hay, de cualquier profesional.</li>
        <li>Los registros de los controles de salud.</li>
        <li>
          Los comentarios de la educadora o la profesora, escritos o como los
          recuerdes.
        </li>
        <li>Una lista corta de lo que te preocupa hoy.</li>
      </ul>
      <p>
        Anota ejemplos concretos de lo que ves en casa. «No se le entiende»
        dice poco. «Pide agua y su hermano tiene que traducir» dice mucho más.
        Si no recuerdas una fecha, dilo. Es mejor que adivinar.
      </p>

      <h2>Anamnesis, evaluación e informe: no son lo mismo</h2>
      <p>
        La anamnesis es la historia. La evaluación fonoaudiológica es otra
        cosa. En la consulta de Katia parte con una entrevista con la familia:
        motivo de consulta, historia del niño y expectativas. Sigue con
        observación, pruebas adaptadas a la edad y una devolución. El detalle
        está en{" "}
        <Link href="/servicios/evaluacion-fonoaudiologica">
          evaluación fonoaudiológica
        </Link>{" "}
        y en{" "}
        <Link href="/recursos/primera-evaluacion-fonoaudiologica-infantil">
          la primera evaluación fonoaudiológica infantil
        </Link>
        .
      </p>
      <p>
        El informe fonoaudiológico viene después de evaluar. Documenta lo que
        se vio. Katia lo redacta cuando el colegio, el PIE o una escuela de
        lenguaje lo piden. Se explica en{" "}
        <Link href="/servicios/informe-fonoaudiologico-pie-chillan">
          informe fonoaudiológico para el PIE
        </Link>
        . La anamnesis del colegio no reemplaza la evaluación. La evaluación
        tampoco reemplaza lo que el colegio te pida completar.
      </p>

      <h2>Qué no decide esta página</h2>
      <p>
        No lista requisitos, cupos, plazos ni formularios. Eso lo informa el
        establecimiento. Tampoco dice si tu hijo entra o no al PIE. Si en los
        papeles aparece TEL o TDL, las definiciones están en el glosario de{" "}
        <Link href="/glosario/tel">TEL</Link> y de{" "}
        <Link href="/glosario/tdl">TDL</Link>.
      </p>

      <h2>Cómo pedir la evaluación o el informe en Chillán</h2>
      <p>
        La consulta es presencial en Chillán. Lo que preparaste para la
        anamnesis te sirve también para la entrevista inicial. El informe se
        explica en{" "}
        <Link href="/servicios/informe-fonoaudiologico-pie-chillan">
          informe fonoaudiológico PIE en Chillán
        </Link>{" "}
        y la hora se pide en{" "}
        <Link href="/agendar-hora-fonoaudiologo-infantil-chillan">
          agendar hora en Chillán
        </Link>
        . Para ordenar tus dudas antes de ir, mira{" "}
        <Link href="/preguntas/que-preguntar-en-la-primera-visita">
          qué preguntar en la primera visita
        </Link>
        .
      </p>
    </PreguntaArticle>
  );
}
