"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import TarjetaHerramienta from "@/components/TarjetaHerramienta";
import { compararPrecioEntrada, esSi, FECHA_VERIFICACION_TEXTO, normalizarTexto, numFunciones, precioEntradaSinIva, precioFmt, type Herramienta } from "@/lib/herramientas";

type Filtro = "todas" | "precio" | "gratis" | "verifactu" | "baratas";

const FILTROS: { id: Filtro; etiqueta: string; aplica: (h: Herramienta) => boolean }[] = [
  { id: "todas", etiqueta: "Todas", aplica: () => true },
  { id: "precio", etiqueta: "Con precio publicado", aplica: (h) => h.precio_desde !== null },
  { id: "gratis", etiqueta: "Plan gratis", aplica: (h) => esSi(h.plan_gratis) },
  { id: "verifactu", etiqueta: "Con VeriFactu", aplica: (h) => esSi(h.verifactu) },
  { id: "baratas", etiqueta: "Menos de 30 €/mes sin IVA", aplica: (h) => { const p = precioEntradaSinIva(h); return p !== null && p < 30; } },
];

type Prioridad = "precio" | "funciones" | "verifactu" | "gratis";

const PRIORIDADES: { id: Prioridad; etiqueta: string }[] = [
  { id: "precio", etiqueta: "Precio más bajo" },
  { id: "funciones", etiqueta: "Más funciones" },
  { id: "verifactu", etiqueta: "VeriFactu primero" },
  { id: "gratis", etiqueta: "Plan gratis primero" },
];

