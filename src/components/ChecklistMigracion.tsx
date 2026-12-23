"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FASES_MIGRACION,
  hechosDesdeParametro,
  progreso,
  progresoFase,
  textoPendientes,
} from "@/lib/migracion";
import { clasesBoton, clasesTarjeta } from "@/lib/ui-clases";

// Checklist de migración interactiva (J33). Sin registro ni correo: el
// progreso vive en la URL (?hecho=id,id) para poder compartirlo con el
// equipo, y la lista de pendientes se copia como texto. No se guarda
// nada en el navegador ni se envía a ningún servidor.

export default function ChecklistMigracion() {
  const [hechos, setHechos] = useState<string[]>([]);
  const [copiado, setCopiado] = useState<"enlace" | "pendientes" | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setHechos(hechosDesdeParametro(p.get("hecho")));
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (hechos.length > 0) url.searchParams.set("hecho", hechos.join(","));
    else url.searchParams.delete("hecho");
    window.history.replaceState(null, "", url.toString());
  }, [hechos]);

  const total = useMemo(() => progreso(hechos), [hechos]);
  const conjunto = useMemo(() => new Set(hechos), [hechos]);

  const alternar = (id: string) =>
    setHechos((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id],
    );

  const copiar = async (que: "enlace" | "pendientes") => {
    const texto = que === "enlace" ? window.location.href : textoPendientes(hechos);
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(que);
      window.setTimeout(() => setCopiado(null), 2500);
    } catch {
      setCopiado(null);
    }
  };

  return (
    <div>
      <div className={clasesTarjeta("p-5")} aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-display text-lg font-bold text-neutral-900">
            {total.hechos} de {total.total} puntos hechos
          </p>
          <p className="text-sm font-semibold text-primary-text">{total.porcentaje} %</p>
        </div>
        <div
          className="mt-3 h-3 overflow-hidden rounded-full bg-neutral-100"
          role="progressbar"
          aria-valuenow={total.porcentaje}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progreso de la migración"
        >
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${total.porcentaje}%` }}
          />
        </div>
        {total.porcentaje === 100 ? (
          <p className="mt-3 text-sm leading-relaxed text-neutral-700">
            Checklist completa. Antes de pedir la baja del programa viejo, repasa la copia final
            y la primera factura: son los dos puntos que no tienen vuelta atrás.
          </p>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-neutral-700">
            Marca cada punto cuando esté hecho de verdad, no cuando esté «en marcha». El progreso
            se guarda en el enlace de esta página: cópialo para seguir otro día o repartirlo con
            tu equipo, sin registro y sin correo.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={clasesBoton("primarioCompacto")} onClick={() => copiar("enlace")}>
            {copiado === "enlace" ? "Enlace copiado" : "Copiar enlace con mi progreso"}
          </button>
          <button type="button" className={clasesBoton("secundario")} onClick={() => copiar("pendientes")}>
            {copiado === "pendientes" ? "Pendientes copiados" : "Copiar lista de pendientes"}
          </button>
          {hechos.length > 0 && (
            <button type="button" className={clasesBoton("secundario")} onClick={() => setHechos([])}>
              Empezar de cero
            </button>
          )}
        </div>
      </div>

      {FASES_MIGRACION.map((fase) => {
        const p = progresoFase(fase, hechos);
        return (
          <section key={fase.id} aria-label={fase.titulo} className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-primary">{fase.titulo}</h2>
              <p className="text-sm font-semibold text-primary-text">
                {p.hechos}/{p.total}
              </p>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">{fase.cuando}</p>
            <ul className="mt-4 space-y-3">
              {fase.puntos.map((punto) => {
                const marcado = conjunto.has(punto.id);
                return (
                  <li key={punto.id} className={clasesTarjeta("p-4")}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={marcado}
                        onChange={() => alternar(punto.id)}
                        className="mt-1 h-5 w-5 shrink-0 accent-primary"
                      />
                      <span>
                        <span
                          className={`font-display font-bold ${
                            marcado ? "text-neutral-500 line-through" : "text-neutral-900"
                          }`}
                        >
                          {punto.titulo}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-neutral-700">
                          {punto.detalle}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
