import { z } from "zod";
import data from "@/data/herramientas.json";
import historialData from "@/data/historial-precios.json";
import declaracionesData from "@/data/declaraciones-verifactu.json";
import { costeEquipo as costeEquipoPuro, detalleCoste as detalleCostePuro, type PlanesCoste } from "@/lib/coste";
import {
  coincideSector,
  compararCosteSinIva,
  compararPrecioEntrada,
  diasPruebaDeclarados,
  esSi,
  normalizarTexto,
  precioEntradaSinIva,
  precioSinIva,
  tieneFuncion,
} from "@/lib/logica";

export { costeEquipoPuro as costeEquipo, detalleCostePuro as detalleCoste };
export type { PlanesCoste };
// Lógica pura (src/lib/logica.ts, con tests): esSi estricto para
// plan_gratis/verifactu; tieneFuncion para el resto de funciones.
export {
  compararCosteSinIva,
  compararPrecioEntrada,
  diasPruebaDeclarados,
  esSi,
  normalizarTexto,
  precioEntradaSinIva,
  precioSinIva,
  tieneFuncion,
};

/** Fecha ISO real de calendario: «2026-02-31» no existe y debe romper. */
function esFechaReal(f: string): boolean {
  const [a, m, d] = f.split("-").map(Number);
  const fecha = new Date(Date.UTC(a, m - 1, d));
  return fecha.getUTCFullYear() === a && fecha.getUTCMonth() === m - 1 && fecha.getUTCDate() === d;
}

const FechaSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine(esFechaReal, "Fecha inexistente en el calendario")
  .refine((f) => f <= new Date(Date.now() + 86400000).toISOString().slice(0, 10), "La fecha no puede ser futura");

const HerramientaSchema = z.object({
  herramienta: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  empresa: z.string(),
  // URL oficial (aviso legal / privacidad) donde consta el titular; "" si aún no consta.
  empresa_fuente: z.string().regex(/^(https:\/\/\S+)?$/, "empresa_fuente debe ser una URL https o estar vacía").default(""),
  sector_principal: z.string().min(1),
  otros_sectores: z.string(),
  precio_desde: z.number().positive().nullable(),
  precio_texto: z.string().min(1),
  modelo_cobro: z.string().min(1),
  plan_gratis: z.string(),
  prueba_gratis: z.string(),
  verifactu: z.string(),
  ticketbai: z.string(),
  whatsapp: z.string(),
  cita_online: z.string(),
  historia_clinica: z.string(),
  bonos: z.string(),
  multicentro: z.string(),
  ia: z.string(),
  // La fuente debe identificar la web oficial consultada (dominio incluido).
  fuente_secundaria: z
    .string()
    .min(1)
    .regex(/\.[a-z]{2,}/i, "La fuente debe incluir el dominio oficial consultado"),
  fecha_fuente: FechaSchema,
  // Escalera de planes verificada en la web oficial (re-auditoría
  // 2026-12-12): única fuente para el coste por tamaño de equipo.
  planes_coste: z
    .object({
      unidad: z.string().min(1),
      iva: z.enum(["sin IVA", "IVA incluido"]),
      pago: z.enum(["mensual", "anual"]),
      nota: z.string().min(1),
      tramos: z
        .array(
          z
            .object({
              plan: z.string().min(1),
              precio: z.number().positive(),
              desde: z.number().int().min(1),
              hasta: z.number().int().min(1).nullable(),
              incluidos: z.number().int().min(0),
              extra_por_profesional: z.number().min(0),
            })
            .strict()
        )
        .min(1),
    })
    .strict()
    .nullable(),
  programa_afiliado: z.string(),
  notas: z.string(),
})
  // Sin campos legacy ni desconocidos: un campo nuevo en los datos exige
  // declararlo aquí a propósito (así salió precio_desde_eur_mes_sin_iva).
  .strict()
  .superRefine((h, ctx) => {
    // Invariantes de precio: sin precio publicado no hay planes, y con
    // precio el coste a 1 profesional es el precio de entrada oficial.
    if ((h.precio_desde === null) !== (h.planes_coste === null)) {
      ctx.addIssue({
        code: "custom",
        message: `${h.slug}: precio_desde null si y solo si planes_coste null`,
      });
      return;
    }
    if (!h.planes_coste || h.precio_desde === null) return;
    const coste1 = costeEquipoPuro(h, 1);
    if (coste1 === null || Math.abs(coste1 - h.precio_desde) > 0.005) {
      ctx.addIssue({
        code: "custom",
        message: `${h.slug}: coste a 1 profesional (${coste1}) != precio_desde (${h.precio_desde})`,
      });
    }
    // Tramos contiguos desde 1: sin huecos ni solapes de equipo, y solo
    // el último tramo puede no tener límite publicado (hasta null).
    const tramos = h.planes_coste.tramos;
    tramos.forEach((t, i) => {
      if (t.hasta !== null && t.hasta < t.desde) {
        ctx.addIssue({ code: "custom", message: `${h.slug}: tramo ${t.plan} con hasta < desde` });
      }
      if (i === 0 && t.desde !== 1) {
        ctx.addIssue({ code: "custom", message: `${h.slug}: el primer tramo debe empezar en 1` });
      }
      if (i > 0) {
        const anterior = tramos[i - 1];
        if (anterior.hasta === null || t.desde !== anterior.hasta + 1) {
          ctx.addIssue({
            code: "custom",
            message: `${h.slug}: tramos no contiguos entre ${anterior.plan} y ${t.plan}`,
          });
        }
      }
    });
  });

