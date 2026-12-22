"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { clasesChip } from "@/lib/ui-clases";
import { detalleCoste, type PlanesCoste } from "@/lib/coste";
import { indiceCosteMasBajo, seleccionDesdeParametro } from "@/lib/comparador";

// Comparador libre (J33): elige 2–4 programas y míralos lado a lado con
// el coste estimado de tu equipo. Mismos datos verificados que las
// fichas (texto exacto del fabricante, fecha por programa), sin
// puntuación ni ganador de calidad: solo se marca el coste más bajo
// para tu equipo cuando es único y comparable sin IVA. URL compartible,
// sin registro ni puerta de email. El HTML prerenderizado ya trae la
// comparación por defecto (Serenna vs TUFISIO, equipo de 3).

export interface ProgramaComparador {
  herramienta: string;
  slug: string;
  sector_principal: string;
  otros_sectores: string;
  precio_desde: number | null;
  precio_texto: string;
  modelo_cobro: string;
  plan_gratis: string;
  prueba_gratis: string;
  verifactu: string;
  estadoDeclaracion: "publicada" | "no_localizada" | "no_declara";
  ticketbai: string;
  whatsapp: string;
  cita_online: string;
  historia_clinica: string;
  bonos: string;
  multicentro: string;
  ia: string;
  fecha_fuente: string;
  planes_coste: PlanesCoste | null;
}

const EQUIPOS = [1, 3, 5, 10] as const;
const POR_DEFECTO = ["serenna", "tufisio"];
const EQUIPO_DEFECTO = 3;

function precioFmt(precio: number | null): string {
  if (precio === null) return "No publicado";
  return `${precio.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €/mes`;
}

