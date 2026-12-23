import assert from "node:assert/strict";
import test from "node:test";
import {
  FASES_MIGRACION,
  TODOS_IDS,
  hechosDesdeParametro,
  normalizarHechos,
  pendientes,
  progreso,
  progresoFase,
  textoPendientes,
} from "./migracion.ts";

test("la checklist no tiene ids duplicados y cada fase tiene puntos", () => {
  assert.equal(new Set(TODOS_IDS).size, TODOS_IDS.length);
  for (const fase of FASES_MIGRACION) assert.ok(fase.puntos.length >= 3, fase.id);
});

test("normalizarHechos descarta desconocidos y duplicados, ordena por la checklist", () => {
  const primero = TODOS_IDS[0];
  const segundo = TODOS_IDS[1];
  assert.deepEqual(normalizarHechos([segundo, "no-existe", primero, segundo]), [
    primero,
    segundo,
  ]);
});

test("hechosDesdeParametro restaura la URL compartida y tolera vacío", () => {
  assert.deepEqual(hechosDesdeParametro(null), []);
  assert.deepEqual(hechosDesdeParametro(""), []);
  assert.deepEqual(hechosDesdeParametro(`${TODOS_IDS[2]},retirado`), [TODOS_IDS[2]]);
});

test("progreso cuenta solo ids válidos y llega al 100 % con todo marcado", () => {
  assert.deepEqual(progreso([]), { hechos: 0, total: TODOS_IDS.length, porcentaje: 0 });
  const completo = progreso(TODOS_IDS);
  assert.equal(completo.hechos, TODOS_IDS.length);
  assert.equal(completo.porcentaje, 100);
  assert.equal(progreso(["inventado"]).hechos, 0);
});

test("progresoFase cuenta solo los puntos de esa fase", () => {
  const fase = FASES_MIGRACION[0];
  const p = progresoFase(fase, [fase.puntos[0].id, TODOS_IDS[TODOS_IDS.length - 1]]);
  assert.equal(p.hechos, 1);
  assert.equal(p.total, fase.puntos.length);
});

test("pendientes y textoPendientes listan lo que falta, sin inventar al completar", () => {
  assert.equal(pendientes([]).length, TODOS_IDS.length);
  assert.equal(pendientes(TODOS_IDS).length, 0);
  const texto = textoPendientes([TODOS_IDS[0]]);
  assert.match(texto, new RegExp(`1/${TODOS_IDS.length} hechos`));
  assert.ok(!texto.includes(`- ${FASES_MIGRACION[0].puntos[0].titulo}`));
  assert.match(textoPendientes(TODOS_IDS), /completada/);
});
