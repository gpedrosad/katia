import Link from "next/link";
import { articleJsonLd, faqJsonLd, GuiaPage, guiaMetadata } from "@/app/guias-padres/guia-ui";
import { whatsappUrl } from "@/lib/site";

const PATH = "/lenguaje-infantil/habla-como-bebe";
const TITLE = "Mi hijo habla como bebé: qué mirar";
const DESCRIPTION =
  "Hablar como bebé no es un diagnóstico: palabras cortadas, pocas frases o un habla que solo entienden en casa. Qué anotar y cuándo evaluar.";

const faqs = [
  {
    question: "¿«Habla como bebé» es un diagnóstico?",
    answer:
      "No. Es la forma en que muchas familias describen un habla más simple de lo que esperaban. Puede ser pronunciación, pocas frases o las dos cosas. La evaluación pone el nombre, si hace falta uno.",
  },
  {
    question: "¿Corregirlo cada vez lo adelanta?",
    answer:
      "Corregir cada frase suele tensar. Puedes repetir tú la palabra completa dentro de la conversación, sin exigirle que la copie al tiro. La página sobre corregir cuando habla mal lo explica con más calma.",
  },
  {
    question: "¿Y si solo lo entendemos en la casa?",
    answer:
      "Eso ya es un dato de claridad, no solo de «tono de bebé». Si personas que no viven con él no lo siguen, conviene evaluar aunque en casa la conversación funcione.",
  },
  {
    question: "¿Hablarle como bebé a mi hijo atrasa su lenguaje?",
    answer:
      "Hablarle con frases cortas, una entonación marcada y repitiendo palabras es una forma cálida de acompañarlo. Lo que conviene evitar es copiar sus errores o festejarlos, porque así escucha el mismo modelo que ya tiene. Devuélvele la palabra bien dicha dentro de la conversación.",
  },
  {
    question: "¿Por qué mi hijo de 7 años habla como bebé?",
    answer:
      "Puede haber sonidos que aún no logra, patrones de simplificación, hábitos como el chupete o la mamadera, o un momento emocional como la llegada de un hermano. Desde la casa es difícil saber cuál pesa más. Si se mantiene, a esa edad conviene una evaluación del habla.",
  },
  {
    question: "¿Debo corregirlo cada vez que habla aniñado?",
    answer:
      "No hace falta. Si es un sonido que no logra, marcárselo a cada rato no le enseña a decirlo y puede tensarlo; si es una voz aniñada que aparece solo en ciertos momentos, respóndele con tu voz habitual y la palabra bien dicha. Anotar cuándo aparece te sirve más que corregirlo cada vez.",
  },
];

export const metadata = guiaMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "mi hijo habla como bebé",
    "hablar como bebé",
    "por qué un niño habla como bebé",
    "habla como guagua",
    "habla infantilizado",
    "pronunciación infantil Chillán",
  ],
});

