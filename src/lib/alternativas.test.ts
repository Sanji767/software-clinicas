import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { costeEquipo, type DatosCoste } from "./coste.ts";
import { precioSinIva } from "./logica.ts";

/**
 * Integridad de las alternativas reconstruidas con análisis propio
 * (src/data/alternativas.json): son las únicas /alternativas/* indexables
 * y en el sitemap (política J38), así que cada una debe tener motivo,
 * criterio, veredicto, 5 alternativas reales ordenadas por el criterio
 * declarado (coste estimado a 3 profesionales, sin IVA) y checklist.
 * Si el orden dejara de cumplirse al re-verificar precios, la prueba
 * rompe y obliga a reordenar o a cambiar el criterio declarado.
 */

type Herramienta = DatosCoste & { slug: string };
type Analisis = {
  motivo: string;
  criterio: string;
  veredicto: string;
  alternativas: { slug: string; nota: string }[];
  checklist: string[];
};

const herramientas = JSON.parse(
  readFileSync(new URL("../data/herramientas.json", import.meta.url), "utf8"),
) as Herramienta[];
const analisis = JSON.parse(
  readFileSync(new URL("../data/alternativas.json", import.meta.url), "utf8"),
) as Record<string, Analisis>;
const porSlug = new Map(herramientas.map((h) => [h.slug, h]));

test("cada análisis es de un programa real y trae motivo, criterio y veredicto", () => {
  for (const [slug, a] of Object.entries(analisis)) {
    assert.ok(porSlug.has(slug), `${slug} no existe en herramientas.json`);
    for (const campo of ["motivo", "criterio", "veredicto"] as const) {
      assert.ok(a[campo].trim().length >= 80, `${slug}: ${campo} demasiado corto`);
    }
    assert.match(a.criterio, /coste estimado con 3 profesionales/, `${slug}: criterio no declarado`);
    assert.match(a.criterio, /No es un ranking de calidad/, `${slug}: falta la nota de no-ranking`);
  }
});

test("5 alternativas reales por página, sin repetidas ni el propio programa, con nota propia", () => {
  for (const [slug, a] of Object.entries(analisis)) {
    assert.equal(a.alternativas.length, 5, `${slug}: deben ser 5 alternativas`);
    const slugs = a.alternativas.map((x) => x.slug);
    assert.equal(new Set(slugs).size, 5, `${slug}: alternativas repetidas`);
    assert.ok(!slugs.includes(slug), `${slug}: se lista a sí mismo`);
    for (const alt of a.alternativas) {
      assert.ok(porSlug.has(alt.slug), `${slug}: alternativa desconocida ${alt.slug}`);
      assert.ok(alt.nota.trim().length >= 80, `${slug} -> ${alt.slug}: nota demasiado corta`);
    }
    const notas = a.alternativas.map((x) => x.nota);
    assert.equal(new Set(notas).size, notas.length, `${slug}: notas duplicadas entre alternativas`);
  }
});

test("el orden cumple el criterio declarado: coste a 3 profesionales sin IVA ascendente", () => {
  for (const [slug, a] of Object.entries(analisis)) {
    const costes = a.alternativas.map((alt) => {
      const h = porSlug.get(alt.slug)!;
      const coste = costeEquipo(h, 3);
      assert.notEqual(coste, null, `${slug} -> ${alt.slug}: sin coste a 3, no puede ordenarse`);
      return precioSinIva(coste, h.planes_coste?.iva)!;
    });
    const ordenados = [...costes].sort((x, y) => x - y);
    assert.deepEqual(costes, ordenados, `${slug}: orden ${costes} no sigue el criterio declarado`);
  }
});

test("checklist de migración con al menos 4 puntos únicos por página", () => {
  for (const [slug, a] of Object.entries(analisis)) {
    assert.ok(a.checklist.length >= 4, `${slug}: checklist demasiado corta`);
    assert.equal(new Set(a.checklist).size, a.checklist.length, `${slug}: checklist con duplicados`);
    for (const item of a.checklist) {
      assert.ok(item.trim().length >= 40, `${slug}: punto de checklist demasiado corto`);
    }
  }
});
