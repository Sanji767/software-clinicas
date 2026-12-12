"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { compararCosteSinIva, detalleCoste, FECHA_VERIFICACION_TEXTO, porSector, herramientas, precioFmt } from "@/lib/herramientas";

// Calculadora como herramienta de decisión (Prompt 2, Fase 3):
// - Estado compartible por URL: ?equipo=1|3|5|10&especialidad=…
//   (sin parámetros: equipo de 3, todas las especialidades).
// - Sin puerta de email: el resultado completo se ve y se comparte gratis.
// - Degrada legible: el HTML prerenderizado ya trae la tabla completa
//   (equipo de 3); sin JavaScript se lee igual, solo no se puede cambiar
//   el filtro. Con JavaScript, el enlace compartido restaura el estado.
// - Supuestos visibles antes de la tabla, IVA y pago por fila, y salida
//   /go a la web oficial en cada programa (directo, sin afiliación).

const ESPECIALIDADES = [
  { id: "todas", etiqueta: "Todas", sector: null },
  { id: "fisioterapia", etiqueta: "Fisioterapia", sector: "Fisioterapia" },
  { id: "clinicas", etiqueta: "Clínicas multi-especialidad", sector: "Multi-especialidad" },
  { id: "psicologia", etiqueta: "Psicología", sector: "Psicología" },
  { id: "nutricion", etiqueta: "Nutrición", sector: "Nutrición" },
  { id: "podologia", etiqueta: "Podología", sector: "Podología" },
] as const;

type EspecialidadId = (typeof ESPECIALIDADES)[number]["id"];
const EQUIPOS = [1, 3, 5, 10] as const;

function estadoDesdeUrl(): { equipo: number; especialidad: EspecialidadId } {
  const params = new URLSearchParams(window.location.search);
  const equipoParam = Number(params.get("equipo"));
  const equipo = (EQUIPOS as readonly number[]).includes(equipoParam) ? equipoParam : 3;
  const espParam = params.get("especialidad");
  const especialidad = ESPECIALIDADES.some((e) => e.id === espParam)
    ? (espParam as EspecialidadId)
    : "todas";
  return { equipo, especialidad };
}

