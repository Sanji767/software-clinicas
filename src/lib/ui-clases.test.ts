import assert from "node:assert/strict";
import test from "node:test";
import { clasesBoton, clasesChip, clasesInsignia, clasesTarjeta } from "./ui-clases.ts";

test("todo botón del sistema tiene objetivo táctil de 44px (min-h-11)", () => {
  for (const variante of [
    "primario",
    "primarioCompacto",
    "primarioGrande",
    "secundario",
    "secundarioGrande",
  ] as const) {
    assert.match(clasesBoton(variante), /min-h-11/, variante);
    assert.match(clasesBoton(variante), /rounded-full/, variante);
  }
  assert.match(clasesChip(true), /min-h-11/);
  assert.match(clasesChip(false), /min-h-11/);
});

test("primario usa el color de marca y su hover; secundario, borde de token", () => {
  assert.match(clasesBoton("primario"), /bg-primary /);
  assert.match(clasesBoton("primario"), /hover:bg-primary-mid/);
  assert.match(clasesBoton("secundario"), /border-borde/);
});

test("tarjeta e insignia usan tokens, no valores sueltos", () => {
  assert.match(clasesTarjeta(), /rounded-tarjeta/);
  assert.match(clasesTarjeta(), /shadow-tarjeta/);
  assert.doesNotMatch(clasesTarjeta(), /shadow-\[/);
  assert.match(clasesInsignia(), /text-primary-text/);
});

test("las clases extra se añaden sin perder la base", () => {
  assert.match(clasesBoton("primario", "mt-4"), /^inline-flex .* mt-4$/);
  assert.match(clasesTarjeta("p-5"), /p-5$/);
});
