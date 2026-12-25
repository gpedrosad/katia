import Link from "next/link";
import { articleJsonLd, faqJsonLd, GuiaPage, guiaMetadata } from "@/app/guias-padres/guia-ui";
import { whatsappUrl } from "@/lib/site";

const PATH = "/lectoescritura/habilidades-de-conciencia-fonologica";
const TITLE = "Habilidades de conciencia fonológica y fonémica";
const DESCRIPTION =
  "Las habilidades de conciencia fonológica por nivel: palabra, sílaba, rima y fonema, con ejemplos y juegos para casa. Evaluación en Chillán.";

const faqs = [
  {
    question: "¿Cuáles son las habilidades de conciencia fonológica?",
    answer:
      "Una forma práctica de ordenarlas es por nivel: palabra (separar una frase en palabras), sílaba (dividir, juntar o quitar sílabas), rima e intrasilábica (notar palabras que terminan o empiezan igual) y fonema (cada sonido por separado, que es la conciencia fonémica).",
  },
  {
    question: "¿Qué es la conciencia fonémica?",
    answer:
      "Es la parte de la conciencia fonológica que trabaja con los fonemas, los sonidos individuales de una palabra: notar que «sol» tiene tres sonidos o qué queda si le quitas el primero. Un fonema es un sonido, no una letra.",
  },
  {
    question: "¿Conciencia fonológica y conciencia fonémica son lo mismo?",
    answer:
      "No exactamente: una está dentro de la otra. La conciencia fonológica es el paraguas e incluye palabras, sílabas, rimas y fonemas. La conciencia fonémica es solo el nivel más fino, el de cada sonido por separado. Contar las palmas de «mariposa» es conciencia fonológica; notar que «sol» tiene tres sonidos es conciencia fonémica.",
  },
  {
    question: "¿Por qué se trabaja con sonidos y no con el nombre de las letras?",
    answer:
      "Porque para leer se unen sonidos, no nombres. Si dices «eme» y «a», no se forma «ma»; si dices /mmm/ y /a/, sí. Además, una letra no siempre es un sonido: en «hoja» la «h» no suena y en «queso» la «qu» es un solo sonido. Por eso primero se juega de oído y después se conecta con las letras.",
  },
  {
    question: "¿Se puede fortalecer jugando en casa?",
    answer:
      "Sí. Con palmas por sílabas, rimas, veo veo con sonidos y lectura compartida se puede apoyar antes y durante el aprendizaje de la lectura. Si un juego le cuesta mucho una y otra vez, conviene consultar en vez de insistir más.",
  },
  {
    question: "¿Si le cuestan estos juegos, es dislexia?",
    answer:
      "No por sí solo. Es una señal para observar, sobre todo si la lectura inicial también se traba. Nombrar una dislexia requiere una evaluación; no se concluye desde un juego en casa.",
  },
];

export const metadata = guiaMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "habilidades de conciencia fonológica",
    "conciencia fonémica",
    "diferencia entre conciencia fonológica y fonémica",
    "conciencia fonémica y fonológica es lo mismo",
    "actividades de conciencia fonológica",
    "juegos de conciencia fonológica",
    "conciencia fonológica Chillán",
  ],
});