const DatosSchema = z
  .array(HerramientaSchema)
  .superRefine((lista, ctx) => {
    const slugs = new Set<string>();
    for (const h of lista) {
      if (slugs.has(h.slug)) {
        ctx.addIssue({ code: "custom", message: `Slug duplicado: ${h.slug}` });
      }
      slugs.add(h.slug);
    }
  });

export interface Herramienta {
  herramienta: string;
  slug: string;
  empresa: string;
  empresa_fuente: string;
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
  planes_coste: PlanesCoste | null;
  programa_afiliado: string;
  notas: string;
}

export const herramientas: Herramienta[] = DatosSchema.parse(data);

// Historial de precio por programa (J19): cada re-verificación mensual (J16)
// añade una entrada con fecha y precio de entrada observado en la web
// oficial. Solo observaciones propias verificadas, nunca cifras de terceros.
const EntradaHistorialSchema = z
  .object({
    fecha: FechaSchema,
    precio_desde: z.number().positive().nullable(),
    nota: z.string().min(1),
  })
  .strict();

export interface EntradaHistorial {
  fecha: string;
  precio_desde: number | null;
  nota: string;
}

const HistorialSchema = z.record(z.string(), z.array(EntradaHistorialSchema).min(1));

const historialPrecios: Record<string, EntradaHistorial[]> = HistorialSchema.parse(historialData);

// Todo programa del catálogo debe tener historial: si falta, la compilación
// rompe aquí en vez de publicar una ficha sin trazabilidad de precio.
for (const h of herramientas) {
  if (!historialPrecios[h.slug]) {
    throw new Error(`Falta historial de precios para ${h.slug} en src/data/historial-precios.json`);
  }
}

export function historialDe(slug: string): EntradaHistorial[] {
  return [...(historialPrecios[slug] ?? [])].sort((a, b) => b.fecha.localeCompare(a.fecha));
}

