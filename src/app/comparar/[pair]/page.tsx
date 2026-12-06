import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AVISO_PRECIOS, costeEquipo, herramientas, porSlug, precioFmt, type Herramienta } from "@/lib/herramientas";

function parsePair(pair: string): [Herramienta, Herramienta] | null {
  const [a, b] = pair.split("-vs-");
  if (!a || !b) return null;
  const ha = porSlug(a);
  const hb = porSlug(b);
  return ha && hb ? [ha, hb] : null;
}

export function generateStaticParams() {
  const params: { pair: string }[] = [];
  for (let i = 0; i < herramientas.length; i++) {
    for (let j = i + 1; j < herramientas.length; j++) {
      params.push({ pair: `${herramientas[i].slug}-vs-${herramientas[j].slug}` });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }): Promise<Metadata> {
  const { pair } = await params;
  const parsed = parsePair(pair);
  if (!parsed) return {};
  const [a, b] = parsed;
  return {
    title: `${a.herramienta} vs ${b.herramienta}: precio y funciones comparadas`,
    description: `Comparación independiente ${a.herramienta} vs ${b.herramienta} para clínicas en España: coste por equipo, VeriFactu, WhatsApp y cita online.`,
  };
}

function Celda({ valor }: { valor: string }) {
  return <td className="px-4 py-3 text-neutral-700">{valor || "—"}</td>;
}

export default async function Comparar({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const parsed = parsePair(pair);
  if (!parsed) notFound();
  const [a, b] = parsed;
  const filas: [string, string, string][] = [
    ["Precio de entrada", precioFmt(a.precio_desde), precioFmt(b.precio_desde)],
    ["Coste estimado · 3 profesionales", precioFmt(costeEquipo(a, 3)), precioFmt(costeEquipo(b, 3))],
    ["Modelo de cobro", a.modelo_cobro, b.modelo_cobro],
    ["Plan gratis", a.plan_gratis, b.plan_gratis],
    ["Prueba gratuita", a.prueba_gratis, b.prueba_gratis],
    ["VeriFactu", a.verifactu, b.verifactu],
    ["TicketBAI", a.ticketbai, b.ticketbai],
    ["WhatsApp", a.whatsapp, b.whatsapp],
    ["Cita online", a.cita_online, b.cita_online],
    ["Historia clínica", a.historia_clinica, b.historia_clinica],
    ["Bonos", a.bonos, b.bonos],
    ["Multicentro", a.multicentro, b.multicentro],
    ["IA", a.ia, b.ia],
  ];
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        {a.herramienta} vs {b.herramienta}
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-600">
        Comparación independiente, sin que ningún fabricante pague por salir mejor. Revisa también las fichas
        completas de{" "}
        <Link href={`/herramienta/${a.slug}`} className="font-medium text-emerald-700 hover:underline">{a.herramienta}</Link>{" "}
        y{" "}
        <Link href={`/herramienta/${b.slug}`} className="font-medium text-emerald-700 hover:underline">{b.herramienta}</Link>.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-neutral-50">
            <tr>
              <th className="px-4 py-3 font-medium text-neutral-500"></th>
              <th className="px-4 py-3 font-semibold text-neutral-900">{a.herramienta}</th>
              <th className="px-4 py-3 font-semibold text-neutral-900">{b.herramienta}</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(([etiqueta, va, vb]) => (
              <tr key={etiqueta} className="border-t border-neutral-100">
                <td className="px-4 py-3 font-medium text-neutral-500">{etiqueta}</td>
                <Celda valor={va} />
                <Celda valor={vb} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
