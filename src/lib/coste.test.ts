import assert from "node:assert/strict";
import test from "node:test";
import { costeEquipo } from "./coste.ts";

const porProfesional = { precio_desde: 19, modelo_cobro: "Por plan + por profesional" };
const porClinica = { precio_desde: 45, modelo_cobro: "Por clínica" };
const porPlan = { precio_desde: 29.99, modelo_cobro: "Por plan" };
const sinPrecio = { precio_desde: null, modelo_cobro: "Por plan" };

test("sin precio publicado devuelve null (consultar), nunca un número", () => {
  assert.equal(costeEquipo(sinPrecio, 1), null);
  assert.equal(costeEquipo(sinPrecio, 10), null);
});

test("modelo por profesional multiplica por el equipo (1/3/5/10)", () => {
  assert.equal(costeEquipo(porProfesional, 1), 19);
  assert.equal(costeEquipo(porProfesional, 3), 57);
  assert.equal(costeEquipo(porProfesional, 5), 95);
  assert.equal(costeEquipo(porProfesional, 10), 190);
});

test("modelo por clínica no multiplica", () => {
  assert.equal(costeEquipo(porClinica, 1), 45);
  assert.equal(costeEquipo(porClinica, 10), 45);
});

test("modelo por plan no multiplica", () => {
  assert.equal(costeEquipo(porPlan, 5), 29.99);
});

test("equipo inválido devuelve null", () => {
  assert.equal(costeEquipo(porProfesional, 0), null);
  assert.equal(costeEquipo(porProfesional, -2), null);
  assert.equal(costeEquipo(porProfesional, 2.5), null);
});
