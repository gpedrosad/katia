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

      <h2>Conciencia fonológica y conciencia fonémica: no son lo mismo</h2>
      <p>
        La conciencia fonológica es el paraguas: incluye palabras, sílabas,
        rimas y fonemas. La conciencia fonémica es solo la parte que trabaja
        con los fonemas, los sonidos individuales. Un detalle que confunde: un
        fonema es un sonido, no una letra. En «queso», la «qu» suena como un
        solo sonido; en «hoja», la «h» no suena. Por eso estos juegos se hacen
        con el oído, no con el cuaderno.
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
