import assert from "node:assert/strict";
import test from "node:test";
import { calcularAusencias } from "./ausencias.ts";

const ejemplo = {
  citasSemana: 60,
  pctAusencias: 10,
  precioSesion: 40,
  pctRecuperable: 25,
  costeMensual: 30,
};

test("ejemplo de la página: huecos, pérdida y neto bajo el supuesto", () => {
  const r = calcularAusencias(ejemplo);
  // 60 × 52/12 = 260 citas/mes; 10 % = 26 huecos; 26 × 40 € = 1.040 €.
  assert.equal(Math.round(r.citasMes), 260);
  assert.equal(Math.round(r.huecosMes), 26);
  assert.equal(Math.round(r.perdidaMes), 1040);
  assert.equal(Math.round(r.perdidaAno), 12480);
  // Supuesto del usuario 25 %: 260 € recuperables − 30 € de coste.
  assert.equal(Math.round(r.recuperableMes), 260);
  assert.equal(Math.round(r.netoMes), 230);
  assert.equal(r.sesionesParaCubrirCoste, 1);
});

test("sin ausencias no hay pérdida ni porcentaje de cobertura", () => {
  const r = calcularAusencias({ ...ejemplo, pctAusencias: 0 });
  assert.equal(r.huecosMes, 0);
  assert.equal(r.perdidaMes, 0);
  assert.equal(r.netoMes, -30);
  assert.equal(r.pctHuecosParaCubrirCoste, null);
});

test("precio 0: no se inventa un punto de equilibrio", () => {
  const r = calcularAusencias({ ...ejemplo, precioSesion: 0 });
  assert.equal(r.perdidaMes, 0);
  assert.equal(r.sesionesParaCubrirCoste, null);
  assert.equal(r.pctHuecosParaCubrirCoste, null);
});

test("coste imposible de cubrir: el % necesario supera el 100", () => {
  const r = calcularAusencias({ ...ejemplo, costeMensual: 2000 });
  assert.ok(r.pctHuecosParaCubrirCoste !== null && r.pctHuecosParaCubrirCoste > 100);
  assert.ok(r.netoMes < 0);
});

test("entradas fuera de rango se limitan, nunca NaN", () => {
  const r = calcularAusencias({
    citasSemana: -5,
    pctAusencias: 150,
    precioSesion: Number.NaN,
    pctRecuperable: -20,
    costeMensual: Number.POSITIVE_INFINITY,
  });
  for (const v of Object.values(r)) {
    if (v !== null) assert.ok(Number.isFinite(v));
  }
  assert.equal(r.citasMes, 0);
  assert.equal(r.perdidaMes, 0);
});