function fechaCorta(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function textoDeclaracion(estado: ProgramaComparador["estadoDeclaracion"]): string {
  if (estado === "publicada") return "Declaración responsable publicada en su web oficial";
  if (estado === "no_localizada") return "Declaración responsable no localizada en su web oficial";
  return "No declara compatibilidad VeriFactu";
}

export default function ComparadorLibre({ programas }: { programas: ProgramaComparador[] }) {
  const [seleccion, setSeleccion] = useState<string[]>(POR_DEFECTO);
  const [equipo, setEquipo] = useState<number>(EQUIPO_DEFECTO);
  const [copiado, setCopiado] = useState(false);

  const validos = useMemo(() => programas.map((p) => p.slug), [programas]);
  const ordenados = useMemo(
    () => [...programas].sort((a, b) => a.herramienta.localeCompare(b.herramienta, "es")),
    [programas],
  );

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setSeleccion(seleccionDesdeParametro(p.get("programas"), validos, POR_DEFECTO));
    const equipoParam = Number(p.get("equipo"));
    if ((EQUIPOS as readonly number[]).includes(equipoParam)) setEquipo(equipoParam);
    // Solo al abrir: restaura la comparación compartida en la URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function actualizar(nuevaSeleccion: string[], nuevoEquipo: number) {
    setSeleccion(nuevaSeleccion);
    setEquipo(nuevoEquipo);
    setCopiado(false);
    const p = new URLSearchParams();
    p.set("programas", nuevaSeleccion.join(","));
    p.set("equipo", String(nuevoEquipo));
    window.history.replaceState(null, "", `${window.location.pathname}?${p.toString()}`);
  }

  function cambiarPrograma(posicion: number, slug: string) {
    // Las dos primeras posiciones son obligatorias (comparar exige 2);
    // la 3.ª y la 4.ª pueden quedar vacías con "".
    const huecos = [seleccion[0] ?? "", seleccion[1] ?? "", seleccion[2] ?? "", seleccion[3] ?? ""];
    huecos[posicion] = slug;
    const nueva = huecos.filter(Boolean);
    if (nueva.length < 2) return;
    actualizar(nueva, equipo);
  }

  async function copiarEnlace() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  const elegidos = seleccion
    .map((slug) => programas.find((p) => p.slug === slug))
    .filter((p): p is ProgramaComparador => Boolean(p));
  const detalles = elegidos.map((p) => detalleCoste(p, equipo));
  const masBarato = indiceCosteMasBajo(
    detalles.map((d) => ({ coste: d?.coste ?? null, iva: d?.iva })),
  );

  const filas: { etiqueta: string; valor: (p: ProgramaComparador, i: number) => React.ReactNode }[] = [
    {
      etiqueta: `Coste estimado, equipo de ${equipo}`,
      valor: (_p, i) => {
        const d = detalles[i];
        if (!d) return "Precio no publicado: pedir presupuesto";
        return (
          <>
            <span className="font-display text-lg font-bold text-primary">{precioFmt(d.coste)}</span>
            <span className="block text-xs text-neutral-500">
              plan {d.plan} · {d.iva} · pago {d.pago}
            </span>
            {i === masBarato && (
              <span className="mt-1 inline-block rounded-full border border-primary/25 bg-white px-2.5 py-0.5 text-xs font-medium text-primary-text">
                Coste más bajo para tu equipo (sin IVA)
              </span>
            )}
          </>
        );
      },
    },
    { etiqueta: "Precio de entrada", valor: (p) => p.precio_texto },
    { etiqueta: "Modelo de cobro", valor: (p) => p.modelo_cobro },
    {
      etiqueta: "Especialidad",
      valor: (p) => (p.otros_sectores ? `${p.sector_principal} · ${p.otros_sectores}` : p.sector_principal),
    },
    { etiqueta: "Plan gratis", valor: (p) => p.plan_gratis },
    { etiqueta: "Prueba gratis", valor: (p) => p.prueba_gratis },
    {
      etiqueta: "VeriFactu",
      valor: (p) => (
        <>
          {p.verifactu}
          <span className="block text-xs text-neutral-500">{textoDeclaracion(p.estadoDeclaracion)}</span>
        </>
      ),
    },
    { etiqueta: "TicketBAI", valor: (p) => p.ticketbai },
    { etiqueta: "WhatsApp para pacientes", valor: (p) => p.whatsapp },
    { etiqueta: "Cita online", valor: (p) => p.cita_online },
    { etiqueta: "Historia clínica", valor: (p) => p.historia_clinica },
    { etiqueta: "Bonos de sesiones", valor: (p) => p.bonos },
    { etiqueta: "Multicentro", valor: (p) => p.multicentro },
    { etiqueta: "Funciones de IA", valor: (p) => p.ia },
    {
      etiqueta: "Precio verificado",
      valor: (p) => `En su web oficial el ${fechaCorta(p.fecha_fuente)}`,
    },
  ];

  const huecos = [seleccion[0] ?? "", seleccion[1] ?? "", seleccion[2] ?? "", seleccion[3] ?? ""];

  return (
    <div>
      <div className="space-y-6 rounded-tarjeta bg-fondo-suave p-5 ring-1 ring-neutral-100 sm:p-6">
        <fieldset>
          <legend className="font-display text-base font-bold text-primary">
            1. Elige de 2 a 4 programas
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {huecos.map((valor, posicion) => (
              <label key={posicion} className="block">
                <span className="text-sm font-medium text-neutral-700">
                  Programa {posicion + 1}
                  {posicion >= 2 ? " (opcional)" : ""}
                </span>
                <select
                  value={valor}
                  onChange={(e) => cambiarPrograma(posicion, e.target.value)}
                  className="mt-1 min-h-11 w-full rounded-control border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
                >
                  {posicion >= 2 && <option value="">— Ninguno —</option>}
                  {ordenados.map((p) => (
                    <option
                      key={p.slug}
                      value={p.slug}
                      disabled={p.slug !== valor && seleccion.includes(p.slug)}
                    >
                      {p.herramienta}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-base font-bold text-primary">
            2. ¿Cuántos profesionales usarán la agenda?
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {EQUIPOS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={equipo === n}
                onClick={() => actualizar(seleccion, n)}
                className={clasesChip(equipo === n)}
              >
                {n} {n === 1 ? "profesional" : "profesionales"}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            El coste de cada columna es una estimación según el tramo de plan publicado que
            necesitaría tu equipo, con su IVA y su pago (mensual o anual como equivalente mensual)
            a la vista. «Coste más bajo» compara sin IVA y solo se marca si es único.
          </p>
        </fieldset>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copiarEnlace}
            className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
          >
            Copiar enlace de esta comparación
          </button>
          <span aria-live="polite" className="text-sm text-neutral-600">
            {copiado ? "Enlace copiado: quien lo abra verá estos programas y este equipo." : ""}
          </span>
        </div>
      </div>

      <section aria-label="Comparación lado a lado" className="mt-8">
        <div className="overflow-x-auto rounded-tarjeta ring-1 ring-neutral-100">
          <table className="w-full min-w-[36rem] border-collapse bg-white text-sm">
            <caption className="sr-only">
              Comparación de {elegidos.map((p) => p.herramienta).join(", ")} para un equipo de{" "}
              {equipo} profesionales, con datos verificados en la web oficial de cada fabricante.
            </caption>
            <thead>
              <tr>
                <th scope="col" className="bg-fondo-suave p-4 text-left align-bottom font-medium text-neutral-500">
                  <span className="sr-only">Dato comparado</span>
                </th>
                {elegidos.map((p) => (
                  <th key={p.slug} scope="col" className="bg-fondo-suave p-4 text-left align-bottom">
                    <Link
                      href={`/herramienta/${p.slug}`}
                      className="inline-flex min-h-11 items-center font-display text-base font-bold text-neutral-900 hover:underline"
                    >
                      {p.herramienta}
                    </Link>
                    <span className="block text-xs font-normal text-neutral-500">{p.sector_principal}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filas.map((fila) => (
                <tr key={fila.etiqueta} className="border-t border-neutral-100">
                  <th scope="row" className="p-4 text-left align-top font-semibold text-neutral-900">
                    {fila.etiqueta}
                  </th>
                  {elegidos.map((p, i) => (
                    <td key={p.slug} className="p-4 align-top leading-relaxed text-neutral-700">
                      {fila.valor(p, i)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-neutral-100">
                <th scope="row" className="p-4 text-left align-top font-semibold text-neutral-900">
                  Siguiente paso
                </th>
                {elegidos.map((p) => (
                  <td key={p.slug} className="p-4 align-top">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/herramienta/${p.slug}`}
                        className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-mid"
                      >
                        Ver ficha
                      </Link>
                      <a
                        href={`/go/${p.slug}`}
                        target="_blank"
                        rel="noopener"
                        aria-label={`Visitar la web oficial de ${p.herramienta} (enlace directo, sin afiliación)`}
                        className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary"
                      >
                        Web oficial ↗
                      </a>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-neutral-500">
          Enlaces a webs oficiales directos, sin afiliación. Si un dato dice «No publicado», es que
          no consta en la web oficial del fabricante en la fecha indicada: pídelo por escrito antes
          de contratar, no lo des por incluido.
        </p>
      </section>
    </div>
  );
}