// Declaración responsable VeriFactu (Fase 4B, comprobada programa a programa
// en la web oficial de cada fabricante el 2026-12-14): «publicada» exige URL
// oficial; «no_localizada» = declara compatibilidad pero su declaración no
// aparece publicada en su web; «no_declara» = ni declara compatibilidad.
const DeclaracionSchema = z
  .object({
    estado: z.enum(["publicada", "no_localizada", "no_declara"]),
    url: z.string().regex(/^(https:\/\/\S+)?$/),
    version: z.string(),
    fecha_declaracion: FechaSchema.nullable(),
    fecha_comprobacion: FechaSchema,
    nota: z.string().min(1),
  })
  .strict()
  .superRefine((d, ctx) => {
    if (d.estado === "publicada" && !d.url) {
      ctx.addIssue({ code: "custom", message: "Declaración publicada sin URL oficial" });
    }
    if (d.estado !== "publicada" && d.url) {
      ctx.addIssue({ code: "custom", message: "Solo una declaración publicada lleva URL" });
    }
  });

export type DeclaracionVerifactu = z.infer<typeof DeclaracionSchema>;

const declaraciones: Record<string, DeclaracionVerifactu> = z
  .record(z.string(), DeclaracionSchema)
  .parse(declaracionesData);

for (const h of herramientas) {
  const d = declaraciones[h.slug];
  if (!d) throw new Error(`Falta comprobación de declaración responsable para ${h.slug}`);
  // Coherencia con el campo verifactu: quien declara compatibilidad no
  // puede figurar como «no_declara», y al revés.
  if (esSi(h.verifactu) === (d.estado === "no_declara")) {
    throw new Error(`Declaración incoherente con verifactu en ${h.slug}`);
  }
}

export function declaracionDe(slug: string): DeclaracionVerifactu {
  return declaraciones[slug];
}

export const DECLARACIONES_PUBLICADAS = herramientas.filter(
  (h) => declaraciones[h.slug].estado === "publicada",
).length;
export const DECLARAN_VERIFACTU = herramientas.filter((h) => esSi(h.verifactu)).length;
export const FECHA_DECLARACIONES_TEXTO = fechaFmt(
  herramientas.reduce((max, h) => (declaraciones[h.slug].fecha_comprobacion > max ? declaraciones[h.slug].fecha_comprobacion : max), ""),
);

export function fechaFmt(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function porSlug(slug: string): Herramienta | undefined {
  return herramientas.find((h) => h.slug === slug);
}

/** Programas que declaran el sector (principal u otros), sin acentos y
 *  con sinónimos: «Fisio» cuenta como fisioterapia, «odontología» como
 *  dental. Antes, los multi-especialidad que declaraban «Fisio» quedaban
 *  fuera del hub de fisioterapia. */
export function porSector(sector: string): Herramienta[] {
  return herramientas.filter((h) => coincideSector(h, sector));
}

export function precioFmt(precio: number | null): string {
  if (precio === null) return "No publicado";
  return `${precio.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €/mes`;
}

// costeEquipo vive en @/lib/coste (función pura con pruebas, J36) y se
// re-exporta arriba para no romper los imports existentes.

export function insignias(h: Herramienta, lista: Herramienta[]): string[] {
  const badges: string[] = [];
  // «Precio más bajo» comparando sin IVA: un 29,15 € con IVA incluido
  // (24,09 € sin IVA) es más barato que un 29 € sin IVA.
  const precios = lista.map(precioEntradaSinIva).filter((p): p is number => p !== null);
  const propio = precioEntradaSinIva(h);
  if (propio !== null && precios.length && propio === Math.min(...precios)) badges.push("Precio más bajo");
  if (esSi(h.plan_gratis)) badges.push("Plan gratis");
  if (h.precio_desde !== null) badges.push("Precio publicado");
  if (esSi(h.verifactu)) badges.push("VeriFactu");
  if (h.modelo_cobro.toLowerCase().includes("clínica") || h.modelo_cobro.toLowerCase().includes("clinica")) badges.push("Por clínica");
  if (h.prueba_gratis.includes("30 días")) badges.push("Prueba 30 días");
  return badges.slice(0, 3);
}

export const COLOR_SECTOR: Record<string, { barra: string; chip: string; avatar: string }> = {
  Fisioterapia: { barra: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-700 border-emerald-200", avatar: "bg-emerald-700" },
  "Multi-especialidad": { barra: "bg-teal-500", chip: "bg-teal-50 text-teal-700 border-teal-200", avatar: "bg-teal-700" },
  "Psicología": { barra: "bg-violet-500", chip: "bg-violet-50 text-violet-700 border-violet-200", avatar: "bg-violet-700" },
  Dental: { barra: "bg-sky-500", chip: "bg-sky-50 text-sky-700 border-sky-200", avatar: "bg-sky-700" },
  "Estética": { barra: "bg-rose-400", chip: "bg-rose-50 text-rose-700 border-rose-200", avatar: "bg-rose-700" },
  Bienestar: { barra: "bg-lime-500", chip: "bg-lime-50 text-lime-700 border-lime-200", avatar: "bg-lime-700" },
  "Marketplace captación": { barra: "bg-amber-500", chip: "bg-amber-50 text-amber-700 border-amber-200", avatar: "bg-amber-700" },
};

export function iniciales(nombre: string): string {
  const limpio = nombre.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 ]/g, " ").trim();
  const palabras = limpio.split(/\s+/).filter(Boolean);
  if (palabras.length >= 2) return (palabras[0][0] + palabras[1][0]).toUpperCase();
  return limpio.slice(0, 2).toUpperCase();
}

