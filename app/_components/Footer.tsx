import Link from "next/link";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  GOOGLE_BUSINESS_PROFILE_URL,
  SERVICE_AREA_CITY,
  SERVICE_AREA_REGION,
  whatsappUrl,
} from "@/lib/site";
import { TrackedWhatsAppLink } from "@/app/_components/TrackedWhatsAppLink";

const hubs = [
  {
    href: "/fonoaudiologa-ninos-chillan",
    label: "Fonoaudióloga infantil Chillán",
  },
  {
    href: "/chillan",
    label: "Patologías del lenguaje en Chillán",
  },
  {
    href: "/voz-online/fonoaudiologa-de-voz-online",
    label: "Fonoaudióloga de voz online",
  },
  {
    href: "/agendar-hora-fonoaudiologo-infantil-chillan",
    label: "Agendar hora fonoaudiólogo infantil",
  },
];

const services = [
  {
    href: "/servicios/terapia-lenguaje-infantil",
    label: "Terapia de lenguaje infantil",
  },
  {
    href: "/servicios/trastornos-del-habla",
    label: "Tratamiento de trastornos del habla",
  },
  {
    href: "/servicios/evaluacion-fonoaudiologica",
    label: "Evaluación fonoaudiológica infantil",
  },
  {
    href: "/servicios/informe-fonoaudiologico-pie-chillan",
    label: "Informe fonoaudiológico PIE",
  },
  {
    href: "/servicios/tea-trastorno-espectro-autista",
    label: "TEA y comunicación en Chillán",
  },
  {
    href: "/servicios/dificultades-lectoescritura",
    label: "Dificultades de lectoescritura",
  },
];

const tratamientos = [
  {
    href: "/tratamientos/dislalia-infantil-chillan",
    label: "Dislalia infantil Chillán",
  },
  {
    href: "/tratamientos/retraso-del-lenguaje-chillan",
    label: "Retraso del lenguaje Chillán",
  },
  {
    href: "/tratamientos/tel-trastorno-especifico-lenguaje-chillan",
    label: "TEL Chillán",
  },
  {
    href: "/tratamientos/trastorno-fonologico-chillan",
    label: "Trastorno fonológico Chillán",
  },
];

const sintomasFrecuentes = [
  {
    href: "/sintomas",
    label: "Índice de síntomas",
  },
  {
    href: "/sintomas/mi-hijo-no-habla-bien-chillan",
    label: "Mi hijo no habla bien",
  },
  {
    href: "/sintomas/nino-pronuncia-mal-chillan",
    label: "Niño pronuncia mal",
  },
  {
    href: "/sintomas/hijo-habla-poco-edad-chillan",
    label: "Hijo habla poco para su edad",
  },
  {
    href: "/sintomas/hijo-no-arma-frases-chillan",
    label: "Hijo no arma frases",
  },
  {
    href: "/sintomas/nino-no-entiende-instrucciones-chillan",
    label: "Niño no entiende instrucciones",
  },
  {
    href: "/sintomas/nino-tartamudea-chillan",
    label: "Niño tartamudea",
  },
];

const ciudadesVozOnline = [
  {
    href: "/voz-online/fonoaudiologa-voz-santiago",
    label: "Fonoaudióloga de voz Santiago",
  },
  {
    href: "/voz-online/fonoaudiologa-voz-concepcion",
    label: "Fonoaudióloga de voz Concepción",
  },
  {
    href: "/voz-online/fonoaudiologa-voz-vina-del-mar",
    label: "Fonoaudióloga de voz Viña del Mar",
  },
  {
    href: "/voz-online/fonoaudiologa-voz-temuco",
    label: "Fonoaudióloga de voz Temuco",
  },
  {
    href: "/voz-online/fonoaudiologa-voz-antofagasta",
    label: "Fonoaudióloga de voz Antofagasta",
  },
];