export default function HabilidadesConcienciaFonologicaPage() {
  return (
    <GuiaPage
      crumbs={[
        { label: "Inicio", href: "/" },
        { label: "Lectoescritura", href: "/lectoescritura" },
        { label: "Habilidades de conciencia fonológica", href: PATH },
      ]}
      eyebrow="Lectoescritura"
      title="Habilidades de conciencia fonológica"
      lead="Palabra, sílaba, rima y fonema: qué mira cada habilidad, cómo se ve en una conversación cualquiera y qué juegos puedes hacer en casa sin convertirlos en tarea."
      related={[
        { href: "/glosario/conciencia-fonologica", label: "Qué es la conciencia fonológica" },
        { href: "/lectoescritura/le-cuesta-leer-en-primero", label: "Le cuesta leer en primero" },
        { href: "/lectoescritura/confunde-letras-al-leer", label: "Confunde letras al leer" },
        { href: "/servicios/conciencia-fonologica-chillan", label: "Conciencia fonológica en Chillán" },
      ]}
      jsonLd={[
        articleJsonLd({
          path: PATH,
          headline: "Habilidades de conciencia fonológica",
          description: DESCRIPTION,
        }),
        faqJsonLd(faqs),
      ]}
      faqs={faqs}
      imageAlt="Retrato de Katia Domínguez, fonoaudióloga infantil en Chillán, guía de habilidades de conciencia fonológica"
      ctaTitle="¿Te quedó la duda con los sonidos?"
      ctaBody="Cuéntame el curso y qué juego o qué parte de la lectura le cuesta. Lo conversamos con calma y, si conviene, evaluamos en Chillán."
      whatsappHref={whatsappUrl(
        "Hola, quiero consultar por la conciencia fonológica de mi hijo en Chillán",
      )}
      ctaLabel="Consultar por conciencia fonológica"
      backHref="/lectoescritura"
      backLabel="← Volver a lectoescritura"
    >
      <p>
        La conciencia fonológica es la capacidad de notar los sonidos del habla
        y jugar con ellos —separarlos, juntarlos, cambiarlos— sin necesidad de
        leer. La definición completa está en{" "}
        <Link href="/glosario/conciencia-fonologica">
          qué es la conciencia fonológica
        </Link>
        ; aquí van las habilidades que la componen y cómo se ven en el día a
        día.
      </p>

      <h2>Las habilidades, de la unidad más grande a la más chica</h2>
      <p>
        Una forma práctica de ordenarlas es por el tamaño del trozo de sonido
        que se mira. No es una lista para marcar con fechas: sirve para saber
        qué estás observando cuando juegan.
      </p>
      <h3>Palabra</h3>
      <p>
        Darse cuenta de que una frase está hecha de palabras separadas.
        Ejemplo: en «quiero pan con palta» hay cuatro palabras, aunque al
        decirla suene todo seguido.
      </p>
      <h3>Sílaba</h3>
      <p>
        Separar una palabra en sílabas, juntarlas o descubrir qué pasa si falta
        una. Ejemplo: «ma-ri-po-sa» con una palma por sílaba, o qué queda si a
        «zapato» le quitas «za».
      </p>
      <h3>Rima e intrasilábica</h3>
      <p>
        Notar partes de la palabra más chicas que la sílaba completa: cómo
        termina o con qué sonido empieza. Ejemplo: «ratón» y «botón» riman;
        «sopa» y «sapo» empiezan igual.
      </p>
      <h3>Fonema: la conciencia fonémica</h3>
      <p>
        Es el nivel más fino: cada sonido por separado. Ejemplo: «sol» tiene
        tres sonidos, /s/ /o/ /l/; si a «sal» le quitas el primero, queda «al»;
        si en «mesa» cambias la /m/ por /p/, aparece «pesa».
      </p>

      <h2>Diferencia entre conciencia fonológica y conciencia fonémica</h2>
      <p>
        Mucha gente se pregunta si la conciencia fonémica y la fonológica son
        lo mismo. No exactamente: una está dentro de la otra. La conciencia
        fonológica es el paraguas e incluye palabras, sílabas, rimas y
        fonemas. La conciencia fonémica es solo la parte que trabaja con los
        fonemas, los sonidos individuales. Toda la conciencia fonémica es
        fonológica, pero no toda la conciencia fonológica es fonémica.
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>Conciencia fonológica y conciencia fonémica, lado a lado</caption>
          <thead>
            <tr>
              <th scope="col">Qué comparas</th>
              <th scope="col">Conciencia fonológica</th>
              <th scope="col">Conciencia fonémica</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Qué abarca</th>
              <td>Todo el conjunto: palabras, sílabas, rimas y fonemas.</td>
              <td>Solo los fonemas, es decir, cada sonido por separado.</td>
            </tr>
            <tr>
              <th scope="row">Trozo de sonido que mira</th>
              <td>De lo más grande a lo más chico: la frase, la palabra, la sílaba, el final que rima.</td>
              <td>El trozo más chico posible: /s/ /o/ /l/ en «sol».</td>
            </tr>
            <tr>
              <th scope="row">Pregunta típica</th>
              <td>«¿Cuántas palmas tiene mariposa?» o «¿Ratón rima con botón?»</td>
              <td>«¿Con qué sonido empieza sopa?» o «¿Qué sonidos tiene pan?»</td>
            </tr>
            <tr>
              <th scope="row">Quitar o cambiar una parte</th>
              <td>Si a «zapato» le quitas «za», queda «pato».</td>
              <td>Si en «mesa» cambias /m/ por /p/, queda «pesa».</td>
            </tr>
            <tr>
              <th scope="row">¿Necesita letras?</th>
              <td>No. Se juega de oído, conversando o cantando.</td>
              <td>Tampoco. Se juega de oído; después se conecta con las letras al aprender a leer y escribir.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Un fonema es un sonido, no una letra</h3>
      <p>
        Este es el detalle que más confunde, porque en el colegio todo termina
        en letras. Pero el oído y la escritura no siempre calzan:
      </p>
      <ul>
        <li>
          «casa», «kilo» y «queso» empiezan con el mismo sonido, aunque se
          escriban con letras distintas.
        </li>
        <li>En «hoja», la «h» no suena: son cuatro letras y tres sonidos.</li>
        <li>En «queso», la «qu» suena como uno solo: cinco letras y cuatro sonidos.</li>
        <li>En «perro», la «rr» es un solo sonido, aunque se escriba con dos letras.</li>
      </ul>
      <p>
        Por eso estos juegos se hacen con el oído, no con el cuaderno. Primero
        se juega con los sonidos y, cuando ya llegan las letras, se conectan.
      </p>

      <h2>Cómo se ven estas habilidades en tareas de casa o del colegio</h2>
      <p>
        No necesitas un test para notarlas. Aparecen en momentos cotidianos, y
        mirarlos con calma te ayuda a ver qué le resulta fácil y qué todavía
        le cuesta. No son metas con fecha: cada niño tiene su propio recorrido
        y cada colegio, su propio orden para enseñar.
      </p>
      <ul>
        <li>
          <strong>En el auto o a la hora de once:</strong> si nota solo que
          «Mateo» y «mesa» empiezan igual, está jugando con el sonido inicial.
        </li>
        <li>
          <strong>Con canciones y cuentos:</strong> completar la palabra que
          rima, o inventar rimas aunque no tengan sentido, muestra el nivel de
          rima.
        </li>
        <li>
          <strong>Cuando el colegio pide separar en sílabas:</strong> aplaudir,
          contar con fichas o dibujar una raya por sílaba es trabajo del nivel
          silábico.
        </li>
        <li>
          <strong>Cuando escribe su nombre o una palabra nueva:</strong> para
          escribir tiene que separar la palabra en sus sonidos. Si a lo que
          escribe le faltan sonidos, por ejemplo «csa» por «casa», puede que
          todavía le cueste separarlos de oído.
        </li>
        <li>
          <strong>Cuando empieza a leer:</strong> unir /m/ y /a/ en «ma», o
          /s/ /o/ /l/ en «sol», es la conciencia fonémica puesta a trabajar con
          las letras.
        </li>
      </ul>
      <p>
        Si ves que algo sale con facilidad y otra cosa no, eso ya es
        información útil para contar en una consulta. No hace falta anotarlo
        todo ni convertir la casa en sala de clases.
      </p>

      <h2>Juegos para apoyarla en casa</h2>
      <ul>
        <li>
          <strong>Palmas por sílabas:</strong> digan juntos el nombre de alguien
          de la familia y den una palma por cada sílaba. Después prueben con la
          comida o los juguetes.
        </li>
        <li>
          <strong>Rimas:</strong> busquen palabras que terminen como «ratón» o
          inventen versos cortos con canciones que ya conocen. Si la rima sale
          sin sentido, también vale.
        </li>
        <li>
          <strong>Veo veo con sonidos:</strong> en vez del nombre de la letra,
          di el sonido: «veo veo algo que empieza con /mmm/». Así el juego queda
          en el oído.
        </li>
        <li>
          <strong>Lectura compartida:</strong> en cuentos con rimas o
          repeticiones, haz una pausa antes de la palabra que rima y deja que la
          complete.
        </li>
      </ul>
      <p>
        Funcionan mejor como ratos cortos y entretenidos. Si un juego no le
        sale, vuelve a uno más fácil o cambia de juego; no hace falta insistir
        hasta que salga.
      </p>

      <h2>Errores comunes al practicar en casa</h2>
      <p>
        Son errores muy comprensibles, porque casi todos aprendimos las letras
        por su nombre. Ajustarlos hace que el juego sea más claro para tu hijo.
      </p>
      <ul>
        <li>
          <strong>Decir el nombre de la letra en vez del sonido:</strong> «eme»
          en lugar de /mmm/. El nombre agrega sonidos que no están en la
          palabra: «eme» y «a» no forman «ma», pero /m/ y /a/ sí.
        </li>
        <li>
          <strong>Pegarle una vocal al sonido:</strong> decir «me» o «pe»
          cuando el sonido es /m/ o /p/. Los sonidos que se pueden alargar,
          como /m/, /s/ o /f/, conviene sostenerlos (/mmm/, /sss/); los que no,
          como /p/ o /t/, decirlos cortitos.
        </li>
        <li>
          <strong>Pasar al cuaderno demasiado pronto:</strong> estos juegos son
          de oído. Si cada juego termina en escribir letras, deja de ser juego
          y se mezcla con otra dificultad.
        </li>
        <li>
          <strong>Convertir el juego en tarea:</strong> ratos largos, corregir
          cada respuesta o repetir hasta que salga. Mejor pocos minutos, cuando
          hay ganas, y terminar con algo que sí le resulta.
        </li>
        <li>
          <strong>Saltar directo a lo más difícil:</strong> si contar sílabas
          todavía cuesta, quitar o cambiar sonidos sueltos puede frustrar.
          Vuelve a un nivel más grande y avanza desde ahí.
        </li>
        <li>
          <strong>Comparar con hermanos o compañeros:</strong> cada niño tiene
          su propio recorrido. Si la diferencia te preocupa, es mejor
          consultarla que medirla en casa.
        </li>
      </ul>

      <h2>Qué tiene que ver con leer y escribir</h2>
      <p>
        Para leer hay que unir los sonidos de las letras y, para escribir,
        separar una palabra en sus sonidos. Por eso la conciencia fonológica es
        una base de la lectoescritura. Cuando cuesta, puede notarse como
        lentitud o errores al aprender las letras y sus sonidos, o como una
        lectura inicial muy esforzada aunque entienda bien lo que le cuentan.
        Si eso es lo que ves, sigue en{" "}
        <Link href="/lectoescritura/le-cuesta-leer-en-primero">
          le cuesta leer en primero
        </Link>{" "}
        y en{" "}
        <Link href="/lectoescritura/confunde-letras-al-leer">
          confunde letras al leer
        </Link>
        .
      </p>

      <h2>No es lo mismo que dislexia ni que dislalia</h2>
      <p>
        Que estos juegos le cuesten no es un diagnóstico. La dislexia tiene que
        ver con la lectura y se nombra después de una evaluación. La dislalia
        tiene que ver con cómo pronuncia los sonidos al hablar. Son preguntas
        distintas: una mira cómo suena lo que dice; la conciencia fonológica
        mira si puede pensar en esos sonidos y jugar con ellos. La diferencia
        está explicada en{" "}
        <Link href="/comparaciones/dislexia-vs-dislalia">
          dislexia vs dislalia
        </Link>
        .
      </p>

      <h2>Cuándo consultar</h2>
      <ul>
        <li>Si en preescolar o primer básico le cuesta jugar con sonidos y rimas.</li>
        <li>Si no reconoce palabras que riman o que empiezan igual, o le cuesta contar sílabas.</li>
        <li>Si aprender las letras y sus sonidos se volvió una pelea diaria.</li>
        <li>Si el colegio reporta problemas persistentes en la lectura inicial.</li>
      </ul>

      <h2>Evaluación en Chillán</h2>
      <p>
        La evaluación infantil es presencial en Chillán. Observa estas
        habilidades y cómo se relacionan con la lectura y la escritura, para
        que sepas qué apoyar y por dónde partir. Lo que se trabaja en consulta
        está en{" "}
        <Link href="/servicios/conciencia-fonologica-chillan">
          conciencia fonológica en Chillán
        </Link>
        ; si la pregunta es más amplia, por la lectura y la escritura en
        general, revisa{" "}
        <Link href="/servicios/dificultades-lectoescritura">
          dificultades de lectoescritura
        </Link>
        .
      </p>
    </GuiaPage>
  );
}
