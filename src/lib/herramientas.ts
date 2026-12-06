import data from "@/data/herramientas.json";

export interface Herramienta {
  herramienta: string;
  slug: string;
  empresa: string;
  sector_principal: string;
  otros_sectores: string;
  precio_desde: number | null;
  precio_texto: string;
  modelo_cobro: string;
  plan_gratis: string;
  prueba_gratis: string;
  verifactu: string;
  ticketbai: string;
  whatsapp: string;
  cita_online: string;
  historia_clinica: string;
  bonos: string;
  multicentro: string;
  ia: string;
  fuente_secundaria: string;
  fecha_fuente: string;
  programa_afiliado: string;
  notas: string;
}

export const herramientas = data as Herramienta[];

export function porSlug(slug: string): Herramienta | undefined {
  return herramientas.find((h) => h.slug === slug);
}

export function porSector(sector: string): Herramienta[] {
  return herramientas.filter(
    (h) =>
      h.sector_principal.toLowerCase().includes(sector.toLowerCase()) ||
      h.otros_sectores.toLowerCase().includes(sector.toLowerCase())
  );
}

export function esSi(valor: string): boolean {
  return valor.trim().toLowerCase().startsWith("si");
}

export function precioFmt(precio: number | null): string {
  if (precio === null) return "No publicado";
  return `${precio.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €/mes`;
}

/**
 * Estimación orientativa del coste mensual según tamaño de equipo.
 * Modelo "por profesional": precio_desde × profesionales.
 * Otros modelos: precio_desde (plan/clínica) sin multiplicar.
 * Siempre etiquetar como estimación y verificar en la web oficial.
 */
export function costeEquipo(h: Herramienta, profesionales: number): number | null {
  if (h.precio_desde === null) return null;
  if (h.modelo_cobro.toLowerCase().includes("profesional")) {
    return h.precio_desde * profesionales;
  }
  return h.precio_desde;
}

export function insignias(h: Herramienta, lista: Herramienta[]): string[] {
  const badges: string[] = [];
  const precios = lista.map((x) => x.precio_desde).filter((p): p is number => p !== null);
  if (h.precio_desde !== null && precios.length && h.precio_desde === Math.min(...precios)) badges.push("Precio más bajo");
  if (esSi(h.plan_gratis)) badges.push("Plan gratis");
  if (h.precio_desde !== null) badges.push("Precio publicado");
  if (esSi(h.verifactu)) badges.push("VeriFactu");
  if (h.modelo_cobro.toLowerCase().includes("clínica") || h.modelo_cobro.toLowerCase().includes("clinica")) badges.push("Por clínica");
  if (h.prueba_gratis.includes("30 días")) badges.push("Prueba 30 días");
  return badges.slice(0, 3);
}

export function mejorPara(h: Herramienta): string {
  if (h.sector_principal === "Fisioterapia") return "Clínicas de fisioterapia";
  if (h.sector_principal === "Psicología") return "Consultas de psicología";
  if (h.sector_principal === "Dental") return "Clínicas dentales";
  if (h.sector_principal === "Estética") return "Centros de estética";
  if (h.sector_principal === "Bienestar") return "Fisio, pilates y bienestar";
  if (h.sector_principal === "Marketplace captación") return "Captar pacientes";
  return "Clínicas multi-especialidad";
}

export const AVISO_PRECIOS =
  "Precios orientativos recopilados de fuentes públicas entre octubre y noviembre de 2026, sin IVA salvo indicación. Verifica siempre el precio y las condiciones actuales en la web oficial de cada fabricante antes de contratar.";
