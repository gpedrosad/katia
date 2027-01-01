import Link from "next/link";
import { articleJsonLd, faqJsonLd, GuiaPage, guiaMetadata } from "@/app/guias-padres/guia-ui";
import { whatsappUrl } from "@/lib/site";

const PATH = "/lectoescritura/escribe-letras-al-reves";
const TITLE = "¿Tu hijo escribe letras al revés? Cuándo consultar";
const DESCRIPTION =
  "Una letra en espejo al empezar a escribir es frecuente. Mira si también confunde, adivina o evita al leer, y cuándo pedir una evaluación en Chillán.";

const faqs = [
  {
    question: "¿Escribir una letra al revés es dislexia?",
    answer:
      "No por sí solo. Al inicio de la escritura es frecuente que alguna letra salga espejada. Preocúpate más si la lectura también se traba: confunde, adivina o evita. Eso se evalúa; no se nombra desde el cuaderno.",
  },
  {
    question: "¿Le corrijo cada letra en el momento?",
    answer:
      "Señalar todas las letras del cuaderno corta las ganas de escribir. Puedes mostrar tú la letra en una palabra que le importe y seguir. Si la lectura ya cuesta, la prioridad no es el espejo aislado.",
  },
  {
    question: "¿El colegio debe pedirme un informe?",
    answer:
      "A veces lo piden para orientar el apoyo. Tú también puedes pedir la evaluación sin esperar esa solicitud. La página del informe fonoaudiológico PIE explica para qué sirve ese documento.",
  },
  {
    question: "Mi hija escribe al revés, ¿tengo que preocuparme?",
    answer:
      "No necesariamente. Si espeja alguna letra pero cada vez escribe más y lee mejor, puede ser parte de aprender. Conviene consultar si además confunde letras al leer, adivina palabras o evita escribir.",
  },
  {
    question: "¿Es lo mismo leer al revés que escribir al revés?",
    answer:
      "No. Escribir al revés tiene que ver con la dirección del trazo; leer con dificultad tiene que ver con unir sonidos y letras. Lo que más orienta es cómo lee, no cuántas letras espeja en el cuaderno.",
  },
  {
    question: "¿Cómo se escribe: «al revés» o «alrevés»?",
    answer:
      "Se escribe separado y con tilde: «al revés». Si llegaste aquí porque tu hijo o hija escribe letras al revés, lo importante es mirar si la lectura también avanza.",
  },
];

export const metadata = guiaMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "escribe letras al revés",
    "escritura en espejo niños",
    "letras invertidas",
    "escritura infantil Chillán",
  ],
});