export function colorSector(sector: string) {
  return COLOR_SECTOR[sector] ?? COLOR_SECTOR["Multi-especialidad"];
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

export function idealPara(h: Herramienta): string {
  const modelo = h.modelo_cobro.toLowerCase();
  if (esSi(h.plan_gratis)) return "Autónomos que empiezan y quieren probar sin pagar";
  if (modelo.includes("clínica") || modelo.includes("clinica")) return "Clínicas con equipo: el precio no sube por profesional";
  if (h.sector_principal === "Marketplace captación") return "Clínicas que buscan captar pacientes nuevos";
  if (modelo.includes("profesional")) return "Consultas de 1–3 profesionales que pagan solo por quien usa agenda";
  if (tieneFuncion(h.multicentro)) return "Clínicas con varios centros o varias especialidades";
  return `Consultas de ${h.sector_principal.toLowerCase()} que buscan un precio de entrada claro`;
}

export function numFunciones(h: Herramienta): number {
  // VeriFactu con esSi estricto; el resto cuenta también la prosa
  // positiva («Transcripción IA de pago», «Portal del paciente…»).
  const resto = [h.ticketbai, h.whatsapp, h.cita_online, h.historia_clinica, h.bonos, h.multicentro, h.ia];
  return (esSi(h.verifactu) ? 1 : 0) + resto.filter((v) => tieneFuncion(v)).length;
}

/** Fecha de la última verificación de precios, derivada de los datos:
 *  nunca hardcodear esta fecha en plantillas (quedaba caducada). */
export const FECHA_VERIFICACION_ISO = herramientas.reduce(
  (max, h) => (h.fecha_fuente > max ? h.fecha_fuente : max),
  "",
);
export const FECHA_VERIFICACION_TEXTO = fechaFmt(FECHA_VERIFICACION_ISO);

/** Detalle tras el «Si» inicial de un campo de datos («Si add-on de pago»
 *  -> «add-on de pago»); "" si el campo es solo «Si». Evita «Sí: Si». */
export function detalleSi(valor: string): string {
  return valor.trim().replace(/^(si|sí)\b[\s:,( -]*/i, "").replace(/\)\s*$/, "").trim();
}

export const AVISO_PRECIOS =
  `Precios verificados en la web oficial de cada fabricante el ${FECHA_VERIFICACION_TEXTO}, sin IVA salvo indicación. El coste por equipo es una estimación según el tramo de plan que necesitarías; verifica siempre el precio y las condiciones actuales en la web oficial antes de contratar. Cómo calculamos: /metodologia.`;
