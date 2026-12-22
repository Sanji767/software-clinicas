import assert from "node:assert/strict";
import test from "node:test";
import {
  indiceCosteMasBajo,
  normalizarSeleccion,
  seleccionDesdeParametro,
} from "./comparador.ts";

const VALIDOS = ["serenna", "tufisio", "profisio", "tactivo", "fibbel", "gesden"];

test("la selección descarta duplicados, desconocidos y pasa de 4", () => {
  assert.deepEqual(
    normalizarSeleccion(["tufisio", "tufisio", "no-existe", "serenna", "profisio", "tactivo", "fibbel"], VALIDOS),
    ["tufisio", "serenna", "profisio", "tactivo"],
  );
});

test("la selección respeta el orden pedido y normaliza mayúsculas/espacios", () => {
  assert.deepEqual(normalizarSeleccion([" Fibbel ", "SERENNA"], VALIDOS), ["fibbel", "serenna"]);
});

test("URL compartida válida se restaura tal cual", () => {
  assert.deepEqual(seleccionDesdeParametro("gesden,serenna", VALIDOS, ["serenna", "tufisio"]), [
    "gesden",
    "serenna",
  ]);
});

test("URL con menos de 2 válidos se completa con los de por defecto sin duplicar", () => {
  assert.deepEqual(seleccionDesdeParametro("tufisio,retirado", VALIDOS, ["serenna", "tufisio"]), [
    "tufisio",
    "serenna",
  ]);
  assert.deepEqual(seleccionDesdeParametro(null, VALIDOS, ["serenna", "tufisio"]), [
    "serenna",
    "tufisio",
  ]);
  assert.deepEqual(seleccionDesdeParametro("", VALIDOS, ["serenna", "tufisio"]), [
    "serenna",
    "tufisio",
  ]);
});

test("coste más bajo: compara sin IVA (29,15 con IVA gana a 29 sin IVA)", () => {
  assert.equal(
    indiceCosteMasBajo([
      { coste: 29, iva: "sin IVA" },
      { coste: 29.15, iva: "IVA incluido" },
    ]),
    1,
  );
});

test("sin ganador que señalar: empate, un solo precio o ninguno publicado", () => {
  assert.equal(indiceCosteMasBajo([{ coste: 19 }, { coste: 19 }]), -1);
  assert.equal(indiceCosteMasBajo([{ coste: 19 }, { coste: null }]), -1);
  assert.equal(indiceCosteMasBajo([{ coste: null }, { coste: null }]), -1);
  assert.equal(indiceCosteMasBajo([{ coste: 19 }, { coste: 25 }, { coste: null }]), 0);
});
