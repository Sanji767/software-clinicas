"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import TarjetaHerramienta from "@/components/TarjetaHerramienta";
import { esSi, precioFmt, type Herramienta } from "@/lib/herramientas";

type Filtro = "todas" | "precio" | "gratis" | "verifactu" | "baratas";

const FILTROS: { id: Filtro; etiqueta: string; aplica: (h: Herramienta) => boolean }[] = [
  { id: "todas", etiqueta: "Todas", aplica: () => true },
  { id: "precio", etiqueta: "Con precio publicado", aplica: (h) => h.precio_desde !== null },
  { id: "gratis", etiqueta: "Plan gratis", aplica: (h) => esSi(h.plan_gratis) },
  { id: "verifactu", etiqueta: "Con VeriFactu", aplica: (h) => esSi(h.verifactu) },
  { id: "baratas", etiqueta: "Menos de 30 €/mes", aplica: (h) => h.precio_desde !== null && h.precio_desde < 30 },
];

export default function ListaComparativa({ lista }: { lista: Herramienta[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [orden, setOrden] = useState<"precio" | "nombre">("precio");
  const visibles = useMemo(() => {
    const f = FILTROS.find((x) => x.id === filtro) ?? FILTROS[0];
    const filtradas = lista.filter(f.aplica);
    return [...filtradas].sort((a, b) =>
      orden === "precio"
        ? (a.precio_desde ?? Infinity) - (b.precio_desde ?? Infinity)
        : a.herramienta.localeCompare(b.herramienta, "es")
    );
  }, [lista, filtro, orden]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {FILTROS.map((f) => {
          const n = lista.filter(f.aplica).length;
          return (
            <button
              key={f.id}
              aria-pressed={filtro === f.id}
              onClick={() => setFiltro(f.id)}
              className={
                filtro === f.id
                  ? "rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
                  : "rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-primary"
              }
            >
              {f.etiqueta} · {n}
            </button>
          );
        })}
        <select
          value={orden}
          onChange={(e) => setOrden(e.target.value as "precio" | "nombre")}
          className="ml-auto rounded-full border border-borde bg-white px-3 py-2 text-sm font-medium text-neutral-700"
          aria-label="Ordenar"
        >
          <option value="precio">Precio: menor a mayor</option>
          <option value="nombre">Nombre A-Z</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((h, i) => (
          <TarjetaHerramienta key={h.slug} h={h} lista={lista} puesto={orden === "precio" ? i + 1 : undefined} />
        ))}
      </div>
      {visibles.length === 0 && (
        <p className="rounded-xl border border-borde bg-white p-6 text-center text-neutral-600">
          Ninguna herramienta cumple este filtro con datos verificados.
        </p>
      )}

      <h2 className="mb-3 mt-10 text-xl font-bold text-primary">Comparación rápida</h2>
      <div className="overflow-x-auto rounded-xl border border-borde bg-white shadow-sm">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-fondo-suave text-neutral-500">
            <tr>
              <th className="sticky left-0 bg-fondo-suave px-4 py-3 font-medium">Herramienta</th>
              <th className="px-4 py-3 font-medium">Desde</th>
              <th className="px-4 py-3 font-medium">VeriFactu</th>
              <th className="px-4 py-3 font-medium">WhatsApp</th>
              <th className="px-4 py-3 font-medium">Cita online</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((h) => (
              <tr key={h.slug} className="border-t border-neutral-100">
                <td className="sticky left-0 bg-white px-4 py-3 font-semibold text-neutral-900">
                  <Link href={`/herramienta/${h.slug}`} className="hover:underline">{h.herramienta}</Link>
                </td>
                <td className="px-4 py-3 font-medium text-primary">{precioFmt(h.precio_desde)}</td>
                <td className="px-4 py-3 text-neutral-600">{h.verifactu}</td>
                <td className="px-4 py-3 text-neutral-600">{h.whatsapp}</td>
                <td className="px-4 py-3 text-neutral-600">{h.cita_online}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-neutral-500">Precios de entrada verificados en la web oficial de cada fabricante el 6 de diciembre de 2026.</p>
    </div>
  );
}
