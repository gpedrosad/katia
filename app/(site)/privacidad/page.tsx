import Link from "next/link";
import { Breadcrumbs } from "@/app/_components/Breadcrumbs";
import { TrackedWhatsAppLink } from "@/app/_components/TrackedWhatsAppLink";
import { GOOGLE_ADS_ID } from "@/lib/ads-tracking";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  SERVICE_AREA_CITY,
  SERVICE_AREA_REGION,
  whatsappUrl,
} from "@/lib/site";

const PAGE_PATH = "/privacidad";
const PAGE_TITLE = "Política de privacidad | Katia Domínguez";
const PAGE_DESCRIPTION =
  "Qué datos se usan en katialafono.cl y al escribir por WhatsApp o llamar, para qué se usan, qué servicios participan y cómo pedir que se corrijan o eliminen.";
const UPDATED_AT = "22 de diciembre de 2026";
const WHATSAPP_LINK = whatsappUrl("Hola, tengo una consulta sobre mis datos personales");

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
});

const webPageJsonLd = buildWebPageJsonLd({
  path: PAGE_PATH,
  name: "Política de privacidad",
  description: PAGE_DESCRIPTION,
});

const externalLinkClass = "font-semibold text-rose-600 underline hover:text-rose-800";

export default function PrivacidadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Política de privacidad" },
              ]}
            />

            <article className="prose prose-rose lg:prose-lg mt-6 max-w-none">
              <h1 className="text-4xl font-extrabold text-gray-900">
                Política de privacidad
              </h1>
              <p className="text-sm text-gray-600">
                Última actualización: {UPDATED_AT}
              </p>
              <p className="lead text-lg text-gray-700">
                Este sitio no tiene formularios ni cuentas de usuario. Los datos
                que nos entregas llegan cuando escribes por WhatsApp o llamas.
                Además, el sitio usa dos herramientas que registran visitas y
                clics. Aquí explicamos qué hace cada una.
              </p>

              <h2>Quién es responsable</h2>
              <p>
                {BUSINESS_NAME}, fonoaudióloga en {SERVICE_AREA_CITY},{" "}
                {SERVICE_AREA_REGION}, Chile. Para cualquier consulta sobre tus
                datos puedes escribir por{" "}
                <TrackedWhatsAppLink
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={externalLinkClass}
                >
                  WhatsApp
                </TrackedWhatsAppLink>{" "}
                o llamar al{" "}
                <a href={`tel:${BUSINESS_PHONE_E164}`} className={externalLinkClass}>
                  {BUSINESS_PHONE_DISPLAY}
                </a>
                .
              </p>

              <h2>Qué datos recibimos cuando nos contactas</h2>
              <p>
                Al escribir por WhatsApp o llamar recibimos tu número de teléfono,
                el nombre que uses y lo que decidas contarnos: por ejemplo, la
                edad de tu hijo o hija, el motivo de consulta o un informe del
                colegio.
              </p>
              <p>
                Esa información puede incluir datos de salud, que la ley chilena
                considera sensibles. Para el primer contacto basta con lo
                necesario para orientar y coordinar la hora. No hace falta que
                envíes diagnósticos ni documentos por mensaje: se pueden revisar
                en la consulta.
              </p>
              <p>
                Si la consulta es por un niño o una niña, debe escribir su madre,
                su padre o la persona adulta responsable.
              </p>

              <h2>Para qué usamos esos datos</h2>
              <ul>
                <li>Responder tu consulta.</li>
                <li>Coordinar la evaluación o las sesiones.</li>
                <li>Preparar la atención con lo que nos contaste.</li>
              </ul>
              <p>No vendemos tus datos.</p>

              <h2>Qué registra el sitio web</h2>
              <h3>Google Ads</h3>
              <p>
                Todas las páginas cargan la etiqueta de Google Ads (
                {GOOGLE_ADS_ID}). Sirve para saber si los avisos generan
                contactos. Google puede recibir la página que visitas, datos del
                navegador y del dispositivo, y tu dirección IP, y puede guardar
                cookies o identificadores en tu navegador.
              </p>
              <p>
                Cuando haces clic en un botón de WhatsApp, la etiqueta registra
                ese clic. El registro incluye el enlace del botón, que lleva el
                mensaje inicial ya escrito. Ese mensaje puede mencionar el tema de
                la página, por ejemplo «quiero consultar por dislalia». No incluye
                lo que escribes después en WhatsApp.
              </p>
              <p>
                Google explica cómo usa estos datos en su{" "}
                <a
                  href="https://policies.google.com/privacy?hl=es"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={externalLinkClass}
                >
                  política de privacidad
                </a>
                .
              </p>

              <h3>Vercel Web Analytics</h3>
              <p>
                El sitio está alojado en Vercel y usa su herramienta de
                estadísticas para contar visitas por página. Según{" "}
                <a
                  href="https://vercel.com/docs/analytics/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={externalLinkClass}
                >
                  la documentación de Vercel
                </a>
                , no usa cookies de terceros y los datos son anónimos.
              </p>

              <h2>Servicios externos</h2>
              <p>
                El sitio tiene enlaces a WhatsApp, Google Maps e Instagram. Si los
                abres, se aplican las políticas de esas empresas. Los mensajes que
                envías por WhatsApp pasan por ese servicio, que pertenece a Meta.
                Estas empresas, igual que Google y Vercel, pueden procesar datos
                fuera de Chile.
              </p>

              <h2>Cómo limitar el registro</h2>
              <ul>
                <li>
                  Puedes borrar o bloquear las cookies en la configuración de tu
                  navegador. El sitio sigue funcionando.
                </li>
                <li>
                  Puedes cambiar la personalización de los avisos en la
                  configuración de anuncios de tu cuenta de Google.
                </li>
                <li>
                  Puedes borrar o cambiar el mensaje inicial de WhatsApp antes de
                  enviarlo, o llamar por teléfono.
                </li>
              </ul>

              <h2>Tus derechos</h2>
              <p>
                La Ley N° 19.628 sobre Protección de la Vida Privada te permite
                pedir información sobre los datos que tenemos de ti, y solicitar
                que se corrijan, se eliminen o se bloqueen cuando corresponda.
                Escríbenos o llámanos a los contactos de esta página. Podemos
                pedirte que confirmes tu identidad, para no entregar datos a otra
                persona.
              </p>

              <h2>Alcance y cambios</h2>
              <p>
                Esta política cubre el sitio web y el primer contacto. Las dudas
                sobre la información de la atención clínica se conversan
                directamente en la consulta. Actualizaremos este texto si cambian
                las herramientas del sitio o la normativa chilena de protección de
                datos.
              </p>
              <p>
                Si quieres agendar o hacer otra pregunta, revisa la página de{" "}
                <Link
                  href="/contacto-fonoaudiologa-chillan"
                  className={externalLinkClass}
                >
                  contacto
                </Link>
                .
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
