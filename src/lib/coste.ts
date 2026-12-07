/**
 * Cálculo puro del coste mensual según tamaño de equipo (J36).
 * Sin dependencias: se puede probar con node --test directamente.
 *
 * Modelo "por profesional": precio_desde × profesionales.
 * Otros modelos (por plan, por clínica): precio_desde sin multiplicar.
 * Sin precio publicado: null ("consultar"), nunca un número inventado.
 * Siempre etiquetar como estimación y verificar en la web oficial.
 */
export interface DatosCoste {
  precio_desde: number | null;
  modelo_cobro: string;
}

export function costeEquipo(h: DatosCoste, profesionales: number): number | null {
  if (h.precio_desde === null) return null;
  if (!Number.isInteger(profesionales) || profesionales < 1) return null;
  if (h.modelo_cobro.toLowerCase().includes("profesional")) {
    return h.precio_desde * profesionales;
  }
  return h.precio_desde;
}
