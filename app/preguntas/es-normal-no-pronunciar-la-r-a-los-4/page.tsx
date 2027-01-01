import Link from "next/link";
import { PreguntaArticle } from "@/app/preguntas/_components/PreguntaArticle";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/preguntas/es-normal-no-pronunciar-la-r-a-los-4";
const TITLE = "¿A qué edad se pronuncia la R? Qué esperar a los 4 años";
const H1 = "No pronunciar la R a los 4 puede ser normal";
const DESCRIPTION =
  "La erre fuerte puede llegar después que otros sonidos. Qué mirar si tu hijo de 4 años no la dice, y cuándo conviene pedir una evaluación en Chillán.";

export const metadata = buildPageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "niño de 4 años no pronuncia la r",
    "es normal no pronunciar la r a los 4",
    "es normal no decir la r a los 4",
    "dislalia Chillán",
    "pronunciación infantil",
  ],
  ogType: "article",
});

const answer =
  "Puede ser normal si a los 4 años la erre fuerte es el único sonido que falta y el resto del habla se entiende. Ese sonido puede consolidarse hacia los 5 o 6 años. Si cambian varios sonidos, cuesta entenderlo o se frustra al hablar, conviene evaluarlo en Chillán.";

export default function ErreALosCuatroPage() {
  return (
    <PreguntaArticle
      path={PATH}
      crumb="La R a los 4 años"
      title={H1}
      faqQuestion="¿Es normal no pronunciar la R a los 4 años?"
      answer={answer}
      whatsappMessage="Hola, mi hijo de 4 años no pronuncia la R y quiero una evaluación en Chillán"
      ctaLabel="Consultar el habla por WhatsApp"
      related={[
        {
          href: "/sintomas/nino-pronuncia-mal-chillan",
          label: "No se le entiende al hablar",
        },
        { href: "/glosario/dislalia", label: "Qué es la dislalia" },
        {
          href: "/tratamientos/dislalia-infantil-chillan",
          label: "Tratamiento de dislalia",
        },
        {
          href: "/recursos/hitos-del-lenguaje-por-edad",
          label: "Hitos del lenguaje por edad",
        },
        {
          href: "/servicios/terapia-del-habla-infantil-chillan",
          label: "Terapia del habla",
        },
      ]}
      tambien={[
        "/preguntas/conviene-corregir-cuando-habla-mal",
        "/preguntas/cuando-llevar-a-mi-hijo-al-fonoaudiologo",
        "/preguntas/puedo-pedir-solo-una-evaluacion",
        "/preguntas/hay-que-esperar-a-los-4-anos",
      ]}
      faqs={[
        {
          question: "¿Y si dice «pero» en vez de «perro» y lo demás está claro?",
          answer:
            "Ese ejemplo se parece a una dificultad de un sonido, la erre, con el resto de la palabra reconocible. Aun así, la evaluación confirma si es solo ese fonema o si hay un patrón más amplio.",
        },
        {
          question: "¿Corregir la erre en la casa la adelanta?",
          answer:
            "Corregir cada vez que aparece suele tensar al niño. Puedes repetir tú la palabra bien, dentro de la conversación, sin exigirle que la copie en el momento. El trabajo del sonido, si hace falta, se hace en terapia.",
        },
        {
          question: "¿Dónde está la referencia de los 5 o 6 años?",
          answer:
            "En la guía de hitos del lenguaje: algunos sonidos complejos, como la erre fuerte, pueden consolidarse hacia los 5 o 6 años. Si a los 4 el habla es poco inteligible, esa misma guía recomienda evaluar.",
        },
        {
          question: "¿A qué edad se pronuncia la R?",
          answer:
            "Como referencia práctica, la erre fuerte, la de «perro», puede consolidarse hacia los 5 o 6 años. Hacia los 4 la mayoría de los sonidos suele estar más consolidada. Cada niño tiene su ritmo, así que la edad orienta, pero no reemplaza mirar el habla completa.",
        },
        {
          question: "¿Hasta qué edad es normal no pronunciar la R?",
          answer:
            "Si la erre fuerte es el único sonido que falta y el resto del habla se entiende, puede consolidarse hacia los 5 o 6 años. Si pasada esa edad sigue sin aparecer, o si antes hay varios sonidos cambiados y cuesta entenderlo, conviene una evaluación del habla.",
        },
        {
          question: "¿Es lo mismo no decir la R que no decir la RR?",
          answer:
            "No. La R suave de «pera» y la erre fuerte de «perro» son sonidos distintos y en la evaluación se miran por separado. Por eso ayuda contar cuál de las dos cambia, con una palabra de ejemplo.",
        },
      ]}
    >
      <h2>Una erre no es lo mismo que un habla confusa</h2>
      <p>
        A los 4 años muchos padres escuchan «peo» por perro, o una erre que
        sale como otra consonante, y el resto de la frase se entiende en la
        casa y también afuera. En la guía de hitos eso se describe así: es
        esperable que algunos sonidos complejos, como la erre fuerte, se
        consoliden recién hacia los 5 o 6 años. La página de pronunciación lo
        resume en una frase: puede ser, y conviene intervenir cuando hay
        muchos sonidos afectados y la inteligibilidad es baja.
      </p>
      <p>
        El panorama cambia si a los 4 años no es solo la erre. Si también se
        caen otras consonantes, si solo la familia lo entiende o si evita
        hablar porque no lo siguen, ya no estás frente a un único sonido
        tardío. Ahí la evaluación del habla ordena si se trata de dislalia, de
        un trastorno fonológico o de otra dificultad de articulación. La
        diferencia entre dislalia y trastorno fonológico está explicada en la{" "}
        <Link href="/comparaciones/dislalia-vs-trastorno-fonologico">
          comparación
        </Link>
        .
      </p>
      <h2>Qué anotar antes de la hora</h2>
      <ul>
        <li>Si la erre es el único sonido que cambia.</li>
        <li>Si lo entienden personas que no viven con él.</li>
        <li>Si se enoja, se calla o deja de intentar la palabra.</li>
        <li>Si el jardín ya lo comentó en la sala.</li>
      </ul>
      <p>
        Con esos cuatro datos la primera sesión parte más clara. No hace falta
        entrenar la erre en la casa durante la semana previa. Llega descansado
        y con ejemplos reales: una palabra, una frase, una situación.
      </p>
      <h2>¿A qué edad se pronuncia la R?</h2>
      <p>
        No hay una edad exacta que sirva para todos, pero sí una referencia
        práctica: la erre fuerte, la de «perro» o «ratón», puede consolidarse
        hacia los 5 o 6 años. Hacia los 4, la mayoría de los sonidos del
        español suele estar más consolidada, y por eso a esa edad se mira el
        habla completa más que una sola letra. Cada niño tiene su ritmo; la
        referencia sirve para orientarte, no como plazo fijo.
      </p>
      <p>
        Además, «la R» no es un solo sonido. La R suave de «pera» y la erre
        fuerte de «perro» son sonidos distintos y no se miran igual: un niño
        puede decir uno y todavía no el otro. Cuando consultes, cuenta cuál de
        las dos es la que cambia y da una palabra de ejemplo. Si quieres ver
        cómo se mira la claridad del habla en general, revisa{" "}
        <Link href="/preguntas/a-que-edad-se-le-entiende">
          a qué edad se le entiende a un niño
        </Link>
        .
      </p>
      <h2>Mi hijo no pronuncia la R: cuándo consultar</h2>
      <p>
        Si tu hijo o tu hija no pronuncia la R, lo primero es mirar si es solo
        ese sonido. Conviene consultar cuando no es solo la R y varios sonidos
        cambian, cuando cuesta entenderlo fuera de la casa, cuando se frustra
        o evita hablar, o cuando pasados los 5 o 6 años la erre sigue sin
        aparecer. Lo de entenderlo solo en familia está desarrollado en{" "}
        <Link href="/dislalia/lo-entienden-en-casa-no-afuera">
          lo entienden en casa pero no afuera
        </Link>
        .
      </p>
      <p>
        Una{" "}
        <Link href="/servicios/evaluacion-fonoaudiologica">
          evaluación fonoaudiológica en Chillán
        </Link>{" "}
        ordena si se trata de una{" "}
        <Link href="/dislalia">dislalia</Link> o de otra cosa. Si tu duda es
        si conviene esperar un poco más antes de pedir hora, está tratada en{" "}
        <Link href="/preguntas/hay-que-esperar-a-los-4-anos">
          hay que esperar a los 4 años
        </Link>
        .
      </p>
      <h2>¿Hasta qué edad es normal no decir la R?</h2>
      <p>
        Como referencia práctica, la erre fuerte puede tardar hasta los 5 o 6
        años en consolidarse, siempre que sea el único sonido que falta y el
        resto del habla se entienda. No es un corte exacto: si después de los
        4 o 5 años hay varios errores y cuesta entenderlo, conviene evaluar sin
        esperar a esa edad, como se explica en{" "}
        <Link href="/dislalia/cambia-sonidos-al-hablar">
          cambia sonidos al hablar
        </Link>
        . Y si pasados los 5 o 6 años la erre sigue sin aparecer, lo indicado
        es consultar en vez de seguir esperando.
      </p>
      <p>
        Mientras tanto, en la casa no hace falta exigirle la palabra. Cómo
        acompañar sin corregir a cada rato está en{" "}
        <Link href="/preguntas/conviene-corregir-cuando-habla-mal">
          conviene corregir cuando habla mal
        </Link>
        .
      </p>
      <h2>Dónde seguir leyendo</h2>
      <p>
        Si el problema es que en general no se le entiende, entra a{" "}
        <Link href="/sintomas/nino-pronuncia-mal-chillan">
          no se le entiende al hablar
        </Link>
        . Si quieres el nombre del cuadro cuando el error es de sonidos, está
        en el <Link href="/glosario/dislalia">glosario de dislalia</Link> y el
        tratamiento presencial en{" "}
        <Link href="/tratamientos/dislalia-infantil-chillan">
          dislalia infantil en Chillán
        </Link>
        .
      </p>
      <p>
        La consulta de niños es con{" "}
        <Link href="/fonoaudiologa-ninos-chillan">
          Katia Domínguez, fonoaudióloga infantil en Chillán
        </Link>
        . Escribe la edad y si la erre es lo único que te preocupa o si hay
        más sonidos.
      </p>
    </PreguntaArticle>
  );
}
