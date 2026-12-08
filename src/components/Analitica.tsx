import Script from "next/script";

/**
 * Analítica Umami (J11): sin cookies, no requiere banner de consentimiento.
 * Solo se activa si NEXT_PUBLIC_UMAMI_WEBSITE_ID está definido en el entorno
 * (se configura al conectar el dominio softwareclinicas.es y crear el sitio
 * en Umami Cloud). Sin esa variable, no se carga ningún script.
 */
export default function Analitica() {
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!websiteId) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      strategy="afterInteractive"
    />
  );
}
