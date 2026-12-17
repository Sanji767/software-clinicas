import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { recomendar, type ProgramaRecomendable } from "./recomendador.ts";

// Datos reales del catálogo + declaraciones comprobadas el 2026-12-14:
// si un precio o una declaración cambian, hay que re-verificar en la web
// oficial y actualizar datos y test a la vez.
const datos = JSON.parse(
  readFileSync(new URL("../data/herramientas.json", import.meta.url), "utf8")
);
const declaraciones = JSON.parse(
  readFileSync(new URL("../data/declaraciones-verifactu.json", import.meta.url), "utf8")
);
const programas: ProgramaRecomendable[] = datos.map((h: ProgramaRecomendable) => ({
  ...h,
  estadoDeclaracion: declaraciones[h.slug].estado,
}));

const base = {
  especialidad: "Fisioterapia",
  equipo: 3,
  presupuestoMaxSinIva: null,
  verifactu: "indiferente" as const,
  whatsapp: false,
};

test("fisioterapia equipo 3: exactas ordenadas por coste del equipo, sin inventar", () => {
  const { exactas } = recomendar(programas, base);
  assert.equal(exactas.length, 17);
  const costes = exactas.map((r) => r.costeSinIva);
  const conCoste = costes.filter((c): c is number => c !== null);
  assert.deepEqual(conCoste, [...conCoste].sort((a, b) => a - b));
  // Sin precio publicado (iFisia) va al final, visible, nunca primero.
  assert.equal(exactas[exactas.length - 1].programa.slug, "ifisia");
  assert.equal(exactas[exactas.length - 1].costeSinIva, null);
});

test("presupuesto: compara sin IVA y lo no publicado no es exacto", () => {
  const { exactas } = recomendar(programas, { ...base, presupuestoMaxSinIva: 40 });
  assert.ok(exactas.length > 0);
  assert.ok(exactas.every((r) => r.costeSinIva !== null && r.costeSinIva <= 40));
  assert.ok(!exactas.some((r) => r.programa.slug === "ifisia"));
  const { cercanas } = recomendar(programas, { ...base, presupuestoMaxSinIva: 40 }, 28);
  const ifisia = cercanas.find((r) => r.programa.slug === "ifisia");
  assert.ok(ifisia?.fallos.some((f) => f.includes("no se puede comprobar")));
});

test("VeriFactu: «declara» y «declaración publicada» no son lo mismo", () => {
  const declara = recomendar(programas, { ...base, verifactu: "declara" });
  const publicada = recomendar(programas, { ...base, verifactu: "declaracion-publicada" });
  assert.ok(publicada.exactas.length > 0);
  assert.ok(publicada.exactas.length < declara.exactas.length);
  assert.ok(
    publicada.exactas.every((r) => r.programa.estadoDeclaracion === "publicada")
  );
  // Quien declara sin publicar queda en cercanas con el motivo a la vista.
  assert.ok(
    publicada.cercanas.some((r) =>
      r.fallos.some((f) => f.includes("declaración responsable no está publicada"))
    )
  );
});

test("WhatsApp: quien no lo declara para pacientes no es exacto", () => {
  const { exactas, cercanas } = recomendar(programas, {
    ...base,
    especialidad: "Multi-especialidad",
    whatsapp: true,
  });
  assert.ok(!exactas.some((r) => r.programa.slug === "dricloud"));
  const dricloud = cercanas.find((r) => r.programa.slug === "dricloud");
  assert.ok(dricloud?.fallos.some((f) => f.includes("WhatsApp")));
});

test("perfil imposible: 0 exactas y cercanas con sus fallos, nunca relleno", () => {
  const { exactas, cercanas } = recomendar(programas, {
    especialidad: "Podología",
    equipo: 10,
    presupuestoMaxSinIva: 20,
    verifactu: "declaracion-publicada",
    whatsapp: true,
  });
  assert.equal(exactas.length, 0);
  assert.ok(cercanas.length > 0 && cercanas.length <= 3);
  assert.ok(cercanas.every((r) => r.fallos.length > 0));
  const fallos = cercanas.map((r) => r.fallos.length);
  assert.deepEqual(fallos, [...fallos].sort((a, b) => a - b));
});

test("presupuesto con IVA incluido: se normaliza antes de comparar", () => {
  const sintetico: ProgramaRecomendable = {
    herramienta: "Sintético",
    slug: "sintetico",
    sector_principal: "Fisioterapia",
    otros_sectores: "",
    precio_desde: 36.3, // 30 € sin IVA
    planes_coste: {
      unidad: "clínica",
      iva: "IVA incluido",
      pago: "mensual",
      nota: "prueba",
      tramos: [
        { plan: "Único", precio: 36.3, desde: 1, hasta: null, incluidos: 99, extra_por_profesional: 0 },
      ],
    },
    modelo_cobro: "Por clínica",
    plan_gratis: "No",
    prueba_gratis: "No",
    verifactu: "Si",
    whatsapp: "Si",
    estadoDeclaracion: "publicada",
  };
  const dentro = recomendar([sintetico], { ...base, presupuestoMaxSinIva: 40 });
  assert.equal(dentro.exactas.length, 1);
  const fuera = recomendar([sintetico], { ...base, presupuestoMaxSinIva: 29 });
  assert.equal(fuera.exactas.length, 0);
});
