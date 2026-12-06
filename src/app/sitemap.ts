import type { MetadataRoute } from "next";
import { herramientas } from "@/lib/herramientas";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://software-clinicas-one.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/software-fisioterapia", "/software-clinicas", "/software-psicologia", "/software-nutricion", "/software-podologia", "/software-fisioterapia-gratis", "/calculadora-precio", "/verifactu-clinicas", "/metodologia", "/guias/como-elegir-software-fisioterapia", "/guias/cuanto-cuesta-software-clinica"];
  const fichas = herramientas.map((h) => `/herramienta/${h.slug}`);
  const alternativas = herramientas.map((h) => `/alternativas/${h.slug}`);
  const comparaciones: string[] = [];
  for (let i = 0; i < herramientas.length; i++) {
    for (let j = i + 1; j < herramientas.length; j++) {
      comparaciones.push(`/comparar/${herramientas[i].slug}-vs-${herramientas[j].slug}`);
    }
  }
  return [...staticPages, ...fichas, ...alternativas, ...comparaciones].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
