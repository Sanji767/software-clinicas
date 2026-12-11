"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { detalleCoste, herramientas, precioFmt } from "@/lib/herramientas";

export default function Calculadora() {
  const [profesionales, setProfesionales] = useState(3);
  const filas = useMemo(
    () =>
      herramientas
        .map((h) => ({ h, detalle: detalleCoste(h, profesionales) }))
        .sort((a, b) => (a.detalle?.coste ?? Infinity) - (b.detalle?.coste ?? Infinity)),
    [profesionales]
  );
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3" role="group" aria-label="Profesionales en tu equipo">
        <span className="text-sm font-medium text-neutral-700">Profesionales en tu equipo:</span>
        {[1, 3, 5, 10].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={profesionales === n}
            onClick={() => setProfesionales(n)}
            className={
              profesionales === n
                ? "min-h-11 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white"
                : "min-h-11 rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-medium text-neutral-700 hover:border-primary-mid"
            }
          >
            {n} {n === 1 ? "profesional" : "profesionales"}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-borde bg-white shadow-sm">
        <table className="w-full min-w-[400px] text-left text-sm">
          <caption className="sr-only">
            Coste estimado por programa para {profesionales} {profesionales === 1 ? "profesional" : "profesionales"},
            ordenado de menor a mayor coste mensual
          </caption>
          <thead className="bg-neutral-50 text-neutral-600">
            <tr>
              <th scope="col" className="sticky left-0 bg-neutral-50 px-4 py-3 font-medium">Herramienta</th>
              <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Plan que necesitarías</th>
              <th scope="col" className="px-4 py-3 font-medium">Coste / mes</th>
              <th scope="col" className="px-4 py-3 font-medium">Coste / año</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(({ h, detalle }) => (
              <tr key={h.slug} className="border-t border-neutral-100 hover:bg-neutral-50">
                <th scope="row" className="sticky left-0 bg-white px-4 py-3 font-normal">
                  <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 items-center py-1.5 font-semibold text-neutral-900 hover:underline">
                    {h.herramienta}
                  </Link>
                </th>
                <td className="hidden px-4 py-3 text-neutral-600 sm:table-cell">
                  {detalle ? `${detalle.plan} · ${detalle.iva} · pago ${detalle.pago}` : h.modelo_cobro}
                </td>
                <td className="px-4 py-3 font-semibold text-neutral-900">
                  {detalle ? precioFmt(detalle.coste) : h.precio_desde === null ? "Precio no publicado — pedir presupuesto" : "Sin tramo publicado para este equipo — pedir presupuesto"}
                </td>
                <td className="px-4 py-3 text-neutral-600">{detalle ? precioFmt(detalle.coste * 12).replace("/mes", "/año") : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">
        Estimación por tramo de plan, verificada en la web oficial de cada fabricante el 12 de diciembre
        de 2026: mostramos el plan publicado que cubre tu equipo (o el suplemento por profesional
        adicional cuando el fabricante lo publica), sin IVA salvo indicación. Si un fabricante no
        publica precio, o tu equipo supera su tramo máximo publicado, lo marcamos como «pedir
        presupuesto» en vez de inventar una cifra. Extras (WhatsApp, SMS, IA, módulos) pueden cambiar
        el coste real.{" "}
        <Link href="/metodologia" className="font-medium text-primary hover:underline">
          Cómo calculamos
        </Link>
        .
      </p>
    </div>
  );
}