const resources = [
  { href: "/lenguaje-infantil", label: "Guías de lenguaje infantil" },
  { href: "/dislalia", label: "Guías de dislalia" },
  { href: "/tartamudez", label: "Guías de tartamudez" },
  { href: "/lectoescritura", label: "Guías de lectoescritura" },
  { href: "/preguntas", label: "Preguntas de padres" },
  { href: "/guias-padres", label: "Guías para la casa" },
  { href: "/glosario", label: "Glosario fonoaudiológico" },
  { href: "/comparaciones", label: "Comparaciones clínicas" },
  { href: "/recursos", label: "Recursos para padres" },
  {
    href: "/recursos/hitos-del-lenguaje-por-edad",
    label: "Hitos del lenguaje por edad",
  },
  {
    href: "/recursos/senales-de-alerta-del-lenguaje-y-habla",
    label: "Señales de alerta",
  },
  {
    href: "/recursos/estimular-lenguaje-en-casa",
    label: "Estimular lenguaje en casa",
  },
  {
    href: "/recursos/primera-evaluacion-fonoaudiologica-infantil",
    label: "Primera evaluación: qué esperar",
  },
];

const aboutLinks = [
  {
    href: "/sobre-katia-dominguez-fonoaudiologa-chillan",
    label: "Sobre Katia Domínguez",
  },
  {
    href: "/contacto-fonoaudiologa-chillan",
    label: "Contacto y consulta",
  },
];

const patologiasChillan = [
  {
    href: "/chillan/retraso-del-lenguaje",
    label: "Retraso del lenguaje en Chillán",
  },
  {
    href: "/chillan/retraso-del-habla",
    label: "Retraso del habla en Chillán",
  },
  {
    href: "/chillan/apraxia-del-habla",
    label: "Apraxia del habla en Chillán",
  },
  { href: "/chillan/dislexia", label: "Dislexia en Chillán" },
  { href: "/chillan/disfemia", label: "Tartamudez (disfemia) en Chillán" },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              {BUSINESS_NAME}
            </h3>
            <p className="mb-4 text-sm text-gray-400">
              Fonoaudióloga en Chillán con más de 20 años de experiencia en
              evaluación y tratamiento de trastornos del lenguaje y comunicación.
            </p>
            <p className="text-sm text-gray-400">
              📍 {SERVICE_AREA_CITY}, {SERVICE_AREA_REGION}, Chile
            </p>
            <p className="mt-2 text-sm text-gray-400">
              📞{" "}
              <a
                href={`tel:${BUSINESS_PHONE_E164}`}
                className="hover:text-rose-400 hover:underline"
              >
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </p>
            <p className="mt-3">
              <a
                href={GOOGLE_BUSINESS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-rose-400 hover:text-rose-300 hover:underline"
              >
                Ver ficha en Google Maps →
              </a>
            </p>
            <h4 className="mb-2 mt-6 text-sm font-medium text-white">
              Páginas principales
            </h4>
            <ul className="space-y-2">
              {hubs.map((hub) => (
                <li key={hub.href}>
                  <Link
                    href={hub.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {hub.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mb-2 mt-6 text-sm font-medium text-white">
              Sobre la profesional
            </h4>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mb-2 mt-6 text-sm font-medium text-white">
              Voz online por ciudad
            </h4>
            <ul className="space-y-2">
              {ciudadesVozOnline.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Servicios</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-6 text-lg font-semibold text-white">
              Tratamientos
            </h3>
            <ul className="space-y-2">
              {tratamientos.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Síntomas frecuentes
            </h3>
            <ul className="space-y-2">
              {sintomasFrecuentes.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-6 text-lg font-semibold text-white">
              Por patología en Chillán
            </h3>
            <ul className="space-y-2">
              {patologiasChillan.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Recursos</h3>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource.href}>
                  <Link
                    href={resource.href}
                    className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                  >
                    {resource.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="mb-2 text-sm font-medium text-white">Contacto</h4>
              <TrackedWhatsAppLink
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-green-400 hover:text-green-300"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </TrackedWhatsAppLink>
              <p className="mt-2">
                <a
                  href={GOOGLE_BUSINESS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-rose-400 hover:underline"
                >
                  Google Business Profile
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Katia Domínguez - Fonoaudióloga en
            Chillán
          </p>
          <p className="mt-2 text-xs text-gray-400">
            Especialista en terapia de lenguaje infantil, trastornos del habla y
            comunicación
          </p>
          <p className="mt-3 text-sm">
            <Link
              href="/privacidad"
              className="text-gray-400 hover:text-rose-400 hover:underline"
            >
              Política de privacidad
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
