import {
  BUSINESS_GEO,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE_E164,
  GOOGLE_BUSINESS_ALTERNATE_NAME,
  GOOGLE_BUSINESS_PROFILE_URL,
  INSTAGRAM_PROFILE_URL,
  SERVICE_AREA_CITY,
  SERVICE_AREA_COUNTRY,
  SERVICE_AREA_REGION,
  SITE_URL,
} from "./site";
import {
  buildGoogleAggregateRatingJsonLd,
  buildGoogleReviewsJsonLd,
} from "./google-reviews";

export const MEDICAL_BUSINESS_ID = `${SITE_URL}/#business`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
/** Valor válido de schema.org (MedicalSpecialty). «SpeechTherapy» no existe. */
export const MEDICAL_SPECIALTY = "https://schema.org/SpeechPathology";
const ABOUT_PAGE_URL = `${SITE_URL}/sobre-katia-dominguez-fonoaudiologa-chillan`;

/**
 * Referencias con nombre para `author` / `publisher` de Article: mismo @id en
 * todo el sitio y con `name`, para que el validador no pida el nombre cuando
 * la entidad completa no está en la misma página.
 */
export const PERSON_REF = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: BUSINESS_NAME,
  url: ABOUT_PAGE_URL,
} as const;

export const BUSINESS_REF = {
  "@type": "MedicalBusiness",
  "@id": MEDICAL_BUSINESS_ID,
  name: BUSINESS_NAME,
  url: SITE_URL,
} as const;

/**
 * Persona (Katia). Solo datos que ya están en el copy visible de
 * /sobre-katia-dominguez-fonoaudiologa-chillan. Registro de prestador de la
 * Superintendencia de Salud: agregar solo si Katia entrega el número.
 */
export function buildPersonJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: BUSINESS_NAME,
    jobTitle: "Fonoaudióloga infantil",
    url: ABOUT_PAGE_URL,
    image: `${SITE_URL}/KatiaDominguezFonoaudiologa.jpg`,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad de Chile" },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "Fonoaudióloga, Universidad de Chile",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certificate",
        name: "Postítulo en trastorno fonológico",
      },
    ],
    knowsAbout: [
      "lenguaje infantil",
      "trastornos del habla",
      "TEL/TDL",
      "trastorno fonológico",
      "lectoescritura",
      "terapia de voz",
    ],
    knowsLanguage: "es",
    worksFor: { "@id": MEDICAL_BUSINESS_ID },
    sameAs: [INSTAGRAM_PROFILE_URL],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: BUSINESS_NAME,
    alternateName: ["Katia Domínguez Fonoaudióloga", "katialafono.cl"],
    inLanguage: "es-CL",
    publisher: { "@id": MEDICAL_BUSINESS_ID },
  };
}

type BuildMedicalBusinessOptions = {
  description?: string;
  /** Incluir aggregateRating + review (home). Default false. */
  includeReviews?: boolean;
  /** URL de la página como mainEntityOfPage. */
  pageUrl?: string;
  extra?: Record<string, unknown>;
};

/**
 * Schema MedicalBusiness canónico (NAP + GBP).
 * Usar el mismo @id en todas las páginas para una sola entidad.
 */
export function buildMedicalBusinessJsonLd({
  description,
  includeReviews = false,
  pageUrl = SITE_URL,
  extra,
}: BuildMedicalBusinessOptions = {}) {
  return {
    "@type": "MedicalBusiness",
    "@id": MEDICAL_BUSINESS_ID,
    name: BUSINESS_NAME,
    alternateName: GOOGLE_BUSINESS_ALTERNATE_NAME,
    description,
    url: SITE_URL,
    mainEntityOfPage: pageUrl,
    telephone: BUSINESS_PHONE_E164,
    image: `${SITE_URL}/opengraph-image`,
    medicalSpecialty: MEDICAL_SPECIALTY,
    knowsLanguage: "es",
    address: {
      "@type": "PostalAddress",
      addressLocality: SERVICE_AREA_CITY,
      addressRegion: SERVICE_AREA_REGION,
      addressCountry: SERVICE_AREA_COUNTRY,
    },
    areaServed: {
      "@type": "City",
      name: SERVICE_AREA_CITY,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: SERVICE_AREA_REGION,
      },
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_GEO.latitude,
      longitude: BUSINESS_GEO.longitude,
    },
    hasMap: GOOGLE_BUSINESS_PROFILE_URL,
    // Sin la URL de búsqueda `google.com/search?kgmid=…`: no es un perfil de la entidad.
    sameAs: [GOOGLE_BUSINESS_PROFILE_URL, INSTAGRAM_PROFILE_URL],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: BUSINESS_HOURS.opens,
        closes: BUSINESS_HOURS.closes,
      },
    ],
    founder: { "@id": PERSON_ID },
    employee: { "@id": PERSON_ID },
    ...(includeReviews
      ? {
          aggregateRating: buildGoogleAggregateRatingJsonLd(),
          review: buildGoogleReviewsJsonLd(),
        }
      : {}),
    ...extra,
  };
}

/** Servicio de voz online en otra ciudad. El negocio sigue siendo el de Chillán. */
export function buildVoiceCityServiceJsonLd({
  path,
  city,
  region,
  description,
}: {
  path: string;
  city: string;
  region: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Terapia de voz online",
    serviceType: "Terapia de voz",
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": MEDICAL_BUSINESS_ID },
    areaServed: {
      "@type": "City",
      name: city,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: region,
      },
    },
  };
}
