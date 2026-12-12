/**
 * Correo de contacto publicado. Confirmado funcionando por el titular
 * (Email Routing de Cloudflare) el 12 de diciembre de 2026.
 * NEXT_PUBLIC_CONTACTO_EMAIL puede sobreescribirlo en el entorno.
 */
export const EMAIL_CONTACTO =
  process.env.NEXT_PUBLIC_CONTACTO_EMAIL || "hola@clinicasoftware.es";
