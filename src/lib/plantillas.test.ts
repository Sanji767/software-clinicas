import assert from "node:assert/strict";
import test from "node:test";
import { PLANTILLAS, plantillaPorId, textoPlantilla } from "./plantillas.ts";

test("hay tres plantillas operativas con ids y ficheros únicos", () => {
  assert.equal(PLANTILLAS.length, 3);
  assert.equal(new Set(PLANTILLAS.map((p) => p.id)).size, 3);
  assert.equal(new Set(PLANTILLAS.map((p) => p.fichero)).size, 3);
  for (const p of PLANTILLAS) {
    assert.ok(p.fichero.endsWith(".txt"), p.fichero);
    assert.ok(p.secciones.length >= 3, p.id);
    for (const s of p.secciones) assert.ok(s.lineas.length > 0, `${p.id}/${s.titulo}`);
  }
});

test("ninguna plantilla es un consentimiento ni pide datos de pacientes", () => {
  for (const p of PLANTILLAS) {
    const texto = textoPlantilla(p).toLowerCase();
    assert.ok(!texto.includes("consentimiento informado"), p.id);
    assert.ok(!texto.includes("dni del paciente"), p.id);
    assert.ok(!texto.includes("nombre del paciente:"), p.id);
  }
});

test("el texto descargable lleva título, aviso y todas las secciones", () => {
  for (const p of PLANTILLAS) {
    const texto = textoPlantilla(p);
    assert.ok(texto.startsWith(p.titulo.toUpperCase()), p.id);
    assert.ok(texto.includes(p.aviso), p.id);
    for (const s of p.secciones) assert.ok(texto.includes(s.titulo), `${p.id}/${s.titulo}`);
    assert.ok(texto.includes("ClinicaSoftware.es/plantillas"), p.id);
  }
});

test("preguntas al fabricante cubre coste, VeriFactu, RGPD y salida", () => {
  const p = plantillaPorId("preguntas-fabricante");
  assert.ok(p);
  const texto = textoPlantilla(p);
  for (const clave of ["con IVA y sin IVA", "declaración responsable", "encargado del tratamiento", "exportar", "permanencia"]) {
    assert.ok(texto.toLowerCase().includes(clave.toLowerCase()), clave);
  }
});

test("valoración de demo puntúa solo lo visto y sin pacientes reales", () => {
  const p = plantillaPorId("valoracion-demo");
  assert.ok(p);
  const texto = textoPlantilla(p);
  assert.ok(texto.includes("No metas datos reales de pacientes"));
  assert.ok(texto.includes("Veredicto:"));
});

test("id desconocido no devuelve plantilla", () => {
  assert.equal(plantillaPorId("consentimiento"), undefined);
  assert.equal(plantillaPorId(""), undefined);
});
