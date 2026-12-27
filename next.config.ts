import type { NextConfig } from "next";
import path from "path";

function apexToCanonical(source: string, destination: string) {
  return {
    source,
    has: [{ type: "host" as const, value: "katialafono.cl" }],
    destination: `https://www.katialafono.cl${destination}`,
    permanent: true,
  };
}

/**
 * URLs que daban 404 y tienen página equivalente (alerta GSC 2026-12-27).
 * Van con 301 (`permanent: true` daría 308) y directo al destino final.
 * No agregar variantes que solo cambien mayúsculas: Next compara `source`
 * sin distinguirlas y se puede formar un bucle.
 */
const LEGACY_404_REDIRECTS: ReadonlyArray<readonly [string, string]> = [
  // Estuvieron enlazadas o publicadas en el sitio.
  ["/KatiaDominguezFonoaudiologa.png", "/KatiaDominguezFonoaudiologa.jpg"],
  [
    "/servicios/conciencia-fonologica",
    "/servicios/conciencia-fonologica-chillan",
  ],
  [
    "/glosario/comprension-verbal",
    "/sintomas/nino-no-entiende-instrucciones-chillan",
  ],
  // Pedidas en producción, con página del mismo tema.
  ["/chillan/tartamudez", "/chillan/disfemia"],
  ["/glosario/disfonia", "/voz-online/tratamiento-disfonia-online"],
  [
    "/glosario/nodulos-vocales",
    "/voz-online/nodulos-vocales-tratamiento-online",
  ],
  // Rutas genéricas de contacto con visitas repetidas.
  ["/contacto", "/contacto-fonoaudiologa-chillan"],
  ["/contact", "/contacto-fonoaudiologa-chillan"],
  ["/contactanos", "/contacto-fonoaudiologa-chillan"],
  ["/contactenos", "/contacto-fonoaudiologa-chillan"],
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  async redirects() {
    return [
      // Evita cadenas apex -> www -> canónica final en URLs legacy de alto valor SEO.
      apexToCanonical(
        "/chillan/lenguaje-infantil",
        "/fonoaudiologa-ninos-chillan",
      ),
      apexToCanonical(
        "/fonoaudiologia-infantil-chillan",
        "/fonoaudiologa-ninos-chillan",
      ),
      apexToCanonical(
        "/especialista-lenguaje-infantil-chillan",
        "/fonoaudiologa-ninos-chillan",
      ),
      apexToCanonical(
        "/fonoaudiologo-pediatrico-chillan",
        "/fonoaudiologa-ninos-chillan",
      ),
      apexToCanonical(
        "/evaluacion-fonoaudiologica-infantil-chillan",
        "/servicios/evaluacion-fonoaudiologica",
      ),
      apexToCanonical(
        "/servicios/terapia-de-lenguaje-infantil-chillan",
        "/servicios/terapia-lenguaje-infantil",
      ),
      apexToCanonical(
        "/servicios/terapia-tea-comunicacion-chillan",
        "/servicios/tea-trastorno-espectro-autista",
      ),
      apexToCanonical(
        "/servicios/problemas-lectoescritura-chillan",
        "/servicios/dificultades-lectoescritura",
      ),
      apexToCanonical(
        "/agendar",
        "/agendar-hora-fonoaudiologo-infantil-chillan",
      ),
      // Consolidación de canibalización SEO (2026-12-22): variantes apex → canónica final.
      apexToCanonical(
        "/chillan/dislalia",
        "/tratamientos/dislalia-infantil-chillan",
      ),
      apexToCanonical(
        "/glosario/tdl",
        "/glosario/tel",
      ),
      apexToCanonical(
        "/chillan/tel",
        "/tratamientos/tel-trastorno-especifico-lenguaje-chillan",
      ),
      apexToCanonical(
        "/servicios/tel-trastorno-especifico-lenguaje",
        "/tratamientos/tel-trastorno-especifico-lenguaje-chillan",
      ),
      apexToCanonical(
        "/servicios/evaluacion-del-lenguaje-infantil-chillan",
        "/servicios/evaluacion-fonoaudiologica",
      ),
      apexToCanonical(
        "/servicios/evaluacion-del-habla-infantil-chillan",
        "/servicios/evaluacion-fonoaudiologica",
      ),
      apexToCanonical(
        "/servicios/test-de-lenguaje-infantil-chillan",
        "/servicios/evaluacion-fonoaudiologica",
      ),
      apexToCanonical(
        "/chillan/lectoescritura",
        "/servicios/dificultades-lectoescritura",
      ),
      apexToCanonical(
        "/sintomas/mi-hijo-no-comprende-chillan",
        "/sintomas/nino-no-entiende-instrucciones-chillan",
      ),
      apexToCanonical(
        "/tartamudez/no-quiere-hablar-en-el-jardin",
        "/preguntas/habla-en-casa-y-calla-en-el-jardin",
      ),
      // Variantes apex de los 301: antes del comodín, para no encadenar 308 + 301.
      ...LEGACY_404_REDIRECTS.map(([source, destination]) => ({
        source,
        has: [{ type: "host" as const, value: "katialafono.cl" }],
        destination: `https://www.katialafono.cl${destination}`,
        statusCode: 301,
      })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "katialafono.cl" }],
        destination: "https://www.katialafono.cl/:path*",
        permanent: true,
      },
      {
        source: "/chillan/lenguaje-infantil",
        destination: "/fonoaudiologa-ninos-chillan",
        permanent: true,
      },
      {
        source: "/agendar",
        destination: "/agendar-hora-fonoaudiologo-infantil-chillan",
        permanent: true,
      },
      {
        source: "/fonoaudiologia-infantil-chillan",
        destination: "/fonoaudiologa-ninos-chillan",
        permanent: true,
      },
      {
        source: "/especialista-lenguaje-infantil-chillan",
        destination: "/fonoaudiologa-ninos-chillan",
        permanent: true,
      },
      {
        source: "/fonoaudiologo-pediatrico-chillan",
        destination: "/fonoaudiologa-ninos-chillan",
        permanent: true,
      },
      {
        source: "/evaluacion-fonoaudiologica-infantil-chillan",
        destination: "/servicios/evaluacion-fonoaudiologica",
        permanent: true,
      },
      {
        source: "/servicios/terapia-de-lenguaje-infantil-chillan",
        destination: "/servicios/terapia-lenguaje-infantil",
        permanent: true,
      },
      {
        source: "/servicios/terapia-tea-comunicacion-chillan",
        destination: "/servicios/tea-trastorno-espectro-autista",
        permanent: true,
      },
      {
        source: "/servicios/problemas-lectoescritura-chillan",
        destination: "/servicios/dificultades-lectoescritura",
        permanent: true,
      },
      {
        source: "/servicios/informe-fonoaudiológico-pie-chillan",
        destination: "/servicios/informe-fonoaudiologico-pie-chillan",
        permanent: true,
      },
      // GSC guarda la URL con ó ya codificada (%C3%B3). url.parse no la decodifica,
      // así que el source con el carácter no matchea el request.
      {
        source: "/servicios/informe-fonoaudiol%C3%B3gico-pie-chillan",
        destination: "/servicios/informe-fonoaudiologico-pie-chillan",
        permanent: true,
      },
      // Directorios padre «hackeables» que daban 404 (auditoría 2026-12-09, QW9).
      // Solo la ruta exacta; las páginas hijas no se ven afectadas.
      // Reemplazar por hubs reales cuando existan (E5).
      {
        source: "/voz-online",
        destination: "/voz-online/fonoaudiologa-de-voz-online",
        permanent: true,
      },
      {
        source: "/tratamientos",
        destination: "/chillan",
        permanent: true,
      },
      // Consolidación de canibalización SEO (2026-12-22).
      {
        source: "/chillan/dislalia",
        destination: "/tratamientos/dislalia-infantil-chillan",
        permanent: true,
      },
      {
        source: "/glosario/tdl",
        destination: "/glosario/tel",
        permanent: true,
      },
      {
        source: "/chillan/tel",
        destination: "/tratamientos/tel-trastorno-especifico-lenguaje-chillan",
        permanent: true,
      },
      {
        source: "/servicios/tel-trastorno-especifico-lenguaje",
        destination: "/tratamientos/tel-trastorno-especifico-lenguaje-chillan",
        permanent: true,
      },
      {
        source: "/servicios/evaluacion-del-lenguaje-infantil-chillan",
        destination: "/servicios/evaluacion-fonoaudiologica",
        permanent: true,
      },
      {
        source: "/servicios/evaluacion-del-habla-infantil-chillan",
        destination: "/servicios/evaluacion-fonoaudiologica",
        permanent: true,
      },
      {
        source: "/servicios/test-de-lenguaje-infantil-chillan",
        destination: "/servicios/evaluacion-fonoaudiologica",
        permanent: true,
      },
      {
        source: "/chillan/lectoescritura",
        destination: "/servicios/dificultades-lectoescritura",
        permanent: true,
      },
      {
        source: "/sintomas/mi-hijo-no-comprende-chillan",
        destination: "/sintomas/nino-no-entiende-instrucciones-chillan",
        permanent: true,
      },
      {
        source: "/tartamudez/no-quiere-hablar-en-el-jardin",
        destination: "/preguntas/habla-en-casa-y-calla-en-el-jardin",
        permanent: true,
      },
      ...LEGACY_404_REDIRECTS.map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301,
      })),
    ];
  },
};

export default nextConfig;
