/**
 * Clases del sistema de diseño (J35). Fuente única para botones, tarjetas
 * e insignias: las plantillas no escriben estas combinaciones a mano.
 * Documentación: docs/SISTEMA-DISENO.md. Tokens: src/app/globals.css.
 * Todo control interactivo lleva min-h-11 (44 px, objetivo táctil).
 */

export type VarianteBoton =
  | "primario"
  | "primarioCompacto"
  | "primarioGrande"
  | "secundario"
  | "secundarioGrande";

const BOTON: Record<VarianteBoton, string> = {
  primario:
    "inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-mid",
  primarioCompacto:
    "inline-flex min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-mid",
  primarioGrande:
    "inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-2.5 font-semibold text-white transition hover:bg-primary-mid",
  secundario:
    "inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary",
  secundarioGrande:
    "inline-flex min-h-11 items-center rounded-full border border-primary/40 bg-white px-6 py-2.5 font-semibold text-primary transition hover:border-primary",
};

export function clasesBoton(variante: VarianteBoton = "primario", extra = ""): string {
  return extra ? `${BOTON[variante]} ${extra}` : BOTON[variante];
}

/** Botón de opción seleccionable (calculadora, recomendador, filtros). */
export function clasesChip(activo: boolean, padding: "px-4" | "px-5" = "px-4"): string {
  return activo
    ? `min-h-11 rounded-full bg-primary ${padding} py-2 text-sm font-semibold text-white`
    : `min-h-11 rounded-full border border-neutral-300 bg-white ${padding} py-2 text-sm font-medium text-neutral-700 hover:border-primary-mid`;
}

/** Tarjeta blanca estándar: radio y sombra de token, anillo neutro. */
export function clasesTarjeta(extra = ""): string {
  const base = "rounded-tarjeta bg-white shadow-tarjeta ring-1 ring-neutral-100";
  return extra ? `${base} ${extra}` : base;
}

/** Insignia/etiqueta pequeña no interactiva (sin objetivo táctil). */
export function clasesInsignia(extra = ""): string {
  const base =
    "rounded-full border border-primary/25 bg-white px-2.5 py-0.5 text-xs font-medium text-primary-text";
  return extra ? `${base} ${extra}` : base;
}
