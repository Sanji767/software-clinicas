"use client";

import { useState } from "react";
import { costeEquipo, detalleCoste, esSi, precioFmt, type Herramienta } from "@/lib/herramientas";

interface Fila {
  etiqueta: string;
  va: string;
  vb: string;
  ganaA: boolean;
  ganaB: boolean;
}

function filasDe(a: Herramienta, b: Herramienta): Fila[] {
  const precio = (x: Herramienta, y: Herramienta) =>
    x.precio_desde !== null && y.precio_desde !== null && x.precio_desde < y.precio_desde;
  const si = (x: string, y: string) => esSi(x) && !esSi(y);
  return [
    { etiqueta: "Precio de entrada", va: precioFmt(a.precio_desde), vb: precioFmt(b.precio_desde), ganaA: precio(a, b), ganaB: precio(b, a) },
    ...[1, 3, 5, 10].map((n) => ({
      etiqueta: `Coste estimado · ${n} ${n === 1 ? "profesional" : "profesionales"} (tramo de plan)`,
      va: detalleCoste(a, n) ? `${precioFmt(costeEquipo(a, n))} · ${detalleCoste(a, n)?.plan}` : "Pedir presupuesto",
      vb: detalleCoste(b, n) ? `${precioFmt(costeEquipo(b, n))} · ${detalleCoste(b, n)?.plan}` : "Pedir presupuesto",
      ganaA: (costeEquipo(a, n) ?? Infinity) < (costeEquipo(b, n) ?? Infinity),
      ganaB: (costeEquipo(b, n) ?? Infinity) < (costeEquipo(a, n) ?? Infinity),
    })),
    { etiqueta: "Modelo de cobro", va: a.modelo_cobro, vb: b.modelo_cobro, ganaA: false, ganaB: false },
    { etiqueta: "Plan gratis", va: a.plan_gratis, vb: b.plan_gratis, ganaA: si(a.plan_gratis, b.plan_gratis), ganaB: si(b.plan_gratis, a.plan_gratis) },
    { etiqueta: "Prueba gratuita", va: a.prueba_gratis, vb: b.prueba_gratis, ganaA: false, ganaB: false },
    { etiqueta: "VeriFactu", va: a.verifactu, vb: b.verifactu, ganaA: si(a.verifactu, b.verifactu), ganaB: si(b.verifactu, a.verifactu) },
    { etiqueta: "TicketBAI", va: a.ticketbai, vb: b.ticketbai, ganaA: si(a.ticketbai, b.ticketbai), ganaB: si(b.ticketbai, a.ticketbai) },
    { etiqueta: "WhatsApp", va: a.whatsapp, vb: b.whatsapp, ganaA: si(a.whatsapp, b.whatsapp), ganaB: si(b.whatsapp, a.whatsapp) },
    { etiqueta: "Cita online", va: a.cita_online, vb: b.cita_online, ganaA: si(a.cita_online, b.cita_online), ganaB: si(b.cita_online, a.cita_online) },
    { etiqueta: "Historia clínica", va: a.historia_clinica, vb: b.historia_clinica, ganaA: si(a.historia_clinica, b.historia_clinica), ganaB: si(b.historia_clinica, a.historia_clinica) },
    { etiqueta: "Bonos", va: a.bonos, vb: b.bonos, ganaA: si(a.bonos, b.bonos), ganaB: si(b.bonos, a.bonos) },
    { etiqueta: "Multicentro", va: a.multicentro, vb: b.multicentro, ganaA: si(a.multicentro, b.multicentro), ganaB: si(b.multicentro, a.multicentro) },
    { etiqueta: "IA", va: a.ia, vb: b.ia, ganaA: si(a.ia, b.ia), ganaB: si(b.ia, a.ia) },
  ];
}

function Celda({ valor, gana }: { valor: string; gana: boolean }) {
  return (
    <td className="px-4 py-3.5">
      <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${gana ? "font-semibold text-primary-text" : "text-neutral-700"}`}>
        {valor || "—"}
        {gana && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">Ventaja</span>}
      </span>
    </td>
  );
}

export default function ComparativaVs({ a, b }: { a: Herramienta; b: Herramienta }) {
  const [soloDiferencias, setSoloDiferencias] = useState(true);
  const filas = filasDe(a, b).filter((f) => !soloDiferencias || f.va !== f.vb);
  return (
    <div>
      <label className="mb-4 flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-medium text-neutral-700">
        <input
          type="checkbox"
          checked={soloDiferencias}
          onChange={(e) => setSoloDiferencias(e.target.checked)}
          className="h-5 w-5 shrink-0 accent-[#163300]"
        />
        Mostrar solo diferencias
      </label>
      <div className="overflow-x-auto rounded-3xl bg-white p-2 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
        <table className="w-full min-w-[480px] text-left text-sm">
          <caption className="sr-only">
            Comparación entre {a.herramienta} y {b.herramienta}
            {soloDiferencias ? ", mostrando solo las diferencias" : ""}
          </caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 bg-white px-4 py-3 font-medium text-neutral-600">
                <span className="sr-only">Característica</span>
              </th>
              <th scope="col" className="px-4 py-3 font-display text-base font-bold text-primary">{a.herramienta}</th>
              <th scope="col" className="px-4 py-3 font-display text-base font-bold text-primary">{b.herramienta}</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((f, i) => (
              <tr key={f.etiqueta} className={i % 2 === 0 ? "bg-neutral-50/70" : ""}>
                <th scope="row" className={`sticky left-0 px-4 py-3.5 text-left font-medium text-neutral-600 ${i % 2 === 0 ? "bg-neutral-50" : "bg-white"}`}>{f.etiqueta}</th>
                <Celda valor={f.va} gana={f.ganaA} />
                <Celda valor={f.vb} gana={f.ganaB} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filas.length === 0 && (
        <p className="mt-3 text-sm text-neutral-600">Sin diferencias en los datos verificados: desactiva el filtro para ver la tabla completa.</p>
      )}
    </div>
  );
}
