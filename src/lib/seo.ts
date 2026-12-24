import type { Herramienta } from "@/lib/herramientas";

export const SITE_URL = "https://clinicasoftware.es";
export const SITE_NAME = "ClinicaSoftware.es";

export function jsonLdWebsite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "es-ES",
    description:
      "Comparador independiente de software de gestión para clínicas y fisioterapia en España, con precios verificados en la web oficial de cada fabricante.",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Offer veraz e igual a la tarjeta: precio_desde es el precio de entrada
// MENSUAL del fabricante (el mismo «Desde X €/mes» de la tarjeta), no un
// precio de venta nuestro — no vendemos software. Sin Offer si el
// fabricante no publica precio; nunca ratings inventados.
function ofertaDe(h: Herramienta) {
  if (h.precio_desde === null) return {};
  const iva = h.planes_coste?.iva;
  const pagoAnual = h.planes_coste?.pago === "anual";
  return {
    offers: {
      "@type": "Offer",
      price: h.precio_desde,
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: h.precio_desde,
        priceCurrency: "EUR",
        unitText: "mes",
        // Precio mensual equivalente: si el fabricante cobra anual, la
        // duración de facturación es un año, no un mes.
        billingDuration: pagoAnual ? "P1Y" : "P1M",
        ...(iva === "IVA incluido"
          ? { valueAddedTaxIncluded: true }
          : iva === "sin IVA"
            ? { valueAddedTaxIncluded: false }
            : {}),
      },
      description: `Precio de entrada mensual${pagoAnual ? " equivalente, con pago anual," : ""} del fabricante, verificado el ${h.fecha_fuente} en su web oficial: ${h.precio_texto}. ClinicaSoftware.es no vende este programa.`,
    },
  };
}

export function jsonLdItemList(nombre: string, lista: Herramienta[], ruta: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: nombre,
    url: `${SITE_URL}${ruta}`,
    numberOfItems: lista.length,
    itemListElement: lista.map((h, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: h.herramienta,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${SITE_URL}/herramienta/${h.slug}`,
        ...ofertaDe(h),
      },
    })),
  };
}

export function jsonLdFaq(preguntas: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function jsonLdBreadcrumb(migas: { nombre: string; ruta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: migas.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.nombre,
      item: m.ruta === "/" ? `${SITE_URL}/` : `${SITE_URL}${m.ruta}`,
    })),
  };
}

// Calculadora gratuita y sin registro: WebApplication veraz (precio 0,
// sin puerta de email). Sin ratings: no recogemos opiniones todavía.
export function jsonLdCalculadora() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de coste real por tamaño de equipo",
    url: `${SITE_URL}/calculadora-precio`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    description:
      "Coste mensual estimado de cada programa según el tamaño de equipo (1, 3, 5 o 10 profesionales) y la especialidad, por tramo de plan publicado en la web oficial de cada fabricante.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Recomendador guiado gratuito y sin registro (J30): WebApplication
// veraz, sin ratings ni promesas de «el mejor».
export function jsonLdRecomendador() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Recomendador de software para clínicas en 5 preguntas",
    url: `${SITE_URL}/recomendador`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    description:
      "Responde especialidad, tamaño de equipo, presupuesto, VeriFactu y WhatsApp, y ve qué programas cumplen tus cinco respuestas, ordenados por coste estimado de tu equipo con precios verificados en la web oficial de cada fabricante.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Calculadora de ausencias gratuita y sin registro (J32): WebApplication
// veraz; el cálculo parte de los números del usuario, sin medias del
// sector ni promesas de recuperación.
export function jsonLdCalculadoraAusencias() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de ausencias y huecos de agenda para clínicas",
    url: `${SITE_URL}/calculadora-ausencias`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    description:
      "Calcula con tus propios números el ingreso mensual que pierdes por citas a las que el paciente no viene y cuántas sesiones tendrías que recuperar para que los recordatorios se paguen solos.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Comparador libre gratuito y sin registro (J33): WebApplication veraz,
// sin ratings ni «ganador»: solo datos verificados lado a lado.
export function jsonLdComparador() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Comparador libre de software para clínicas",
    url: `${SITE_URL}/comparador`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    description:
      "Elige de 2 a 4 programas de software para clínicas y compáralos lado a lado: coste estimado para tu equipo, VeriFactu y su declaración responsable, WhatsApp, plan gratis y prueba, con precios verificados en la web oficial de cada fabricante.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Checklist de migración gratuita y sin registro (J33): WebApplication
// veraz; el progreso vive en la URL, sin guardar datos del usuario.
export function jsonLdChecklistMigracion() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Checklist para cambiar de software de clínica sin perder pacientes",
    url: `${SITE_URL}/checklist-migracion`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    description:
      "Checklist interactiva en 6 fases para migrar de software de gestión de clínica: qué pedir por escrito antes de firmar, inventario de pacientes, agenda e historias, prueba de exportación, periodo en paralelo y cierre del programa anterior.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Plantillas descargables gratuitas y sin registro (J33): WebApplication
// veraz; solo documentos operativos internos, sin consentimientos
// clínicos ni recogida de datos.
export function jsonLdPlantillas() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Plantillas para elegir y cambiar de software de clínica",
    url: `${SITE_URL}/plantillas`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    description:
      "Tres plantillas en texto para descargar sin registro: preguntas para pedir presupuesto a un fabricante de software de clínica, hoja de valoración de una demo y registro de migración e incidencias.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

// Artículo de guía: autoría de la organización (sin persona inventada),
// fecha de modificación real de la última edición de contenido.
export function jsonLdArticulo(titulo: string, ruta: string, fechaModificacion: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: titulo,
    url: `${SITE_URL}${ruta}`,
    inLanguage: "es-ES",
    dateModified: fechaModificacion,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function jsonLdFicha(h: Herramienta) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: h.herramienta,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/herramienta/${h.slug}`,
    ...(h.empresa ? { author: { "@type": "Organization", name: h.empresa } } : {}),
    ...ofertaDe(h),
  };
}