export default function EscribeAlRevesPage() {
  return (
    <GuiaPage
      crumbs={[
        { label: "Inicio", href: "/" },
        { label: "Lectoescritura", href: "/lectoescritura" },
        { label: "Letras al revés", href: PATH },
      ]}
      eyebrow="Lectoescritura"
      title="Escribe letras al revés"
      lead="Una letra espejada asusta más de lo que, sola, explica. Mira si el resto de la escritura y de la lectura avanza, o si el cuaderno es solo una parte de una lectura que no despega."
      related={[
        { href: "/lectoescritura", label: "Guías de lectoescritura" },
        { href: "/lectoescritura/confunde-letras-al-leer", label: "Confunde letras al leer" },
        { href: "/servicios/dificultades-lectoescritura", label: "Lectoescritura en Chillán" },
        { href: "/servicios/informe-fonoaudiologico-pie-chillan", label: "Informe para el colegio" },
        { href: "/lectoescritura/el-colegio-dice-dislexia", label: "El colegio dice dislexia" },
      ]}
      jsonLd={[
        articleJsonLd({
          path: PATH,
          headline: "Escribe letras al revés",
          description: DESCRIPTION,
        }),
        faqJsonLd(faqs),
      ]}
      faqs={faqs}
      imageAlt="Retrato de Katia Domínguez, fonoaudióloga infantil en Chillán, guía de letras al revés"
      ctaTitle="¿El cuaderno ya te genera duda?"
      ctaBody="Cuéntame el curso y si, además de la letra al revés, leer una frase le cuesta. Evaluamos en Chillán."
      whatsappHref={whatsappUrl(
        "Hola, mi hijo escribe letras al revés y quiero saber si conviene evaluar en Chillán",
      )}
      ctaLabel="Consultar por la escritura"
      backHref="/lectoescritura"
      backLabel="← Volver a lectoescritura"
    >
      <p>
        Al empezar a escribir, la dirección de una letra todavía se está
        armando. Ver una ese, una ene o un número al revés en un cuaderno de
        los primeros intentos no alcanza para concluir un trastorno. La
        pregunta siguiente es qué más pasa cuando lee.
      </p>
      <h2>Cuándo el espejo deja de ser el tema</h2>
      <ul>
        <li>Si al leer confunde letras o adivina la palabra.</li>
        <li>Si no puede decir cómo suena una letra que ya vio muchas veces.</li>
        <li>Si evita escribir y la pelea es diaria.</li>
        <li>Si el habla también cambia sonidos.</li>
      </ul>
      <p>
        Si la lectura es el centro, sigue en{" "}
        <Link href="/lectoescritura/confunde-letras-al-leer">
          confunde letras al leer
        </Link>{" "}
        y en{" "}
        <Link href="/servicios/dificultades-lectoescritura">
          problemas de lectoescritura en Chillán
        </Link>
        . La base de sonidos está en{" "}
        <Link href="/servicios/conciencia-fonologica-chillan">
          conciencia fonológica
        </Link>
        .
      </p>
      <h2>Qué significa que escriba letras al revés</h2>
      <p>
        Escribir una letra al revés, o en espejo, quiere decir que la forma
        ya está, pero la orientación todavía no se fija. Algunos ejemplos que
        aparecen en los cuadernos:
      </p>
      <ul>
        <li>La b y la d, o la p y la q, que se parecen y solo cambian de lado.</li>
        <li>Números como el 3 o el 7 mirando hacia el otro lado.</li>
        <li>Una letra dada vuelta dentro de una palabra que igual se entiende.</li>
      </ul>
      <p>
        Son ejemplos, no una lista para contar errores. Mira el conjunto: si
        escribe cada vez más palabras, si lo que escribe se puede leer y qué
        pasa con esa misma letra cuando lee.
      </p>
      <h2>Escribir al revés no es lo mismo que leer al revés</h2>
      <p>
        Al escribir, lo que sale al revés es el trazo: la mano dibuja la letra
        hacia el lado equivocado. Al leer, la pregunta es otra: si confunde
        letras parecidas, si adivina la palabra por el dibujo o la primera
        letra, o si se traba y no logra unir los sonidos. Puede espejar una
        letra y leer bien, o escribirla derecha y que leer le cueste. Si está
        en primero básico y la lectura no avanza, sigue en{" "}
        <Link href="/lectoescritura/le-cuesta-leer-en-primero">
          le cuesta leer en primero
        </Link>
        .
      </p>
      <h2>¿Escribir al revés es dislexia?</h2>
      <p>
        Una letra espejada sola no alcanza para hablar de dislexia. Lo que
        importa es si además la lectura no despega o si le cuesta unir el
        sonido con la letra, aunque ya la haya visto muchas veces. Eso se
        evalúa; no se decide mirando el cuaderno. Si el colegio ya usó esa
        palabra, revisa{" "}
        <Link href="/lectoescritura/el-colegio-dice-dislexia">
          el colegio dice dislexia
        </Link>
        , y si se te mezcla con dificultades del habla, está{" "}
        <Link href="/comparaciones/dislexia-vs-dislalia">
          dislexia vs dislalia
        </Link>
        .
      </p>
      <h2>Qué puedes hacer en casa</h2>
      <ul>
        <li>No corregir cada letra: elige una sola, cuando venga al caso.</li>
        <li>Mostrar la letra en una palabra que le importe, como su nombre.</li>
        <li>Jugar con sonidos: con qué empieza una palabra, qué palabras riman, cuántos aplausos tiene.</li>
        <li>Leer juntos sin convertirlo en prueba.</li>
      </ul>
      <p>
        Para ideas de juegos con sonidos, revisa{" "}
        <Link href="/lectoescritura/habilidades-de-conciencia-fonologica">
          habilidades de conciencia fonológica
        </Link>
        . Jugar en casa no reemplaza una evaluación si la lectura sigue
        trabada.
      </p>
      <h2>Si el colegio pide un papel</h2>
      <p>
        Un informe describe lo que se observó. No se inventa en la casa. La
        página{" "}
        <Link href="/servicios/informe-fonoaudiologico-pie-chillan">
          informe fonoaudiológico PIE
        </Link>{" "}
        explica ese documento, y la pregunta{" "}
        <Link href="/preguntas/el-colegio-pidio-un-informe">
          el colegio pidió un informe
        </Link>{" "}
        dice cómo llegar a la hora sin convertir el cuaderno en un veredicto.
      </p>
    </GuiaPage>
  );
}
