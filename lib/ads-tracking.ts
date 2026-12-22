/** ID de Google Ads (gtag). Override con NEXT_PUBLIC_GOOGLE_ADS_ID. */
export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "AW-18364805586";

/**
 * Conversión "Contacto" / Clic WhatsApp.
 * Override: NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO
 */
export const GOOGLE_ADS_CONVERSION_SEND_TO =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO?.trim() ||
  "AW-18364805586/rBy6CNrQsNocENLjgrVE";

/**
 * Limpia la etiqueta antes de mandarla a Google Ads: si es un link de WhatsApp
 * (wa.me, api.whatsapp.com, whatsapp://) deja solo la base sin query ni hash,
 * para que el mensaje prellenado (que puede nombrar diagnósticos) no llegue
 * al tracking. El link que abre el usuario no cambia.
 */
export function sanitizeWhatsAppTrackingLabel(label?: string): string {
  const raw = (label ?? "").trim();
  if (!raw) return "";
  const isWhatsApp =
    /^(https?:)?\/\/(www\.)?(wa\.me|api\.whatsapp\.com|whatsapp\.com)(\/|$)/i.test(raw) ||
    /^whatsapp:/i.test(raw);
  if (!isWhatsApp && !/[?&]text=/i.test(raw)) return raw;
  const cut = raw.search(/[?#]/);
  return cut === -1 ? raw : raw.slice(0, cut);
}

/**
 * Dispara tracking de lead WhatsApp para Google Ads.
 * Equivale al fragmento "Clic" de Ads (`gtag_report_conversion`), pero sin
 * `return false` ni redirect: el CTA abre WhatsApp en pestaña nueva.
 */
export function trackWhatsAppLead(label?: string) {
  if (typeof window === "undefined") return;

  label = sanitizeWhatsAppTrackingLabel(label);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "whatsapp_lead", label: label ?? "" });

  const gtag = window.gtag;
  if (!gtag) return;

  gtag("event", "whatsapp_lead", {
    event_category: "engagement",
    event_label: label ?? "",
    send_to: GOOGLE_ADS_ID,
  });

  // Fragmento Contacto: AW-18364805586/rBy6CNrQsNocENLjgrVE
  gtag("event", "conversion", {
    send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
    value: 1.0,
    currency: "CLP",
  });
}
