"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  recomendar,
  type NivelVerifactu,
  type ProgramaRecomendable,
  type ResultadoRecomendador,
} from "@/lib/recomendador";

// Recomendador guiado (J30): 5 preguntas, resultado al momento y URL
// compartible, sin registro ni puerta de email. El HTML prerenderizado
// ya trae el resultado por defecto (fisioterapia, equipo de 3); sin
// JavaScript se lee igual, solo no se pueden cambiar las respuestas.
// Orden por coste estimado del equipo, sin posiciones pagadas: cada
// tarjeta enseña el texto exacto de VeriFactu/WhatsApp del fabricante
// para que «declara» no se lea como «incluido en el precio».

export interface ProgramaRecomendador extends ProgramaRecomendable {
  fecha_fuente: string;
}

const ESPECIALIDADES = [
  { id: "fisioterapia", etiqueta: "Fisioterapia", sector: "Fisioterapia" },
  { id: "clinicas", etiqueta: "Clínica multi-especialidad", sector: "Multi-especialidad" },
  { id: "psicologia", etiqueta: "Psicología", sector: "Psicología" },
  { id: "nutricion", etiqueta: "Nutrición", sector: "Nutrición" },
  { id: "podologia", etiqueta: "Podología", sector: "Podología" },
] as const;
type EspecialidadId = (typeof ESPECIALIDADES)[number]["id"];

const EQUIPOS = [1, 3, 5, 10] as const;
const PRESUPUESTOS = [
  { id: "sin", etiqueta: "Sin límite", valor: null },
  { id: "40", etiqueta: "Hasta 40 €/mes", valor: 40 },
  { id: "60", etiqueta: "Hasta 60 €/mes", valor: 60 },
  { id: "100", etiqueta: "Hasta 100 €/mes", valor: 100 },
  { id: "150", etiqueta: "Hasta 150 €/mes", valor: 150 },
] as const;
type PresupuestoId = (typeof PRESUPUESTOS)[number]["id"];

const NIVELES_VERIFACTU: { id: NivelVerifactu; etiqueta: string; ayuda: string }[] = [
  { id: "indiferente", etiqueta: "Me da igual", ayuda: "No filtra por VeriFactu." },
  {
    id: "declara",
    etiqueta: "Debe declarar VeriFactu",
    ayuda: "Su web oficial declara compatibilidad (mira el plan: a veces es solo en planes superiores o con extra).",
  },
  {
    id: "declaracion-publicada",
    etiqueta: "Declaración responsable publicada",
    ayuda: "Lo más exigente: la declaración responsable que la norma pide al fabricante está publicada en su web oficial.",
  },
];

interface Respuestas {
  especialidad: EspecialidadId;
  equipo: number;
  presupuesto: PresupuestoId;
  verifactu: NivelVerifactu;
  whatsapp: boolean;
}

const POR_DEFECTO: Respuestas = {
  especialidad: "fisioterapia",
  equipo: 3,
  presupuesto: "sin",
  verifactu: "indiferente",
  whatsapp: false,
};

function respuestasDesdeUrl(): Respuestas {
  const p = new URLSearchParams(window.location.search);
  const especialidad = ESPECIALIDADES.some((e) => e.id === p.get("especialidad"))
    ? (p.get("especialidad") as EspecialidadId)
    : POR_DEFECTO.especialidad;
  const equipoParam = Number(p.get("equipo"));
  const equipo = (EQUIPOS as readonly number[]).includes(equipoParam) ? equipoParam : POR_DEFECTO.equipo;
  const presupuesto = PRESUPUESTOS.some((x) => x.id === p.get("presupuesto"))
    ? (p.get("presupuesto") as PresupuestoId)
    : POR_DEFECTO.presupuesto;
  const verifactu = NIVELES_VERIFACTU.some((x) => x.id === p.get("verifactu"))
    ? (p.get("verifactu") as NivelVerifactu)
    : POR_DEFECTO.verifactu;
  const whatsapp = p.get("whatsapp") === "si";
  return { especialidad, equipo, presupuesto, verifactu, whatsapp };
}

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

