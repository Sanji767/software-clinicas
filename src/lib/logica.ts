/**
 * Lógica pura del comparador (sin dependencias): interpretación de los
 * campos de texto verificados, coincidencia de sector y ordenación de
 * precios normalizada sin IVA. Se prueba con node --test (logica.test.ts)
 * y la re-exporta @/lib/herramientas para el resto de la web.
 */

/** Minúsculas y sin acentos: «Psicología» -> «psicologia», «Sí» -> «si». */
export function normalizarTexto(valor: string): string {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * «Sí» estricto: solo cuenta un «Si»/«Sí» inicial como palabra completa.
 * «Sin tarjeta» NO es sí (empieza por «sin», no por «si» como palabra).
 * Se usa para plan_gratis y verifactu, donde un falso positivo sería
 * afirmar un plan gratuito o una compatibilidad no declarada.
 */
export function esSi(valor: string): boolean {
  return /^si\b/.test(normalizarTexto(valor));
}

/**
 * ¿El campo declara la función? Además del «Si» inicial, cuenta las
 * descripciones positivas en prosa que constan en los datos verificados
 * («Transcripción IA de pago», «Portal del paciente…», «14 días sin
 * tarjeta», «Declarado en FAQ (sin detalle)»). Excluye las negaciones y
 * los no-datos: «No», «No publicado/mencionado/aplica», «Todavía no»,
 * «Solo demo», «Demo…», «Solicitar información» y lo que está
 * «a consultar» (no confirmado en la web oficial).
 */
export function tieneFuncion(valor: string): boolean {
  const v = normalizarTexto(valor);
  if (!v) return false;
  if (esSi(v)) return true;
  if (/^(no|todavia no|aun no|nunca)\b/.test(v)) return false;
  if (/^(solo demo|demo|solicitar)\b/.test(v)) return false;
  // «Sin tarjeta / sin permanencia / sin compromiso» describe una prueba
  // positiva; cualquier otro «Sin…» inicial es una ausencia.
  if (/^sin\b/.test(v) && !/^sin (tarjeta|permanencia|compromiso)\b/.test(v)) return false;
  if (/\ba consultar\b/.test(v)) return false;
  return true;
}

/** Sinónimos de sector (normalizados): «Fisio» declara fisioterapia,
 *  «odontología» declara dental, etc. Sin esto, porSector excluía a los
 *  programas multi-especialidad que declaran el sector con otra palabra. */
const SINONIMOS_SECTOR: Record<string, string[]> = {
  fisioterapia: ["fisioterapia", "fisio", "fisios"],
  fisio: ["fisioterapia", "fisio", "fisios"],
  psicologia: ["psicologia"],
  nutricion: ["nutricion"],
  podologia: ["podologia"],
  logopedia: ["logopedia"],
  dental: ["dental", "dentales", "odontologia"],
  odontologia: ["dental", "dentales", "odontologia"],
  estetica: ["estetica", "esteticas"],
  bienestar: ["bienestar"],
  "multi-especialidad": ["multi-especialidad"],
};

export interface SectoresDeclarados {
  sector_principal: string;
  otros_sectores: string;
}

/** ¿Declara el programa este sector (principal u otros), sin acentos y
 *  con sinónimos? Coincidencia por palabra completa para no colar
 *  «fisio» dentro de otra palabra ni sectores no declarados. */
export function coincideSector(h: SectoresDeclarados, sector: string): boolean {
  const clave = normalizarTexto(sector);
  const terminos = SINONIMOS_SECTOR[clave] ?? [clave];
  const palabras = new Set(
    normalizarTexto(`${h.sector_principal}; ${h.otros_sectores}`)
      .split(/[^a-z0-9-]+/)
      .filter(Boolean)
  );
  return terminos.some((t) => palabras.has(t));
}

export interface PrecioComparable {
  herramienta: string;
  slug?: string;
  precio_desde: number | null;
  planes_coste?: { iva: string } | null;
}

/**
 * Precio normalizado SIN IVA, solo para ORDENAR y comparar: los precios
 * con «IVA incluido» se dividen entre 1,21. La cifra que se muestra es
 * siempre la oficial tal cual, con su nota de IVA; esta normalización
 * nunca se presenta como precio del fabricante.
 */
export function precioSinIva(precio: number | null, iva: string | null | undefined): number | null {
  if (precio === null || !Number.isFinite(precio)) return null;
  return iva === "IVA incluido" ? precio / 1.21 : precio;
}

export function precioEntradaSinIva(h: PrecioComparable): number | null {
  return precioSinIva(h.precio_desde, h.planes_coste?.iva);
}

function compararNombres(a: { herramienta: string; slug?: string }, b: { herramienta: string; slug?: string }): number {
  return (
    a.herramienta.localeCompare(b.herramienta, "es") ||
    (a.slug ?? "").localeCompare(b.slug ?? "", "es")
  );
}

/**
 * Orden por precio de entrada normalizado sin IVA: nulos al final (sin
 * NaN) y desempate determinista por nombre (y slug), para que el orden
 * no dependa del orden de los datos.
 */
export function compararPrecioEntrada(a: PrecioComparable, b: PrecioComparable): number {
  const pa = precioEntradaSinIva(a);
  const pb = precioEntradaSinIva(b);
  if (pa === null && pb === null) return compararNombres(a, b);
  if (pa === null) return 1;
  if (pb === null) return -1;
  return pa - pb || compararNombres(a, b);
}

export interface CosteComparable {
  herramienta: string;
  slug?: string;
  coste: number | null;
  iva?: string | null;
}

/** Igual que compararPrecioEntrada, para el coste por equipo ya calculado
 *  (calculadora y comparativas X vs Y): normaliza sin IVA, «pedir
 *  presupuesto» (null) siempre al final, desempate por nombre. */
export function compararCosteSinIva(a: CosteComparable, b: CosteComparable): number {
  const pa = precioSinIva(a.coste, a.iva);
  const pb = precioSinIva(b.coste, b.iva);
  if (pa === null && pb === null) return compararNombres(a, b);
  if (pa === null) return 1;
  if (pb === null) return -1;
  return pa - pb || compararNombres(a, b);
}

/** Duraciones de prueba declaradas en días («14 días sin tarjeta» -> 14),
 *  para derivar rangos de los datos en vez de afirmar «14 a 30 días». */
export function diasPruebaDeclarados(valores: string[]): number[] {
  const dias: number[] = [];
  for (const valor of valores) {
    const m = normalizarTexto(valor).match(/(\d+)\s*dias\b/);
    if (m) dias.push(Number(m[1]));
  }
  return dias;
}