export default function ListaComparativa({ lista }: { lista: Herramienta[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [orden, setOrden] = useState<"precio" | "nombre">("precio");
  const [prioridad, setPrioridad] = useState<Prioridad>("precio");
  const [busqueda, setBusqueda] = useState("");
  // Búsqueda sin acentos y por nombre + sector declarado («psicologia»
  // encuentra a los que declaran psicología, «fisio» a los de fisio).
  const coincideBusqueda = (h: Herramienta) => {
    const q = normalizarTexto(busqueda);
    if (!q) return true;
    return normalizarTexto(`${h.herramienta} ${h.sector_principal} ${h.otros_sectores}`).includes(q);
  };
  const visibles = useMemo(() => {
    const f = FILTROS.find((x) => x.id === filtro) ?? FILTROS[0];
    const filtradas = lista.filter(f.aplica).filter(coincideBusqueda);
    // Orden por precio normalizado sin IVA, nulos al final, empate por nombre.
    const porPrecio = compararPrecioEntrada;
    return [...filtradas].sort((a, b) => {
      if (orden === "nombre") return a.herramienta.localeCompare(b.herramienta, "es");
      if (prioridad === "funciones") return numFunciones(b) - numFunciones(a) || porPrecio(a, b);
      if (prioridad === "verifactu") return Number(esSi(b.verifactu)) - Number(esSi(a.verifactu)) || porPrecio(a, b);
      if (prioridad === "gratis") return Number(esSi(b.plan_gratis)) - Number(esSi(a.plan_gratis)) || porPrecio(a, b);
      return porPrecio(a, b);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lista, filtro, orden, prioridad, busqueda]);

  const conPrecio = visibles.filter((h) => h.precio_desde !== null);
  // Barras proporcionales al coste sin IVA; el importe anual mostrado es
  // el precio oficial × 12, tal cual lo publica el fabricante.
  const maxAnual = Math.max(1, ...conPrecio.map((h) => (precioEntradaSinIva(h) ?? 0) * 12));

  return (
    <div>
      <div className="mb-5">
        <label className="sr-only" htmlFor="buscar-herramienta">Buscar un programa por nombre o especialidad</label>
        <input
          id="buscar-herramienta"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Busca por nombre o especialidad…"
          className="min-h-11 w-full rounded-full border border-borde bg-white px-5 py-3 text-base text-neutral-800 shadow-sm outline-none placeholder:text-neutral-500 focus:border-primary focus:ring-2 focus:ring-primary/20 sm:max-w-md sm:text-sm"
        />
        {busqueda.trim() && (
          <p className="mt-2 text-xs text-neutral-500" aria-live="polite">
            {visibles.length} resultado{visibles.length === 1 ? "" : "s"} para «{busqueda.trim()}»
          </p>
        )}
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar programas">
        {FILTROS.map((f) => {
          // Conteo coherente con la búsqueda activa, no con la lista total.
          const n = lista.filter(coincideBusqueda).filter(f.aplica).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={filtro === f.id}
              onClick={() => setFiltro(f.id)}
              className={
                filtro === f.id
                  ? "min-h-11 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
                  : "min-h-11 rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-primary"
              }
            >
              {f.etiqueta} · {n}
            </button>
          );
        })}
        <select
          value={orden}
          onChange={(e) => setOrden(e.target.value as "precio" | "nombre")}
          className="ml-auto min-h-11 rounded-full border border-borde bg-white px-3 py-2 text-base font-medium text-neutral-700 sm:text-sm"
          aria-label="Ordenar"
        >
          <option value="precio">Por prioridad</option>
          <option value="nombre">Nombre A-Z</option>
        </select>
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Priorizar el orden por">
        <span className="text-sm font-semibold text-neutral-700">¿Qué te importa más?</span>
        {PRIORIDADES.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={prioridad === p.id}
            onClick={() => {
              setPrioridad(p.id);
              setOrden("precio");
            }}
            className={
              prioridad === p.id && orden === "precio"
                ? "min-h-11 rounded-full bg-acento px-4 py-1.5 text-sm font-semibold text-primary"
                : "min-h-11 rounded-full border border-acento/40 bg-acento-suave px-4 py-1.5 text-sm font-medium text-amber-800 hover:border-acento"
            }
          >
            {p.etiqueta}
          </button>
        ))}
        <span className="text-xs text-neutral-500">Orden transparente, sin puntuaciones inventadas</span>
      </div>

      <h2 className="sr-only">Comparativa completa</h2>
      <p className="sr-only" aria-live="polite">
        {visibles.length} programa{visibles.length === 1 ? "" : "s"} en la comparativa
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((h, i) => (
          <TarjetaHerramienta key={h.slug} h={h} lista={lista} puesto={orden === "precio" ? i + 1 : undefined} />
        ))}
      </div>
      {visibles.length === 0 && (
        <div className="rounded-xl border border-borde bg-white p-6 text-center text-neutral-600">
          <p>
            Ningún programa coincide
            {busqueda.trim() ? <> con «{busqueda.trim()}»</> : null}
            {filtro !== "todas" ? " con este filtro" : ""} en los datos verificados.
          </p>
          <button
            type="button"
            onClick={() => {
              setBusqueda("");
              setFiltro("todas");
            }}
            className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-mid"
          >
            Limpiar búsqueda y filtro
          </button>
        </div>
      )}

      {conPrecio.length > 1 && (
        <section className="mt-10 rounded-3xl bg-white p-6 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
          <h2 className="text-xl font-bold text-primary">Coste anual de entrada, de un vistazo</h2>
          <p className="mt-1 text-sm text-neutral-500">
            Orden y barras comparados sin IVA; el importe anual es el precio oficial de entrada × 12 meses (sin IVA salvo indicación en la ficha). Verificado el {FECHA_VERIFICACION_TEXTO}.
          </p>
          <div className="mt-5 space-y-3">
            {[...conPrecio].sort(compararPrecioEntrada).map((h) => {
                const anual = (h.precio_desde ?? 0) * 12;
                const anualSinIva = (precioEntradaSinIva(h) ?? 0) * 12;
                return (
                  <div key={h.slug} className="flex items-center gap-3 text-sm">
                    <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 w-28 shrink-0 items-center truncate py-2 font-medium text-neutral-700 hover:text-primary hover:underline sm:w-40">
                      {h.herramienta}
                    </Link>
                    <div className="h-4 flex-1 rounded-full bg-fondo-suave" aria-hidden>
                      <div
                        className="h-4 rounded-full bg-gradient-to-r from-primary-mid to-acento"
                        style={{ width: `${Math.max(4, (anualSinIva / maxAnual) * 100)}%` }}
                      />
                    </div>
                    <span className="w-24 shrink-0 text-right font-semibold text-primary">
                      {anual.toLocaleString("es-ES", { maximumFractionDigits: 0 })} €/año
                    </span>
                  </div>
                );
              })}
          </div>
        </section>
      )}
    </div>
  );
}
