/**
 * Recomendador guiado (J30): lógica pura, sin dependencias de la web.
 * Cinco respuestas (especialidad, equipo, presupuesto, VeriFactu,
 * WhatsApp) -> coincidencias exactas y, si faltan, las más cercanas
 * diciendo qué criterio no cumplen.
 *
 * Reglas de honestidad:
 * - Solo filtra con datos verificados ya publicados en las fichas; no
 *   inventa funciones ni precios.
 * - El presupuesto se compara con el coste estimado para el equipo
 *   normalizado SIN IVA (como ordena la calculadora); la cifra que se
 *   muestra es siempre la oficial, con su nota de IVA y de pago.
 * - Sin precio publicado no se puede comprobar el presupuesto: no es
 *   una coincidencia exacta, es «no comprobable».
 * - WhatsApp y VeriFactu cuentan según lo declarado, pero el texto
 *   exacto del fabricante (add-on, plan superior, extra…) se muestra
 *   en el resultado: «declara WhatsApp» no siempre es «incluido».
 * - Orden: coste estimado para el equipo, de menor a mayor. Sin
 *   posiciones pagadas ni puntuaciones inventadas.
 */
import { detalleCoste, type DetalleCoste, type PlanesCoste } from "./coste.ts";
import { coincideSector, esSi, precioSinIva, tieneFuncion } from "./logica.ts";

export type NivelVerifactu = "indiferente" | "declara" | "declaracion-publicada";
export type EstadoDeclaracion = "publicada" | "no_localizada" | "no_declara";

export interface ProgramaRecomendable {
  herramienta: string;
  slug: string;
  sector_principal: string;
  otros_sectores: string;
  precio_desde: number | null;
  planes_coste: PlanesCoste | null;
  modelo_cobro: string;
  plan_gratis: string;
  prueba_gratis: string;
  verifactu: string;
  whatsapp: string;
  estadoDeclaracion: EstadoDeclaracion;
}

export interface CriteriosRecomendador {
  /** Sector declarado a buscar («Fisioterapia», «Psicología»…). */
  especialidad: string;
  equipo: number;
  /** Presupuesto mensual máximo sin IVA para todo el equipo; null = sin límite. */
  presupuestoMaxSinIva: number | null;
  verifactu: NivelVerifactu;
  /** true = debe declarar WhatsApp para pacientes. */
  whatsapp: boolean;
}

export interface ResultadoRecomendador<T extends ProgramaRecomendable = ProgramaRecomendable> {
  programa: T;
  detalle: DetalleCoste | null;
  /** Coste del equipo normalizado sin IVA, solo para ordenar/comparar. */
  costeSinIva: number | null;
  /** Criterios que NO cumple (vacío = coincidencia exacta). */
  fallos: string[];
  /** Peso de los fallos para ordenar las cercanas: no declarar tu
   *  especialidad pesa más que cualquier otro criterio (una cercana de
   *  otra especialidad no te sirve aunque sea barata). */
  pesoFallos: number;
}

function evaluar<T extends ProgramaRecomendable>(
  programa: T,
  criterios: CriteriosRecomendador
): ResultadoRecomendador<T> {
  const detalle = detalleCoste(programa, criterios.equipo);
  const costeSinIva = detalle ? precioSinIva(detalle.coste, detalle.iva) : null;
  const fallos: string[] = [];
  let pesoFallos = 0;
  const falla = (texto: string, peso = 1) => {
    fallos.push(texto);
    pesoFallos += peso;
  };

  if (!coincideSector(programa, criterios.especialidad)) {
    falla(`no declara la especialidad ${criterios.especialidad.toLowerCase()}`, 10);
  }
  if (criterios.presupuestoMaxSinIva !== null) {
    if (costeSinIva === null) {
      falla("precio no publicado: no se puede comprobar tu presupuesto");
    } else if (costeSinIva > criterios.presupuestoMaxSinIva) {
      falla("supera tu presupuesto para este equipo");
    }
  }
  if (criterios.verifactu === "declara" && !esSi(programa.verifactu)) {
    falla("no declara VeriFactu en su web oficial");
  }
  if (criterios.verifactu === "declaracion-publicada" && programa.estadoDeclaracion !== "publicada") {
    falla(
      esSi(programa.verifactu)
        ? "declara VeriFactu, pero su declaración responsable no está publicada en su web"
        : "no declara VeriFactu ni tiene declaración responsable publicada"
    );
  }
  if (criterios.whatsapp && !tieneFuncion(programa.whatsapp)) {
    falla("no declara WhatsApp para pacientes");
  }
  return { programa, detalle, costeSinIva, fallos, pesoFallos };
}

function compararResultados<T extends ProgramaRecomendable>(
  a: ResultadoRecomendador<T>,
  b: ResultadoRecomendador<T>
): number {
  // Primero quien menos criterios incumple; después, coste del equipo
  // sin IVA (sin precio, al final); empate, por nombre.
  if (a.pesoFallos !== b.pesoFallos) return a.pesoFallos - b.pesoFallos;
  if (a.costeSinIva === null && b.costeSinIva === null) {
    return a.programa.herramienta.localeCompare(b.programa.herramienta, "es");
  }
  if (a.costeSinIva === null) return 1;
  if (b.costeSinIva === null) return -1;
  return (
    a.costeSinIva - b.costeSinIva ||
    a.programa.herramienta.localeCompare(b.programa.herramienta, "es")
  );
}

export interface SalidaRecomendador<T extends ProgramaRecomendable = ProgramaRecomendable> {
  /** Cumplen los cinco criterios, ordenadas por coste del equipo. */
  exactas: ResultadoRecomendador<T>[];
  /** No cumplen todo: las más cercanas, con sus fallos a la vista. */
  cercanas: ResultadoRecomendador<T>[];
}

export function recomendar<T extends ProgramaRecomendable>(
  programas: T[],
  criterios: CriteriosRecomendador,
  maxCercanas = 3
): SalidaRecomendador<T> {
  const evaluados = programas.map((p) => evaluar(p, criterios)).sort(compararResultados);
  return {
    exactas: evaluados.filter((r) => r.fallos.length === 0),
    cercanas: evaluados.filter((r) => r.fallos.length > 0).slice(0, maxCercanas),
  };
}