export default function HablaComoBebePage() {
  return (
    <GuiaPage
      crumbs={[
        { label: "Inicio", href: "/" },
        { label: "Lenguaje infantil", href: "/lenguaje-infantil" },
        { label: "Habla como bebé", href: PATH },
      ]}
      eyebrow="Lenguaje infantil"
      title="Mi hijo habla como bebé"
      lead="Esa frase junta cosas distintas: palabras cortadas, un tono más chico, frases que no aparecen o un habla que solo ustedes descifran. Separarlas cambia lo que conviene observar."
      related={[
        { href: "/lenguaje-infantil", label: "Guías de lenguaje infantil" },
        { href: "/dislalia", label: "Guías de dislalia" },
        { href: "/sintomas/nino-pronuncia-mal-chillan", label: "No se le entiende" },
        { href: "/preguntas/conviene-corregir-cuando-habla-mal", label: "¿Conviene corregirlo?" },
      ]}
      jsonLd={[
        articleJsonLd({
          path: PATH,
          headline: "Mi hijo habla como bebé",
          description: DESCRIPTION,
        }),
        faqJsonLd(faqs),
      ]}
      faqs={faqs}
      imageAlt="Retrato de Katia Domínguez, fonoaudióloga infantil en Chillán, guía habla como bebé"
      ctaTitle="¿El habla de tu hijo se quedó más chica?"
      ctaBody="Dime la edad y un ejemplo de cómo pide algo. Con eso vemos si la duda es de sonidos, de frases o de las dos."
      whatsappHref={whatsappUrl(
        "Hola, siento que mi hijo habla como bebé y quiero una orientación en Chillán",
      )}
      ctaLabel="Consultar por WhatsApp"
      backHref="/lenguaje-infantil"
      backLabel="← Volver a lenguaje infantil"
    >
      <p>
        «Habla como bebé» no es un término de la evaluación. Sirve en la casa y
        se desarma en tres preguntas. ¿Las palabras están cortadas? ¿Hay pocas
        frases para su edad? ¿Lo entiende alguien que no vive con él?
      </p>
      <h2>Tres situaciones que se parecen y no son la misma</h2>
      <ul>
        <li>
          <strong>Palabras recortadas.</strong> Dice «ete» por leche o cambia
          sonidos. Eso se parece más a pronunciación. Sigue en{" "}
          <Link href="/dislalia">dislalia</Link> y en{" "}
          <Link href="/sintomas/nino-pronuncia-mal-chillan">
            no se le entiende al hablar
          </Link>
          .
        </li>
        <li>
          <strong>Pocas frases.</strong> Tiene palabras y no las junta, o junta
          muy poco. Eso está en{" "}
          <Link href="/lenguaje-infantil/dice-palabras-y-no-frases">
            dice palabras y no arma frases
          </Link>
          .
        </li>
        <li>
          <strong>Un tono más chico con personas nuevas.</strong> A veces es
          vergüenza. Si en casa, tranquilo, el habla también se queda corta, no
          lo expliques solo por timidez.
        </li>
      </ul>
      <h2>Qué anotar esta semana</h2>
      <p>
        Elige tres momentos: el desayuno, un juego y una salida. Escribe la
        frase tal como salió, no la traducción. Anota si lo entendió un
        familiar que no está todos los días. Esa nota vale más que decirle
        «habla bien» cada vez que abre la boca. Si quieres el criterio de
        corrección, está en{" "}
        <Link href="/preguntas/conviene-corregir-cuando-habla-mal">
          ¿conviene corregir cuando habla mal?
        </Link>
      </p>
      <p>
        La edad importa, y los hitos están en su{" "}
        <Link href="/recursos/hitos-del-lenguaje-por-edad">guía</Link>. Si ya
        está en el jardín y la educadora también lo nota, no esperes a que el
        habla «se le pase» sin mirarlo. En Chillán puedes pedir la evaluación
        con{" "}
        <Link href="/fonoaudiologa-ninos-chillan">Katia Domínguez</Link>.
      </p>
      <section>
        <h2>¿Está mal hablarle como bebé a tu hijo?</h2>
        <p>
          Depende de qué entiendas por «hablarle como bebé». Con un niño
          pequeño, muchas familias hablan de forma natural con frases cortas,
          una entonación más marcada y repitiendo las mismas palabras en la
          rutina. Esa forma cálida le ayuda a seguir la conversación y no es el
          problema.
        </p>
        <p>
          Otra cosa es copiar sus errores: decirle «ete» porque él lo dice así,
          o celebrar la palabra mal dicha como la gracia de la casa. Ahí el
          modelo que escucha es el mismo que ya tiene. Lo que sí ayuda es
          devolverle la palabra bien dicha dentro de la frase («sí, quieres
          leche»), sin pedirle que la repita ni marcarle el error. Cómo hacerlo
          sin presión está en{" "}
          <Link href="/preguntas/conviene-corregir-cuando-habla-mal">
            ¿conviene corregir cuando habla mal?
          </Link>
        </p>
      </section>
      <section>
        <h2>¿Por qué un niño de 7 años habla como bebé?</h2>
        <p>
          Cuando un niño ya en edad escolar sigue sonando aniñado, no hay una
          sola explicación. Estas son algunas causas posibles, y ninguna se
          confirma o se descarta solo mirando desde la casa:
        </p>
        <ul>
          <li>
            <strong>Sonidos que aún no logra.</strong> Uno o varios sonidos que
            cambia u omite, como en las palabras recortadas de más arriba. Es
            el terreno de la <Link href="/dislalia">dislalia</Link>.
          </li>
          <li>
            <strong>Patrones de simplificación.</strong> No es un sonido
            suelto: acorta palabras o reemplaza grupos de sonidos de forma
            parecida en muchas palabras. Eso se mira como{" "}
            <Link href="/tratamientos/trastorno-fonologico-chillan">
              trastorno fonológico
            </Link>
            .
          </li>
          <li>
            <strong>Hábitos como chupete o mamadera.</strong> Si estuvieron
            presentes por más tiempo, vale la pena contarlo en la evaluación.
            Lo revisamos en{" "}
            <Link href="/guias-padres/chupete-mamadera-y-habla">
              chupete, mamadera y habla
            </Link>
            .
          </li>
          <li>
            <strong>Un momento emocional.</strong> Un cambio en la familia,
            como la llegada de un hermano, a veces coincide con un habla más
            chica. Si además otro hermano contesta por él, mira{" "}
            <Link href="/guias-padres/cuando-el-hermano-habla-por-el">
              cuando el hermano habla por él
            </Link>
            .
          </li>
        </ul>
        <p>
          A esta edad, si el habla aniñada se mantiene en el tiempo y no es
          algo de un momento puntual, conviene una{" "}
          <Link href="/servicios/evaluacion-del-habla-infantil-chillan">
            evaluación del habla
          </Link>{" "}
          en vez de seguir esperando. Lleva las notas de la semana que
          describimos arriba.
        </p>
      </section>
      <section>
        <h2>¿Es pronunciación o es una forma de pedir atención?</h2>
        <p>
          Una pista práctica es mirar dónde aparece. Si el mismo sonido le
          cuesta en todo contexto (jugando, contando algo, tranquilo o
          apurado), se parece más a pronunciación. Si habla claro la mayor
          parte del día y cambia a una voz aniñada solo en ciertos momentos,
          por ejemplo al pedir algo o cuando está cansado, puede tener más que
          ver con cómo busca cercanía.
        </p>
        <p>
          Esto orienta, no diagnostica: las dos cosas pueden mezclarse. Si no
          sabes a quién consultar primero, revisa{" "}
          <Link href="/preguntas/fonoaudiologo-o-psicologo">
            ¿fonoaudiólogo o psicólogo?
          </Link>
        </p>
      </section>
    </GuiaPage>
  );
}
