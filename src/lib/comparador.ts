/**
 * Lógica pura del comparador libre (J33): elegir 2–4 programas y verlos
 * lado a lado. Sin dependencias: se prueba con node --test.
 *
 * Reglas: la selección nunca duplica un programa, nunca pasa de 4 y
 * descarta slugs que no existen en el catálogo (una URL compartida con
 * un slug retirado no rompe la página ni inventa una columna). El
 * «coste más bajo» solo se marca si hay al menos dos costes publicados
 * y el mínimo sin IVA es único: con empate o un solo precio no hay
 * ganador que señalar.
 */

export const MAX_PROGRAMAS = 4;
export const MIN_PROGRAMAS = 2;

/** Slugs válidos, sin duplicados y en el orden pedido, máximo 4. */
export function normalizarSeleccion(pedidos: string[], validos: string[]): string[] {
  const conjuntoValidos = new Set(validos);
  const vistos = new Set<string>();
  const seleccion: string[] = [];
  for (const slug of pedidos) {
    const limpio = slug.trim().toLowerCase();
    if (!conjuntoValidos.has(limpio) || vistos.has(limpio)) continue;
    vistos.add(limpio);
    seleccion.push(limpio);
    if (seleccion.length === MAX_PROGRAMAS) break;
  }
  return seleccion;
}

/**
 * Selección desde el parámetro ?programas=a,b,c de la URL compartida.
 * Si quedan menos de 2 programas válidos se completa con los de por
 * defecto (sin duplicar): comparar exige al menos dos columnas.
 */
export function seleccionDesdeParametro(
  parametro: string | null,
  validos: string[],
  porDefecto: string[],
): string[] {
  const pedidos = parametro ? parametro.split(",") : [];
  const seleccion = normalizarSeleccion(pedidos, validos);
  if (seleccion.length >= MIN_PROGRAMAS) return seleccion;
  return normalizarSeleccion([...seleccion, ...porDefecto], validos).slice(0, MAX_PROGRAMAS);
}

/** Coste normalizado sin IVA para comparar cifras con IVA distinto. */
export function costeSinIva(coste: number | null, iva: string | null | undefined): number | null {
  if (coste === null || !Number.isFinite(coste)) return null;
  return iva === "IVA incluido" ? coste / 1.21 : coste;
}

/**
 * Índice del coste más bajo (sin IVA) o -1 si no se puede señalar:
 * menos de dos costes publicados, o empate en el mínimo.
 */
export function indiceCosteMasBajo(
  costes: { coste: number | null; iva?: string | null }[],
): number {
  const normalizados = costes.map((c) => costeSinIva(c.coste, c.iva));
  const publicados = normalizados.filter((c): c is number => c !== null);
  if (publicados.length < 2) return -1;
  const minimo = Math.min(...publicados);
  const ganadores = normalizados.filter((c) => c !== null && Math.abs(c - minimo) < 0.005);
  if (ganadores.length !== 1) return -1;
  return normalizados.findIndex((c) => c !== null && Math.abs(c - minimo) < 0.005);
}
