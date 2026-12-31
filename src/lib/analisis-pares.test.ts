import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

/**
 * Integridad de las comparativas X vs Y con análisis propio
 * (src/data/analisis-pares.json): son las únicas /comparar/* indexables
 * y en el sitemap (política J38), así que cada clave debe ser un par
 * real en el orden canónico que genera la ruta (orden de
 * herramientas.json), con resumen, cuándo gana cada uno y veredicto
 * propios y sin textos repetidos. Un par de sectores distintos solo
 * se indexa si tiene este análisis (hay 2 cruzados históricos).
 */

type Herramienta = { slug: string };
type Analisis = {
  resumen: string;
  ganaA: string;
  ganaB: string;
  veredicto: string;
};

const herramientas = JSON.parse(
  readFileSync(new URL("../data/herramientas.json", import.meta.url), "utf8"),
) as Herramienta[];
const analisis = JSON.parse(
  readFileSync(new URL("../data/analisis-pares.json", import.meta.url), "utf8"),
) as Record<string, Analisis>;
const porSlug = new Map(herramientas.map((h) => [h.slug, h]));
const orden = new Map(herramientas.map((h, i) => [h.slug, i]));

test("cada análisis es un par real y en orden canónico", () => {
  for (const clave of Object.keys(analisis)) {
    const [a, b] = clave.split("-vs-");
    assert.ok(a && b && a !== b, `${clave}: par mal formado`);
    assert.ok(porSlug.has(a), `${clave}: ${a} no existe en herramientas.json`);
    assert.ok(porSlug.has(b), `${clave}: ${b} no existe en herramientas.json`);
    assert.ok(
      (orden.get(a) ?? 0) < (orden.get(b) ?? 0),
      `${clave}: no está en el orden canónico de la ruta`,
    );
  }
});

test("resumen, cuándo gana cada uno y veredicto propios y completos", () => {
  const textos: string[] = [];
  for (const [clave, a] of Object.entries(analisis)) {
    for (const campo of ["resumen", "ganaA", "ganaB", "veredicto"] as const) {
      assert.ok(
        a[campo].trim().length >= (campo === "veredicto" ? 40 : 80),
        `${clave}: ${campo} demasiado corto`,
      );
      textos.push(a[campo].trim());
    }
    assert.notEqual(a.ganaA.trim(), a.ganaB.trim(), `${clave}: ganaA = ganaB`);
  }
  assert.equal(
    new Set(textos).size,
    textos.length,
    "hay textos repetidos entre comparativas",
  );
});
