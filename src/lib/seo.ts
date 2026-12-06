import type { Herramienta } from "@/lib/herramientas";

export const SITE_URL = "https://software-clinicas-one.vercel.app";
export const SITE_NAME = "SoftwareClínicas";
export const FECHA_VERIFICACION = "2026-12-06";

export function jsonLdWebsite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "es-ES",
    description:
      "Comparador independiente de software de gestión para clínicas y fisioterapia en España, con precios verificados en la web oficial de cada fabricante.",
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
        ...(h.precio_desde !== null
          ? {
              offers: {
                "@type": "Offer",
                price: h.precio_desde,
                priceCurrency: "EUR",
                description: `Precio de entrada verificado el ${FECHA_VERIFICACION}: ${h.precio_texto}`,
              },
            }
          : {}),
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
      item: `${SITE_URL}${m.ruta}`,
    })),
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
    ...(h.precio_desde !== null
      ? {
          offers: {
            "@type": "Offer",
            price: h.precio_desde,
            priceCurrency: "EUR",
            description: `Precio de entrada verificado el ${FECHA_VERIFICACION}: ${h.precio_texto}`,
          },
        }
      : {}),
  };
}
