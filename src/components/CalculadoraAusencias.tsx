"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { calcularAusencias, type EntradasAusencias } from "@/lib/ausencias";

// Calculadora de ausencias (J32). Los valores por defecto son un EJEMPLO
// editable, no una media del sector: cada clínica pone sus números.
// El «% recuperable» es un supuesto del usuario y se etiqueta como tal;
// no prometemos que los recordatorios recuperen ninguna cifra concreta.

const EJEMPLO: EntradasAusencias = {
  citasSemana: 60,
  pctAusencias: 10,
  precioSesion: 40,
  pctRecuperable: 25,
  costeMensual: 30,
};

const PARAMS: Record<keyof EntradasAusencias, string> = {
  citasSemana: "citas",
  pctAusencias: "ausencias",
  precioSesion: "precio",
  pctRecuperable: "recuperable",
  costeMensual: "coste",
};

function desdeUrl(): EntradasAusencias {
  const p = new URLSearchParams(window.location.search);
  const leer = (clave: keyof EntradasAusencias) => {
    const v = Number(p.get(PARAMS[clave]));
    return p.has(PARAMS[clave]) && Number.isFinite(v) && v >= 0 ? v : EJEMPLO[clave];
  };
  return {
    citasSemana: leer("citasSemana"),
    pctAusencias: Math.min(100, leer("pctAusencias")),
    precioSesion: leer("precioSesion"),
    pctRecuperable: Math.min(100, leer("pctRecuperable")),
    costeMensual: leer("costeMensual"),
  };
}

const euros = (v: number) =>
  `${v.toLocaleString("es-ES", { maximumFractionDigits: 0 })} €`;
const numero = (v: number, decimales = 0) =>
  v.toLocaleString("es-ES", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });

export default function CalculadoraAusencias() {
  const [valores, setValores] = useState<EntradasAusencias>(EJEMPLO);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    setValores(desdeUrl());
  }, []);

  function actualizar(clave: keyof EntradasAusencias, valor: number) {
    const siguientes = { ...valores, [clave]: Number.isFinite(valor) ? valor : 0 };
    setValores(siguientes);
    setCopiado(false);
    const p = new URLSearchParams();
    (Object.keys(PARAMS) as (keyof EntradasAusencias)[]).forEach((k) => {
      if (siguientes[k] !== EJEMPLO[k]) p.set(PARAMS[k], String(siguientes[k]));
    });
    const qs = p.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `${window.location.pathname}?${qs}` : window.location.pathname
    );
  }

  async function copiarEnlace() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  const r = useMemo(() => calcularAusencias(valores), [valores]);

  const campoNumero = (
    clave: keyof EntradasAusencias,
    etiqueta: string,
    ayuda: string,
    sufijo: string,
    paso = 1
  ) => (
    <div>
      <label htmlFor={`aus-${clave}`} className="font-display text-base font-bold text-primary">
        {etiqueta}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <input
          id={`aus-${clave}`}
          type="number"
          inputMode="decimal"
          min={0}
          step={paso}
          value={valores[clave]}
          onChange={(e) => actualizar(clave, e.target.valueAsNumber)}
          className="min-h-11 w-32 rounded-xl border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 focus:border-primary focus:outline-none"
        />
        <span className="text-sm text-neutral-600">{sufijo}</span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{ayuda}</p>
    </div>
  );

  const campoPorcentaje = (
    clave: "pctAusencias" | "pctRecuperable",
    etiqueta: string,
    ayuda: string
  ) => (
    <div>
      <label htmlFor={`aus-${clave}`} className="font-display text-base font-bold text-primary">
        {etiqueta}
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <input
          id={`aus-${clave}`}
          type="range"
          min={0}
          max={100}
          step={1}
          value={valores[clave]}
          onChange={(e) => actualizar(clave, e.target.valueAsNumber)}
          className="min-h-11 w-48 accent-[#163300]"
        />
        <span className="flex items-center gap-1">
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            step={1}
            value={valores[clave]}
            aria-label={`${etiqueta} (número)`}
            onChange={(e) =>
              actualizar(clave, Math.min(100, Math.max(0, e.target.valueAsNumber || 0)))
            }
            className="min-h-11 w-20 rounded-xl border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 focus:border-primary focus:outline-none"
          />
          <span className="text-sm text-neutral-600">%</span>
        </span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{ayuda}</p>
    </div>
  );

  return (
    <div>
      <div className="space-y-6 rounded-3xl bg-fondo-suave p-5 ring-1 ring-neutral-100 sm:p-6">
        <p className="text-sm leading-relaxed text-neutral-700">
          Los valores de partida son un <strong>ejemplo editable</strong>, no una media del sector:
          pon los números de tu centro. Si no conoces tu % de ausencias, cuéntalo durante 4 semanas
          (huecos sin aviso ÷ citas agendadas) antes de decidir nada.
        </p>
        {campoNumero(
          "citasSemana",
          "1. Citas agendadas por semana (todo el centro)",
          "Todas las agendas juntas, en una semana normal.",
          "citas/semana"
        )}
        {campoPorcentaje(
          "pctAusencias",
          "2. % de citas que acaban en hueco sin aviso suficiente",
          "Solo ausencias que no pudiste rellenar: las cancelaciones con tiempo que reasignas no cuentan."
        )}
        {campoNumero(
          "precioSesion",
          "3. Ingreso medio por sesión o cita",
          "Lo que factura de media esa cita (sesión, consulta, bono prorrateado…).",
          "€ por cita"
        )}
        {campoPorcentaje(
          "pctRecuperable",
          "4. Supuesto tuyo: % de huecos que recuperarías con recordatorios",
          "Esto es una hipótesis tuya, no un dato nuestro: nadie puede garantizarte un porcentaje. Prueba con un supuesto prudente y mira si aun así compensa."
        )}
        {campoNumero(
          "costeMensual",
          "5. Coste mensual extra de recordatorios o software",
          "Lo que pagarías de más al mes (add-on de WhatsApp, mensajes, plan superior…). Si ya lo tienes incluido, pon 0.",
          "€/mes"
        )}
      </div>

      <section aria-label="Resultado de la calculadora de ausencias" className="mt-8">
        <h2 className="font-display text-2xl font-bold text-primary" aria-live="polite">
          Con tus números: {numero(r.huecosMes, 1)} huecos al mes ≈ {euros(r.perdidaMes)}/mes
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-neutral-700">
          {numero(valores.citasSemana)} citas/semana son unas {numero(r.citasMes)} citas al mes
          (52 semanas ÷ 12). Con un {numero(valores.pctAusencias)} % de ausencias sin rellenar quedan{" "}
          {numero(r.huecosMes, 1)} huecos mensuales; a {euros(valores.precioSesion)} por cita son{" "}
          <strong>{euros(r.perdidaMes)} al mes</strong> y <strong>{euros(r.perdidaAno)} al año</strong>{" "}
          de ingreso que no entra. Es ingreso bruto no facturado, no beneficio: no descuenta el coste
          del profesional ni otros gastos.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-5 ring-1 ring-neutral-100 shadow-[0_2px_16px_rgba(22,51,0,0.07)]">
            <h3 className="font-display font-bold text-neutral-900">Si recuperaras el {numero(valores.pctRecuperable)} % (tu supuesto)</h3>
            <p className="mt-2 font-display text-2xl font-bold text-primary">{euros(r.recuperableMes)}/mes</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              {numero(r.huecosMes * (valores.pctRecuperable / 100), 1)} sesiones al mes rellenadas o
              evitadas. Hipótesis tuya, no una promesa de ningún fabricante ni nuestra.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-5 ring-1 ring-neutral-100 shadow-[0_2px_16px_rgba(22,51,0,0.07)]">
            <h3 className="font-display font-bold text-neutral-900">Neto tras el coste extra</h3>
            <p className={`mt-2 font-display text-2xl font-bold ${r.netoMes >= 0 ? "text-primary" : "text-red-700"}`}>
              {r.netoMes >= 0 ? "+" : "−"}{euros(Math.abs(r.netoMes))}/mes
            </p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              {euros(r.recuperableMes)} recuperados − {euros(valores.costeMensual)} de coste ={" "}
              {euros(r.netoMes)} al mes ({euros(r.netoAno)} al año), siempre bajo tu supuesto del{" "}
              {numero(valores.pctRecuperable)} %.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-5 ring-1 ring-neutral-100 shadow-[0_2px_16px_rgba(22,51,0,0.07)]">
            <h3 className="font-display font-bold text-neutral-900">Para cubrir el coste basta…</h3>
            {r.sesionesParaCubrirCoste !== null && r.pctHuecosParaCubrirCoste !== null ? (
              <>
                <p className="mt-2 font-display text-2xl font-bold text-primary">
                  {numero(r.sesionesParaCubrirCoste)}{" "}
                  {r.sesionesParaCubrirCoste === 1 ? "sesión" : "sesiones"}/mes
                </p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                  Es el {numero(r.pctHuecosParaCubrirCoste, 1)} % de tus huecos actuales.
                  {r.pctHuecosParaCubrirCoste > 100
                    ? " Ojo: supera el 100 %, ni recuperando todos los huecos cubrirías ese coste solo con esto."
                    : " Si crees que los recordatorios pueden evitar al menos eso, el coste se paga solo; si no, no compensa por esta vía."}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Pon un precio por cita mayor que 0 para ver cuántas sesiones cubrirían el coste.
              </p>
            )}
          </article>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copiarEnlace}
            className="min-h-11 rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary hover:bg-fondo-suave"
          >
            Copiar enlace con mis números
          </button>
          <span aria-live="polite" className="text-sm text-neutral-600">
            {copiado
              ? "Enlace copiado: quien lo abra verá este mismo cálculo."
              : "Sin registro ni correo: la URL guarda tus números."}
          </span>
        </div>

        <p className="mt-6 max-w-3xl leading-relaxed text-neutral-700">
          ¿Quieres ver qué programas declaran recordatorios por WhatsApp y a qué coste? El{" "}
          <Link
            href="/recomendador?whatsapp=si"
            className="font-semibold text-primary-text underline"
          >
            recomendador en 5 preguntas
          </Link>{" "}
          filtra por WhatsApp imprescindible y enseña el texto exacto de cada fabricante (en varios es
          un add-on o un extra por mensaje, no va incluido). Y en la{" "}
          <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
            calculadora de coste real
          </Link>{" "}
          ves lo que pagaría tu equipo por cada programa.
        </p>
      </section>
    </div>
  );
}