export default function Calculadora() {
  const [profesionales, setProfesionales] = useState(3);
  const [especialidad, setEspecialidad] = useState<EspecialidadId>("todas");
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    const estado = estadoDesdeUrl();
    setProfesionales(estado.equipo);
    setEspecialidad(estado.especialidad);
  }, []);

  function actualizar(equipo: number, esp: EspecialidadId) {
    setProfesionales(equipo);
    setEspecialidad(esp);
    setCopiado(false);
    const params = new URLSearchParams();
    params.set("equipo", String(equipo));
    if (esp !== "todas") params.set("especialidad", esp);
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  }

  async function copiarEnlace() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  const filas = useMemo(() => {
    const sector = ESPECIALIDADES.find((e) => e.id === especialidad)?.sector;
    const base = sector ? porSector(sector) : herramientas;
    // Orden normalizado sin IVA (la cifra de cada fila es la oficial, con
    // su nota); sin tramo publicado, al final; empate, por nombre.
    return base
      .map((h) => ({ h, detalle: detalleCoste(h, profesionales) }))
      .sort((a, b) =>
        compararCosteSinIva(
          { herramienta: a.h.herramienta, slug: a.h.slug, coste: a.detalle?.coste ?? null, iva: a.detalle?.iva },
          { herramienta: b.h.herramienta, slug: b.h.slug, coste: b.detalle?.coste ?? null, iva: b.detalle?.iva }
        )
      );
  }, [profesionales, especialidad]);

  const etiquetaEspecialidad =
    ESPECIALIDADES.find((e) => e.id === especialidad)?.etiqueta ?? "Todas";
  const sinPrecio = filas.filter((f) => f.detalle === null).length;

  const boton = (activo: boolean) =>
    activo
      ? "min-h-11 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white"
      : "min-h-11 rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-medium text-neutral-700 hover:border-primary-mid";

  return (
    <div>
      <section
        aria-label="Supuestos de la calculadora"
        className="mb-6 rounded-3xl bg-fondo-suave p-5 text-sm leading-relaxed text-neutral-700 ring-1 ring-neutral-100"
      >
        <h2 className="font-display text-base font-bold text-primary">Cómo leer esta tabla (supuestos)</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Orden:</strong> de menor a mayor coste mensual estimado para tu equipo,
            comparado sin IVA para no mezclar cifras con y sin impuestos (la cifra de cada fila es
            la oficial del fabricante, con su nota de IVA). Sin posiciones pagadas; los programas
            sin precio publicado van al final, visibles.
          </li>
          <li>
            <strong>Plan y tramo:</strong> mostramos el plan publicado que cubre tu equipo, o la base
            más el suplemento por profesional adicional cuando el fabricante lo publica. Nunca es
            «precio de entrada × profesionales» salvo que el fabricante cobre así.
          </li>
          <li>
            <strong>IVA:</strong> cada fila dice «sin IVA» o «IVA incluido» según la web oficial.
            Para ordenar, los precios con IVA incluido se normalizan dividiendo entre 1,21; el
            importe que ves no se toca. La mayoría publica sin IVA.
          </li>
          <li>
            <strong>Pago:</strong> cada fila dice pago mensual o anual. Con pago anual, la cifra es el
            equivalente mensual de ese pago anual, no un pago mes a mes.
          </li>
          <li>
            <strong>Sin precio = «pedir presupuesto»:</strong> si el fabricante no publica precio, o tu
            equipo supera su tramo máximo publicado, no inventamos una cifra.
          </li>
          <li>
            <strong>Extras fuera:</strong> WhatsApp, SMS, IA o módulos aparte pueden subir el coste
            real; cuando constan en la nota del plan, la verás en su fila. Tramos verificados en la web
            oficial de cada fabricante el {FECHA_VERIFICACION_TEXTO}.
          </li>
        </ul>
      </section>

      <div className="mb-4 flex flex-wrap items-center gap-3" role="group" aria-label="Profesionales en tu equipo">
        <span className="text-sm font-medium text-neutral-700">Profesionales en tu equipo:</span>
        {EQUIPOS.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={profesionales === n}
            onClick={() => actualizar(n, especialidad)}
            className={boton(profesionales === n)}
          >
            {n} {n === 1 ? "profesional" : "profesionales"}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3" role="group" aria-label="Especialidad">
        <span className="text-sm font-medium text-neutral-700">Especialidad:</span>
        {ESPECIALIDADES.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={especialidad === e.id}
            onClick={() => actualizar(profesionales, e.id)}
            className={boton(especialidad === e.id)}
          >
            {e.etiqueta}
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copiarEnlace}
          className="min-h-11 rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary hover:bg-fondo-suave"
        >
          Copiar enlace con este equipo y especialidad
        </button>
        <span aria-live="polite" className="text-sm text-neutral-600">
          {copiado
            ? "Enlace copiado: quien lo abra verá esta misma tabla."
            : "La URL ya lleva tu selección; compártela sin registrarte."}
        </span>
      </div>

      <p aria-live="polite" className="mb-3 text-sm text-neutral-600">
        {filas.length} programas · {etiquetaEspecialidad} · equipo de {profesionales}{" "}
        {profesionales === 1 ? "profesional" : "profesionales"}
        {sinPrecio > 0 &&
          ` · ${sinPrecio} sin tramo publicado para este equipo (pedir presupuesto)`}
      </p>

      <div className="overflow-x-auto rounded-xl border border-borde bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">
            Coste estimado por programa para {profesionales}{" "}
            {profesionales === 1 ? "profesional" : "profesionales"}, especialidad{" "}
            {etiquetaEspecialidad}, ordenado de menor a mayor coste mensual
          </caption>
          <thead className="bg-neutral-50 text-neutral-600">
            <tr>
              <th scope="col" className="sticky left-0 bg-neutral-50 px-4 py-3 font-medium">Herramienta</th>
              <th scope="col" className="px-4 py-3 font-medium">Plan que necesitarías</th>
              <th scope="col" className="px-4 py-3 font-medium">Coste / mes</th>
              <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Equivalente / año</th>
              <th scope="col" className="px-4 py-3 font-medium">Web oficial</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(({ h, detalle }) => (
              <tr key={h.slug} className="border-t border-neutral-100 hover:bg-neutral-50">
                <th scope="row" className="sticky left-0 bg-white px-4 py-3 font-normal">
                  <Link
                    href={`/herramienta/${h.slug}`}
                    className="inline-flex min-h-11 items-center py-1.5 font-semibold text-neutral-900 hover:underline"
                  >
                    {h.herramienta}
                  </Link>
                  <span className="block text-xs text-neutral-500">{h.sector_principal}</span>
                </th>
                <td className="px-4 py-3 text-neutral-600">
                  {detalle ? (
                    <>
                      <span className="font-medium text-neutral-800">{detalle.plan}</span>
                      <span className="block text-xs">
                        {detalle.iva} · pago {detalle.pago}
                        {detalle.pago === "anual" ? " (equivalente mensual)" : ""}
                      </span>
                      {detalle.nota && <span className="mt-1 block text-xs text-neutral-500">{detalle.nota}</span>}
                    </>
                  ) : (
                    <>
                      <span>{h.modelo_cobro}</span>
                      <span className="block text-xs">Sin tramo publicado para este equipo</span>
                    </>
                  )}
                </td>
                <td className="px-4 py-3 font-semibold text-neutral-900">
                  {detalle
                    ? precioFmt(detalle.coste)
                    : h.precio_desde === null
                      ? "Precio no publicado — pedir presupuesto"
                      : "Sin tramo publicado — pedir presupuesto"}
                  {detalle && (
                    <span className="block text-xs font-normal text-neutral-500">
                      {detalle.iva} · pago {detalle.pago}
                    </span>
                  )}
                </td>
                <td className="hidden px-4 py-3 text-neutral-600 sm:table-cell">
                  {detalle ? precioFmt(detalle.coste * 12).replace("/mes", "/año") : "—"}
                </td>
                <td className="px-4 py-3">
                  <a
                    href={`/go/${h.slug}`}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Visitar la web oficial de ${h.herramienta} (enlace directo, sin afiliación)`}
                    className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary"
                  >
                    Web oficial ↗
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">
        Los enlaces «Web oficial» van directos a la página de cada fabricante, sin afiliación: hoy no
        recibimos comisión por ellos y el orden no depende de ningún pago. Estimación por tramo de plan,
        verificada en la web oficial de cada fabricante el {FECHA_VERIFICACION_TEXTO}.{" "}
        <Link href="/metodologia" className="font-medium text-primary hover:underline">
          Cómo calculamos
        </Link>
        .
      </p>
    </div>
  );
}
