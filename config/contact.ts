/**
 * Constantes de contacto centralizadas para MP Group.
 * Actualizar aquí para reflejar cambios en toda la web.
 */
export const CONTACT = {
  /** Número con código país para WhatsApp (sin +) */
  whatsapp: "5491152490898",
  /** Teléfono para llamadas (formato display) */
  phone: "011 4501-4998",
  /** Teléfono alternativo */
  phoneAlt: "011 5249-0898",
  /** Teléfono href para tel: */
  phoneHref: "tel:+541145014998",
  /** Email de contacto */
  email: "contacto@mpgroup.com.ar",
  /** Mensaje por defecto para WhatsApp */
  whatsappMessage: "Hola, me interesa solicitar un servicio técnico.",
} as const;

/** URL completa de WhatsApp con mensaje predefinido */
export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? CONTACT.whatsappMessage);
  return `https://api.whatsapp.com/send/?phone=${CONTACT.whatsapp}&text=${text}`;
}
