"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { costeEquipo, herramientas, precioFmt } from "@/lib/herramientas";

export default function Calculadora() {
  const [profesionales, setProfesionales] = useState(3);
  const filas = useMemo(
    () =>
      herramientas
        .map((h) => ({ h, coste: costeEquipo(h, profesionales) }))
        .filter((f) => f.coste !== null)
        .sort((a, b) => (a.coste ?? 0) - (b.coste ?? 0)),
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
              <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Modelo de cobro</th>
              <th scope="col" className="px-4 py-3 font-medium">Coste / mes</th>
              <th scope="col" className="px-4 py-3 font-medium">Coste / año</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(({ h, coste }) => (
              <tr key={h.slug} className="border-t border-neutral-100 hover:bg-neutral-50">
                <th scope="row" className="sticky left-0 bg-white px-4 py-3 font-normal">
                  <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 items-center py-1.5 font-semibold text-neutral-900 hover:underline">
                    {h.herramienta}
                  </Link>
                </th>
                <td className="hidden px-4 py-3 text-neutral-600 sm:table-cell">{h.modelo_cobro}</td>
                <td className="px-4 py-3 font-semibold text-neutral-900">{precioFmt(coste)}</td>
                <td className="px-4 py-3 text-neutral-600">{coste !== null ? precioFmt(coste * 12).replace("/mes", "/año") : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">
        Estimación orientativa: en los modelos «por profesional» multiplicamos el precio de entrada por el
        número de profesionales; en modelos por plan o por clínica mantenemos el precio de entrada. Los
        planes superiores, extras (WhatsApp, SMS, IA) e IVA pueden cambiar el coste real.
      </p>
    </div>
  );
}
