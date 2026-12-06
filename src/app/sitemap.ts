import type { MetadataRoute } from "next";
import { herramientas } from "@/lib/herramientas";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const fechaMax = herramientas.reduce((max, h) => (h.fecha_fuente > max ? h.fecha_fuente : max), "2026-12-06");
  const staticPages = ["", "/software-fisioterapia", "/software-clinicas", "/software-psicologia", "/software-nutricion", "/software-podologia", "/software-fisioterapia-gratis", "/calculadora-precio", "/verifactu-clinicas", "/metodologia", "/guias", "/guias/como-elegir-software-fisioterapia", "/guias/cuanto-cuesta-software-clinica", "/guias/verifactu-para-clinicas", "/guias/software-fisioterapia-gratis"];
  const entradas: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(fechaMax),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  for (const h of herramientas) {
    entradas.push({
      url: `${SITE_URL}/herramienta/${h.slug}`,
      lastModified: new Date(h.fecha_fuente),
      changeFrequency: "weekly",
      priority: 0.7,
    });
    entradas.push({
      url: `${SITE_URL}/alternativas/${h.slug}`,
      lastModified: new Date(h.fecha_fuente),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }
  for (let i = 0; i < herramientas.length; i++) {
    for (let j = i + 1; j < herramientas.length; j++) {
      const a = herramientas[i];
      const b = herramientas[j];
      entradas.push({
        url: `${SITE_URL}/comparar/${a.slug}-vs-${b.slug}`,
        lastModified: new Date(a.fecha_fuente > b.fecha_fuente ? a.fecha_fuente : b.fecha_fuente),
        changeFrequency: "weekly",
        priority: 0.5,
      });
    }
  }
  return entradas;
}
