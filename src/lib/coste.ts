/**
 * Cálculo puro del coste mensual según tamaño de equipo, por tramos de plan
 * (re-auditoría 2026-12-12). Sin dependencias: se puede probar con
 * node --test directamente.
 *
 * Fuente única de verdad: `planes_coste` en src/data/herramientas.json,
 * capturado de la web oficial de cada fabricante (ver fecha_fuente).
 * Cada tramo declara el plan que cubre un equipo de `desde` a `hasta`
 * profesionales (hasta = null: sin límite publicado), cuántos incluye el
 * precio base (`incluidos`) y el suplemento por profesional adicional.
 * Se elige el tramo aplicable más barato.
 *
 * Sin precio publicado, o equipo fuera de todo tramo publicado (plan a
 * medida): null ("consultar"), nunca un número inventado ni una
 * multiplicación del precio de entrada.
 * Siempre etiquetar como estimación y verificar en la web oficial.
 */
export interface TramoCoste {
  plan: string;
  precio: number;
  desde: number;
  hasta: number | null;
  incluidos: number;
  extra_por_profesional: number;
}

export interface PlanesCoste {
  unidad: string;
  iva: "sin IVA" | "IVA incluido";
  pago: "mensual" | "anual";
  nota: string;
  tramos: TramoCoste[];
}

export interface DatosCoste {
  precio_desde: number | null;
  modelo_cobro: string;
  planes_coste?: PlanesCoste | null;
}

export interface DetalleCoste {
  coste: number;
  plan: string;
  nota: string;
  iva: "sin IVA" | "IVA incluido";
  pago: "mensual" | "anual";
  unidad: string;
}

export function detalleCoste(h: DatosCoste, profesionales: number): DetalleCoste | null {
  if (h.precio_desde === null || !h.planes_coste) return null;
  if (!Number.isInteger(profesionales) || profesionales < 1) return null;
  let mejor: { coste: number; tramo: TramoCoste } | null = null;
  for (const t of h.planes_coste.tramos) {
    if (profesionales < t.desde) continue;
    if (t.hasta !== null && profesionales > t.hasta) continue;
    const coste =
      Math.round((t.precio + t.extra_por_profesional * Math.max(0, profesionales - t.incluidos)) * 100) / 100;
    if (!mejor || coste < mejor.coste) mejor = { coste, tramo: t };
  }
  if (!mejor) return null;
  return {
    coste: mejor.coste,
    plan: mejor.tramo.plan,
    nota: h.planes_coste.nota,
    iva: h.planes_coste.iva,
    pago: h.planes_coste.pago,
    unidad: h.planes_coste.unidad,
  };
}

export function costeEquipo(h: DatosCoste, profesionales: number): number | null {
  return detalleCoste(h, profesionales)?.coste ?? null;
}