function Tarjeta({
  resultado,
  equipo,
  puesto,
}: {
  resultado: ResultadoRecomendador<ProgramaRecomendador>;
  equipo: number;
  puesto?: number;
}) {
  const h = resultado.programa;
  const d = resultado.detalle;
  const exacta = resultado.fallos.length === 0;
  return (
    <article
      className={`flex flex-col rounded-3xl bg-white p-5 ring-1 ${
        exacta ? "ring-neutral-100 shadow-[0_2px_16px_rgba(22,51,0,0.07)]" : "ring-amber-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold leading-snug text-neutral-900">
          {puesto ? <span className="text-primary-text">{puesto}. </span> : null}
          <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 items-center hover:underline">
            {h.herramienta}
          </Link>
        </h3>
        <p className="shrink-0 text-right">
          <span className="block font-display text-xl font-bold text-primary">
            {d ? precioFmt(d.coste) : "Precio no publicado"}
          </span>
          <span className="block text-xs text-neutral-500">
            {d
              ? `equipo de ${equipo} · plan ${d.plan} · ${d.iva} · pago ${d.pago}`
              : "pedir presupuesto al fabricante"}
          </span>
        </p>
      </div>
      {!exacta && (
        <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
          No cumple todo: {resultado.fallos.join("; ")}.
        </p>
      )}
      <dl className="mt-3 space-y-1.5 text-sm leading-relaxed text-neutral-700">
        <div>
          <dt className="inline font-semibold text-neutral-900">VeriFactu: </dt>
          <dd className="inline">
            {h.verifactu}
            {h.estadoDeclaracion === "publicada"
              ? " · declaración responsable publicada en su web"
              : h.estadoDeclaracion === "no_localizada"
                ? " · declaración responsable no localizada en su web"
                : ""}
          </dd>
        </div>
        <div>
          <dt className="inline font-semibold text-neutral-900">WhatsApp: </dt>
          <dd className="inline">{h.whatsapp}</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-neutral-900">Para empezar: </dt>
          <dd className="inline">
            {h.plan_gratis.toLowerCase().startsWith("si")
              ? `plan gratis (${h.plan_gratis.replace(/^si\s*/i, "")})`
              : `prueba: ${h.prueba_gratis}`}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-neutral-500">
        Precio de entrada {precioFmt(h.precio_desde)} · verificado en su web oficial el{" "}
        {fechaCorta(h.fecha_fuente)}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={`/herramienta/${h.slug}`}
          className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Ver ficha completa
        </Link>
        <a
          href={`/go/${h.slug}`}
          target="_blank"
          rel="noopener"
          aria-label={`Visitar la web oficial de ${h.herramienta} (enlace directo, sin afiliación)`}
          className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary"
        >
          Web oficial ↗
        </a>
      </div>
    </article>
  );
}

export default function Recomendador({ programas }: { programas: ProgramaRecomendador[] }) {
  const [respuestas, setRespuestas] = useState<Respuestas>(POR_DEFECTO);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    setRespuestas(respuestasDesdeUrl());
  }, []);

  function actualizar(cambio: Partial<Respuestas>) {
    const siguientes = { ...respuestas, ...cambio };
    setRespuestas(siguientes);
    setCopiado(false);
    const p = new URLSearchParams();
    p.set("especialidad", siguientes.especialidad);
    p.set("equipo", String(siguientes.equipo));
    if (siguientes.presupuesto !== "sin") p.set("presupuesto", siguientes.presupuesto);
    if (siguientes.verifactu !== "indiferente") p.set("verifactu", siguientes.verifactu);
    if (siguientes.whatsapp) p.set("whatsapp", "si");
    window.history.replaceState(null, "", `${window.location.pathname}?${p.toString()}`);
  }

  async function copiarEnlace() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  const sector =
    ESPECIALIDADES.find((e) => e.id === respuestas.especialidad)?.sector ?? "Fisioterapia";
  const presupuestoValor =
    PRESUPUESTOS.find((x) => x.id === respuestas.presupuesto)?.valor ?? null;

  const { exactas, cercanas } = useMemo(
    () =>
      recomendar(programas, {
        especialidad: sector,
        equipo: respuestas.equipo,
        presupuestoMaxSinIva: presupuestoValor,
        verifactu: respuestas.verifactu,
        whatsapp: respuestas.whatsapp,
      }),
    [programas, sector, respuestas.equipo, presupuestoValor, respuestas.verifactu, respuestas.whatsapp]
  );

  const boton = (activo: boolean) =>
    activo
      ? "min-h-11 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
      : "min-h-11 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-primary-mid";

  const pregunta = "font-display text-base font-bold text-primary";

  return (
    <div>
      <div className="space-y-6 rounded-3xl bg-fondo-suave p-5 ring-1 ring-neutral-100 sm:p-6">
        <fieldset>
          <legend className={pregunta}>1. ¿Qué especialidad es tu centro?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {ESPECIALIDADES.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={respuestas.especialidad === e.id}
                onClick={() => actualizar({ especialidad: e.id })}
                className={boton(respuestas.especialidad === e.id)}
              >
                {e.etiqueta}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={pregunta}>2. ¿Cuántos profesionales usarán la agenda?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {EQUIPOS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={respuestas.equipo === n}
                onClick={() => actualizar({ equipo: n })}
                className={boton(respuestas.equipo === n)}
              >
                {n} {n === 1 ? "profesional" : "profesionales"}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={pregunta}>3. ¿Presupuesto mensual para todo el equipo?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRESUPUESTOS.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={respuestas.presupuesto === x.id}
                onClick={() => actualizar({ presupuesto: x.id })}
                className={boton(respuestas.presupuesto === x.id)}
              >
                {x.etiqueta}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Se compara con el coste estimado de tu equipo sin IVA, para no mezclar precios con y sin
            impuestos. Los extras (WhatsApp, SMS, IA) pueden subir el coste real: mira el texto de cada
            tarjeta.
          </p>
        </fieldset>

        <fieldset>
          <legend className={pregunta}>4. ¿Qué exiges de VeriFactu?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {NIVELES_VERIFACTU.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={respuestas.verifactu === x.id}
                onClick={() => actualizar({ verifactu: x.id })}
                className={boton(respuestas.verifactu === x.id)}
              >
                {x.etiqueta}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600" aria-live="polite">
            {NIVELES_VERIFACTU.find((x) => x.id === respuestas.verifactu)?.ayuda}
          </p>
        </fieldset>

        <fieldset>
          <legend className={pregunta}>5. ¿Necesitas recordatorios por WhatsApp a pacientes?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={respuestas.whatsapp}
              onClick={() => actualizar({ whatsapp: true })}
              className={boton(respuestas.whatsapp)}
            >
              Sí, imprescindible
            </button>
            <button
              type="button"
              aria-pressed={!respuestas.whatsapp}
              onClick={() => actualizar({ whatsapp: false })}
              className={boton(!respuestas.whatsapp)}
            >
              No es imprescindible
            </button>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Ojo: en varios fabricantes WhatsApp es un add-on, un extra por mensaje o solo está en planes
            superiores. La tarjeta enseña el texto exacto verificado.
          </p>
        </fieldset>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copiarEnlace}
          className="min-h-11 rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary hover:bg-fondo-suave"
        >
          Copiar enlace con mis respuestas
        </button>
        <span aria-live="polite" className="text-sm text-neutral-600">
          {copiado
            ? "Enlace copiado: quien lo abra verá esta misma recomendación."
            : "Sin registro ni correo: la URL guarda tus respuestas."}
        </span>
      </div>

      <section aria-label="Resultado del recomendador" className="mt-8">
        <h2 className="font-display text-2xl font-bold text-primary" aria-live="polite">
          {exactas.length > 0
            ? `${exactas.length} ${exactas.length === 1 ? "programa cumple" : "programas cumplen"} tus 5 respuestas`
            : "Ningún programa cumple tus 5 respuestas a la vez"}
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-neutral-700">
          {exactas.length > 0 ? (
            <>
              Ordenados por coste estimado para tu equipo de {respuestas.equipo}{" "}
              {respuestas.equipo === 1 ? "profesional" : "profesionales"}, de menor a mayor. No es un
              ranking de calidad ni hay posiciones pagadas: es el filtro que has pedido, con el precio
              verificado en la web oficial de cada fabricante.
            </>
          ) : (
            <>
              No rellenamos con programas que no cumplen: debajo están los más cercanos, con el criterio
              que incumple cada uno a la vista. Prueba a relajar una respuesta (presupuesto o nivel de
              VeriFactu suelen ser el cuello de botella).
            </>
          )}
        </p>

        {exactas.length > 0 && (
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {exactas.slice(0, 3).map((r, i) => (
              <Tarjeta key={r.programa.slug} resultado={r} equipo={respuestas.equipo} puesto={i + 1} />
            ))}
          </div>
        )}

        {exactas.length > 3 && (
          <>
            <h3 className="mt-8 font-display text-lg font-bold text-primary">
              También cumplen ({exactas.length - 3} más, por coste de tu equipo)
            </h3>
            <ul className="mt-3 divide-y divide-neutral-100 rounded-3xl bg-white px-5 ring-1 ring-neutral-100">
              {exactas.slice(3).map((r) => (
                <li key={r.programa.slug} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <Link
                    href={`/herramienta/${r.programa.slug}`}
                    className="inline-flex min-h-11 items-center font-semibold text-neutral-900 hover:underline"
                  >
                    {r.programa.herramienta}
                    <span className="ml-2 text-sm font-normal text-neutral-500">
                      {r.programa.sector_principal}
                    </span>
                  </Link>
                  <span className="text-sm text-neutral-700">
                    {r.detalle ? (
                      <>
                        <strong className="text-primary">{precioFmt(r.detalle.coste)}</strong> · plan{" "}
                        {r.detalle.plan} · {r.detalle.iva} · pago {r.detalle.pago}
                      </>
                    ) : (
                      "Precio no publicado — pedir presupuesto"
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        {exactas.length < 3 && cercanas.length > 0 && (
          <>
            <h3 className="mt-8 font-display text-lg font-bold text-primary">
              Los más cercanos (no cumplen todo)
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {cercanas.map((r) => (
                <Tarjeta key={r.programa.slug} resultado={r} equipo={respuestas.equipo} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
