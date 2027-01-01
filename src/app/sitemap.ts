import type { MetadataRoute } from "next";
import analisisPares from "@/data/analisis-pares.json";
import alternativasData from "@/data/alternativas.json";
import { herramientas } from "@/lib/herramientas";
import { SITE_URL } from "@/lib/seo";

const analisisMap = analisisPares as Record<string, unknown>;

// Inventario (re-auditoría 12 dic 2026, ver registro-urls.md):
// - Entran solo URLs indexables con contenido propio.
// - /alternativas/*: solo entran las reconstruidas con análisis propio
//   (src/data/alternativas.json); el resto va noindex,follow (política J38)
//   y sigue enlazado desde las fichas.
// - /guias/software-fisioterapia-gratis se fusionó en
//   /software-fisioterapia-gratis (301); una sola URL canónica «gratis».
// - /quienes-somos y /contacto entran (páginas de confianza enlazadas en
//   el pie). /aviso-legal, /privacidad y /cookies quedan fuera a propósito:
//   indexables y enlazadas en el pie, sin valor de búsqueda propio.
// - lastmod solo cuando hay fecha real: fecha de verificación de datos en
//   fichas/comparativas y fecha de edición en las páginas tocadas. Nada de
//   lastmod uniforme inventado; changefreq/priority se omiten (Google los
//   ignora).
const EDITADAS_2026_12_12 = new Set([
  "",
  "/software-fisioterapia",
  "/software-clinicas",
  "/software-psicologia",
  "/software-nutricion",
  "/software-podologia",
  "/software-fisioterapia-gratis",
  "/calculadora-precio",
  "/verifactu-clinicas",
  "/metodologia",
  "/guias",
  "/guias/verifactu-para-clinicas",
  "/quienes-somos",
  "/contacto",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/software-fisioterapia",
    "/software-clinicas",
    "/software-psicologia",
    "/software-nutricion",
    "/software-podologia",
    "/software-fisioterapia-gratis",
    "/calculadora-precio",
    "/verifactu-clinicas",
    "/metodologia",
    "/guias",
    "/guias/como-elegir-software-fisioterapia",
    "/guias/cuanto-cuesta-software-clinica",
    "/guias/verifactu-para-clinicas",
    "/webs-para-clinicas",
    "/quienes-somos",
    "/contacto",
    "/insignia-precio-verificado",
    "/recomendador",
    "/calculadora-ausencias",
    "/comparador",
    "/checklist-migracion",
    "/plantillas",
  ];
  const entradas: MetadataRoute.Sitemap = staticPages.map((path) => ({
    // La home con barra final, igual que su canonical ("/").
    url: path === "" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    ...(EDITADAS_2026_12_12.has(path) ? { lastModified: new Date("2026-12-12") } : {}),
    // Página de insignia/inserción creada el 16 dic 2026 (activo J23).
    ...(path === "/insignia-precio-verificado"
      ? { lastModified: new Date("2026-12-16") }
      : {}),
    // Recomendador guiado creado el 17 dic 2026 (J30).
    ...(path === "/recomendador" ? { lastModified: new Date("2026-12-17") } : {}),
    // Calculadora de ausencias creada el 18 dic 2026 (J32); /guias
    // enlaza la nueva herramienta desde ese día.
    ...(path === "/calculadora-ausencias" || path === "/guias"
      ? { lastModified: new Date("2026-12-18") }
      : {}),
    // Comparador libre creado el 22 dic 2026 (J33); /guias enlaza la
    // nueva herramienta desde ese día.
    ...(path === "/comparador" || path === "/guias"
      ? { lastModified: new Date("2026-12-22") }
      : {}),
    // Checklist de migración creada el 23 dic 2026 (J33); /guias enlaza
    // la nueva herramienta desde ese día.
    ...(path === "/checklist-migracion" || path === "/guias"
      ? { lastModified: new Date("2026-12-23") }
      : {}),
    // Plantillas descargables creadas el 24 dic 2026 (J33); /guias
    // enlaza la nueva herramienta desde ese día.
    ...(path === "/plantillas" || path === "/guias"
      ? { lastModified: new Date("2026-12-24") }
      : {}),
    // Home retocada el 17 dic 2026 (SEO/diseño: título, schema, guías).
    ...(path === "" ? { lastModified: new Date("2026-12-17") } : {}),
  }));
  for (const h of herramientas) {
    entradas.push({
      url: `${SITE_URL}/herramienta/${h.slug}`,
      lastModified: new Date(h.fecha_fuente),
    });
  }
  // Solo alternativas reconstruidas con análisis propio (Fase 2 Prompt 2);
  // el resto sigue noindex y fuera del sitemap. lastmod = fecha real en
  // que se reconstruyó cada una (primera tanda 12 dic 2026; segunda tanda
  // —Clinni, Proodoos, Profisio y Fibbel— 25 dic 2026; tercera tanda
  // multi-especialidad —Nubimed, Clinic Cloud, byclinics y Docfav— 28 dic 2026;
  // cuarta tanda de fisioterapia —Tactivo, AI.FISIO, ZeeClip y TIMP— 29 dic 2026;
  // quinta tanda —Reasoning Physios, Sammy, Archivex y DriCloud— 30 dic 2026).
  const FECHA_ALTERNATIVAS: Record<string, string> = {
    clinni: "2026-12-25",
    fibbel: "2026-12-25",
    profisio: "2026-12-25",
    proodoos: "2026-12-25",
    nubimed: "2026-12-28",
    "clinic-cloud": "2026-12-28",
    byclinics: "2026-12-28",
    docfav: "2026-12-28",
    tactivo: "2026-12-29",
    "ai-fisio": "2026-12-29",
    zeeclip: "2026-12-29",
    timp: "2026-12-29",
    "reasoning-physios": "2026-12-30",
    sammy: "2026-12-30",
    archivex: "2026-12-30",
    dricloud: "2026-12-30",
  };
  for (const slug of Object.keys(alternativasData as Record<string, unknown>)) {
    entradas.push({
      url: `${SITE_URL}/alternativas/${slug}`,
      lastModified: new Date(FECHA_ALTERNATIVAS[slug] ?? "2026-12-12"),
    });
  }
  // Solo comparativas con análisis editorial propio (política J38);
  // el resto no se indexa y no entra en el sitemap. lastmod = fecha de
  // verificación de datos, salvo los pares cuyo análisis se redactó
  // después (31 dic 2026: Serenna–Fibbel, Profisio–Tactivo,
  // AI.FISIO–ZeeClip, Nubimed–byclinics y DriCloud–Archivex;
  // 1 ene 2027: Docfav–Clinic Cloud, Docfav–Nubimed,
  // Clinic Cloud–byclinics, Qclinicas Cloud–byclinics y
  // Clinni–byclinics).
  const FECHA_ANALISIS: Record<string, string> = {
    "serenna-vs-fibbel": "2026-12-31",
    "profisio-vs-tactivo": "2026-12-31",
    "ai-fisio-vs-zeeclip": "2026-12-31",
    "nubimed-vs-byclinics": "2026-12-31",
    "dricloud-vs-archivex": "2026-12-31",
    "docfav-vs-clinic-cloud": "2027-01-01",
    "docfav-vs-nubimed": "2027-01-01",
    "clinic-cloud-vs-byclinics": "2027-01-01",
    "qclinicas-cloud-vs-byclinics": "2027-01-01",
    "clinni-vs-byclinics": "2027-01-01",
  };
  for (let i = 0; i < herramientas.length; i++) {
    for (let j = i + 1; j < herramientas.length; j++) {
      const a = herramientas[i];
      const b = herramientas[j];
      const par = `${a.slug}-vs-${b.slug}`;
      if (!analisisMap[par] && !analisisMap[`${b.slug}-vs-${a.slug}`]) continue;
      entradas.push({
        url: `${SITE_URL}/comparar/${par}`,
        lastModified: new Date(
          FECHA_ANALISIS[par] ??
            (a.fecha_fuente > b.fecha_fuente ? a.fecha_fuente : b.fecha_fuente),
        ),
      });
    }
  }
  return entradas;
}
