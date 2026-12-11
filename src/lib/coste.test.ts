import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { costeEquipo, detalleCoste } from "./coste.ts";

// Datos reales del catálogo: los tests fijan los tramos verificados en la
// web oficial de cada fabricante el 2026-12-12. Si un precio cambia, hay que
// re-verificarlo en la fuente y actualizar datos y test a la vez.
const datos = JSON.parse(
  readFileSync(new URL("../data/herramientas.json", import.meta.url), "utf8")
);
const porSlug = (slug: string) => datos.find((h: { slug: string }) => h.slug === slug);
const costes = (slug: string) => [1, 3, 5, 10].map((n) => costeEquipo(porSlug(slug), n));

test("sin precio publicado devuelve null (consultar), nunca un número", () => {
  for (const slug of ["ifisia", "gesden", "agendapro", "mn-program"]) {
    assert.deepEqual(costes(slug), [null, null, null, null], slug);
  }
});

test("Serenna: Clínica 29 € con 2 fisios + 4 €/fisio, no 19×3", () => {
  assert.deepEqual(costes("serenna"), [19, 33, 41, null]); // >7: Enterprise a medida
  assert.equal(detalleCoste(porSlug("serenna"), 3)?.plan, "Clínica");
});

test("Proodoos: tramos por nº de profesionales", () => {
  assert.deepEqual(costes("proodoos"), [19, 50, 75, 75]);
});

test("TIMP: por centro según profesionales, no 50×3", () => {
  assert.deepEqual(costes("timp"), [50, 85, 130, 130]);
});

test("AI.FISIO: Clínica 69 € (2–3), sin plan publicado para 10", () => {
  assert.deepEqual(costes("ai-fisio"), [29, 69, 99, null]);
});

test("Nubimed: escala por usuario con agenda (Lite 30,60 + 2,70 extra)", () => {
  assert.deepEqual(costes("nubimed"), [30.6, 36, 41.4, 54.9]);
});

test("byclinics: Avanzado 59 € (2–4) y Pro 89 € (hasta 10), pago mensual", () => {
  assert.deepEqual(costes("byclinics"), [29, 59, 89, 89]);
});

test("base + extra por profesional: Profisio, PsicoGest, Docfav, Qclinicas", () => {
  assert.deepEqual(costes("profisio"), [19.99, 59.96, 79.94, 129.89]);
  assert.deepEqual(costes("psicogest"), [9.99, 49.97, 69.95, 119.9]);
  assert.deepEqual(costes("docfav"), [33.25, 49.91, 66.57, 108.22]);
  assert.deepEqual(costes("qclinicas-cloud"), [12.9, 32.7, 52.5, 102]);
});

test("tramos por agenda/usuario: Clinic Cloud, Archivex, ZeeClip, DriCloud", () => {
  assert.deepEqual(costes("clinic-cloud"), [29, 49, 69, 129]);
  assert.deepEqual(costes("archivex"), [60, 90, 90, 120]);
  assert.deepEqual(costes("zeeclip"), [25.9, 89.95, 89.95, null]); // >6 usuarios: sin tramo
  assert.deepEqual(costes("dricloud"), [42, 129, 249, 249]);
});

test("plan plano por clínica/centro no escala", () => {
  for (const slug of ["tactivo", "flowww", "dentasys", "sammy", "clinni"]) {
    const [c1, c3, c5, c10] = costes(slug);
    assert.ok(c1 !== null && c1 === c3 && c3 === c5 && c5 === c10, slug);
  }
});

test("Doctoralia Pro: solo precio por especialista verificado", () => {
  assert.deepEqual(costes("doctoralia-pro"), [89, null, null, null]);
});

test("equipo inválido devuelve null", () => {
  assert.equal(costeEquipo(porSlug("serenna"), 0), null);
  assert.equal(costeEquipo(porSlug("serenna"), -2), null);
  assert.equal(costeEquipo(porSlug("serenna"), 2.5), null);
});

test("todo programa con precio tiene tramos y coste a 1 profesional = precio de entrada", () => {
  for (const h of datos) {
    if (h.precio_desde === null) {
      assert.equal(h.planes_coste, null, h.slug);
    } else {
      assert.ok(h.planes_coste?.tramos?.length, h.slug);
      assert.equal(costeEquipo(h, 1), h.precio_desde, h.slug);
    }
  }
});
