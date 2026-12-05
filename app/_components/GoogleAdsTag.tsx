import Script from "next/script";
import { preload } from "react-dom";
import { GOOGLE_ADS_ID } from "@/lib/ads-tracking";

const GOOGLE_ADS_SCRIPT_URL =
  `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_ADS_ID)}`;

/**
 * Etiqueta base de Google Ads. Carga en todo el sitio (incl. /ads).
 * Conversión WhatsApp: NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO=AW-…/label
 */
export function GoogleAdsTag() {
  preload(GOOGLE_ADS_SCRIPT_URL, { as: "script", fetchPriority: "low" });

  return (
    <>
      {/* La cola queda disponible antes de hidratar los CTA de WhatsApp. */}
      <Script id="google-ads-gtag" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(GOOGLE_ADS_ID)});
        `}
      </Script>
      <Script
        src={GOOGLE_ADS_SCRIPT_URL}
        strategy="afterInteractive"
        fetchPriority="low"
      />
    </>
  );
}
