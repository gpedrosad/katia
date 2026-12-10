"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackWhatsAppLead } from "@/lib/ads-tracking";

type TrackedWhatsAppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/**
 * Enlace de WhatsApp con el mismo tracking que `WhatsAppCTA`
 * (`whatsapp_lead` en dataLayer + conversión Contacto de Ads), pero sin estilos
 * propios. Sirve para enlaces de texto, header y footer (server components).
 */
export function TrackedWhatsAppLink({
  href,
  onClick,
  children,
  ...rest
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      href={href}
      {...rest}
      onClick={(event) => {
        trackWhatsAppLead(href);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
