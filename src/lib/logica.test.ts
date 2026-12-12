import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  coincideSector,
  compararCosteSinIva,
  compararPrecioEntrada,
  diasPruebaDeclarados,
  esSi,
  normalizarTexto,
  precioEntradaSinIva,
  precioSinIva,
  tieneFuncion,
} from "./logica.ts";

// Datos reales del catálogo (verificados en webs oficiales el 2026-12-12):
// los conteos por sector fijan la coincidencia con sinónimos; si entra o
// sale un programa hay que actualizar datos y test a la vez.
const datos = JSON.parse(
  readFileSync(new URL("../data/herramientas.json", import.meta.url), "utf8")
);
const porSector = (sector: string) => datos.filter((h: never) => coincideSector(h, sector));

test("esSi: «Sí» con acento es sí; «Sin…» no", () => {
  assert.equal(esSi("Sí"), true);
  assert.equal(esSi("Si"), true);
  assert.equal(esSi("Si en todos los planes"), true);
  assert.equal(esSi("Sí, según el fabricante"), true);
  assert.equal(esSi("Sin tarjeta"), false);
  assert.equal(esSi("Sin permanencia"), false);
  assert.equal(esSi("No"), false);
  assert.equal(esSi(""), false);
});

test("tieneFuncion: cuenta la prosa positiva y excluye negaciones", () => {
  for (const positivo of [
    "Si",
    "Transcripción IA de pago",
    "Portal del paciente desde Esencial; agenda por WhatsApp con IA",
    "14 días sin tarjeta",
    "Sin tarjeta, sin permanencia (días de prueba no publicados)",
    "Declarado en FAQ (sin detalle)",
    "Recordatorios en planes; WhatsApp automático con Doctoralia Pro aparte",
    "Limitada",
    "Plan Free permanente",
  ]) {
    assert.equal(tieneFuncion(positivo), true, positivo);
  }
  for (const negativo of [
    "No",
    "No publicado",
    "No mencionado en página oficial",
    "No aplica",
    "Todavía no (web oficial: se adaptará antes de que entre en vigor)",
    "Solo demo",
    "Demo online",
    "Demo (sin prueba publicada)",
    "Solicitar información",
    "Multicentro a consultar",
    "No para pacientes (recordatorios email/SMS/push)",
    "",
  ]) {
    assert.equal(tieneFuncion(negativo), false, negativo);
  }
});

test("porSector: «Fisio» declara fisioterapia (17, con Qclinicas dentro)", () => {
  const fisio = porSector("Fisioterapia");
  assert.equal(fisio.length, 17);
  assert.ok(fisio.some((h: { slug: string }) => h.slug === "qclinicas-cloud"));
  assert.ok(fisio.some((h: { slug: string }) => h.slug === "sammy"));
  // Sin acentos en la consulta y con el sinónimo como consulta:
  assert.equal(porSector("fisioterapia").length, 17);
  assert.equal(porSector("Fisio").length, 17);
});

test("porSector: sinónimos y acentos en el resto de sectores", () => {
  assert.equal(porSector("Psicología").length, 7);
  assert.equal(porSector("psicologia").length, 7);
  assert.equal(porSector("Nutrición").length, 3);
  assert.equal(porSector("Podología").length, 2);
  assert.equal(porSector("Multi-especialidad").length, 10);
  // «odontología» (Qclinicas) declara dental:
  const dental = porSector("Dental");
  assert.ok(dental.some((h: { slug: string }) => h.slug === "qclinicas-cloud"));
  assert.equal(porSector("Odontología").length, dental.length);
  // Un sector no declarado no cuela a nadie:
  assert.equal(porSector("Logopedia").length, 1); // solo Archivex lo declara
});

test("orden sin IVA: 29,15 € IVA incluido ordena antes que 29 € sin IVA", () => {
  const proclinica = datos.find((h: { slug: string }) => h.slug === "proclinica");
  const clinicCloud = datos.find((h: { slug: string }) => h.slug === "clinic-cloud");
  assert.equal(proclinica.precio_desde, 29.15);
  assert.equal(proclinica.planes_coste.iva, "IVA incluido");
  assert.ok(Math.abs((precioEntradaSinIva(proclinica) as number) - 29.15 / 1.21) < 1e-9);
  assert.ok(compararPrecioEntrada(proclinica, clinicCloud) < 0);
  // La cifra mostrada sigue siendo la oficial: precioSinIva no muta datos.
  assert.equal(precioSinIva(42, "IVA incluido"), 42 / 1.21);
  assert.equal(precioSinIva(42, "sin IVA"), 42);
  assert.equal(precioSinIva(null, "sin IVA"), null);
});

test("orden sin IVA: nulos al final sin NaN y desempate por nombre", () => {
  const lista = [
    { herramienta: "Sin precio", slug: "sin-precio", precio_desde: null, planes_coste: null },
    { herramienta: "Serenna", slug: "serenna", precio_desde: 19, planes_coste: { iva: "sin IVA" } },
    { herramienta: "Proodoos", slug: "proodoos", precio_desde: 19, planes_coste: { iva: "sin IVA" } },
    { herramienta: "Barata", slug: "barata", precio_desde: 9.99, planes_coste: { iva: "sin IVA" } },
  ];
  const ordenada = [...lista].sort(compararPrecioEntrada).map((h) => h.herramienta);
  assert.deepEqual(ordenada, ["Barata", "Proodoos", "Serenna", "Sin precio"]);
  assert.ok(!Number.isNaN(compararPrecioEntrada(lista[0], lista[0])));
});

test("compararCosteSinIva: «pedir presupuesto» nunca gana ni ordena primero", () => {
  const conCoste = { herramienta: "A", coste: 129, iva: "IVA incluido" };
  const sinCoste = { herramienta: "B", coste: null, iva: null };
  assert.ok(compararCosteSinIva(conCoste, sinCoste) < 0);
  assert.ok(compararCosteSinIva(sinCoste, conCoste) > 0);
  assert.equal(compararCosteSinIva(sinCoste, { ...sinCoste }), 0);
});

test("normalizarTexto y días de prueba declarados", () => {
  assert.equal(normalizarTexto("Psicología"), "psicologia");
  assert.deepEqual(diasPruebaDeclarados(["14 días sin tarjeta", "Solo demo", "30 días gratis"]), [14, 30]);
});
