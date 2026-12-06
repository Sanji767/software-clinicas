import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, colorSector, costeEquipo, esSi, herramientas, insignias, mejorPara, porSlug, precioFmt } from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdFicha } from "@/lib/seo";

export function generateStaticParams() {
  return herramientas.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) return {};
  return {
    title: `${h.herramienta}: precio, funciones y opiniones para clínicas en España`,
    description: `Ficha independiente de ${h.herramienta}: ${h.precio_texto}. VeriFactu: ${h.verifactu}. WhatsApp: ${h.whatsapp}.`,
    alternates: { canonical: `/herramienta/${h.slug}` },
  };
}

function Fila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const positivo = esSi(valor);
  return (
    <div className="flex items-center justify-between gap-4 border-b border-neutral-100 py-3">
      <span className="text-sm font-medium text-neutral-500">{etiqueta}</span>
      <span className={`flex items-center gap-1.5 text-right text-sm font-medium ${positivo ? "text-primary-text" : "text-neutral-900"}`}>
        {positivo && (
          <svg viewBox="0 0 20 20" className="h-4 w-4 text-primary-mid" fill="currentColor" aria-hidden>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        )}
        {valor || "—"}
      </span>
    </div>
  );
}

export default async function FichaHerramienta({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) notFound();
  const color = colorSector(h.sector_principal);
  const aFavor: string[] = [];
  const aVigilar: string[] = [];
  if (h.precio_desde !== null) aFavor.push(`Precio público verificado: desde ${precioFmt(h.precio_desde)}`);
  else aVigilar.push("No publica su precio: hay que pedir presupuesto");
  if (esSi(h.plan_gratis)) aFavor.push(`Plan gratis: ${h.plan_gratis}`);
  if (esSi(h.verifactu)) aFavor.push("Declara compatibilidad con VeriFactu");
  else aVigilar.push(`VeriFactu: ${h.verifactu || "sin confirmar"}`);
  if (esSi(h.whatsapp)) aFavor.push("WhatsApp para pacientes");
  if (esSi(h.cita_online)) aFavor.push("Reserva de cita online");
  if (esSi(h.multicentro)) aFavor.push("Gestión multicentro");
  if (h.prueba_gratis && !h.prueba_gratis.toLowerCase().startsWith("no")) aFavor.push(`Prueba gratuita: ${h.prueba_gratis}`);
  if (h.modelo_cobro.toLowerCase().includes("profesional")) aVigilar.push("Cobra por profesional: el coste crece con tu equipo");
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: h.sector_principal, ruta: "/" },
    { nombre: h.herramienta, ruta: `/herramienta/${h.slug}` },
  ];
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdFicha(h)} />
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <Migas migas={migas} />
      <div className={`h-1.5 rounded-full ${color.barra}`} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900">{h.herramienta}</h1>
      <p className="mt-2 text-neutral-600">
        {h.sector_principal}
        {h.empresa ? ` · ${h.empresa}` : ""}
        {h.otros_sectores ? ` · También: ${h.otros_sectores}` : ""}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${color.chip}`}>Mejor para: {mejorPara(h)}</span>
        {insignias(h, herramientas).map((b) => (
          <span key={b} className="rounded-full border border-primary/25 bg-white px-2.5 py-0.5 text-xs font-medium text-primary-text">{b}</span>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-borde bg-white shadow-sm">
        <div className="bg-gradient-to-br from-primary to-primary-mid p-6 text-white">
          <p className="text-sm font-medium text-primary-light">Precio de entrada</p>
          <p className="mt-1 font-display text-4xl font-bold">{precioFmt(h.precio_desde)}</p>
          <p className="mt-2 text-sm text-white/90">{h.precio_texto}</p>
        </div>
        <div className="grid gap-2 p-6 text-sm text-neutral-700 sm:grid-cols-3">
          <div className="rounded-xl bg-fondo-suave px-4 py-3 text-center">
            <p className="text-xs uppercase tracking-wide text-neutral-500">1 profesional</p>
            <p className="font-display text-lg font-bold text-primary">{precioFmt(costeEquipo(h, 1))}</p>
          </div>
          <div className="rounded-xl bg-fondo-suave px-4 py-3 text-center">
            <p className="text-xs uppercase tracking-wide text-neutral-500">3 profesionales</p>
            <p className="font-display text-lg font-bold text-primary">{precioFmt(costeEquipo(h, 3))}</p>
          </div>
          <div className="rounded-xl bg-fondo-suave px-4 py-3 text-center">
            <p className="text-xs uppercase tracking-wide text-neutral-500">5 profesionales</p>
            <p className="font-display text-lg font-bold text-primary">{precioFmt(costeEquipo(h, 5))}</p>
          </div>
        </div>
        <p className="px-6 pb-5 text-xs text-neutral-500">Estimación según modelo de cobro ({h.modelo_cobro}).</p>
        <div className="px-6 pb-6">
          <a
            href={`/go/${h.slug}`}
            target="_blank"
            rel="noopener"
            className="inline-block rounded-full bg-acento px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Visitar la web oficial de {h.herramienta}
          </a>
          <p className="mt-2 text-[11px] text-neutral-400">
            Enlace directo a la web oficial, sin afiliación: no ganamos nada si contratas.
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <h2 className="font-display font-bold text-emerald-800">A favor, según su web oficial</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-neutral-700">
            {aFavor.map((x) => (
              <li key={x} className="flex gap-2"><span className="text-primary-mid">✓</span>{x}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
          <h2 className="font-display font-bold text-amber-800">A vigilar</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-neutral-700">
            {aVigilar.length ? aVigilar.map((x) => (
              <li key={x} className="flex gap-2"><span className="text-acento">!</span>{x}</li>
            )) : <li>Sin alertas en los datos verificados.</li>}
          </ul>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-borde bg-white px-6 py-2 shadow-sm">
        <Fila etiqueta="Plan gratis" valor={h.plan_gratis} />
        <Fila etiqueta="Prueba gratuita" valor={h.prueba_gratis} />
        <Fila etiqueta="VeriFactu" valor={h.verifactu} />
        <Fila etiqueta="TicketBAI" valor={h.ticketbai} />
        <Fila etiqueta="WhatsApp" valor={h.whatsapp} />
        <Fila etiqueta="Cita online" valor={h.cita_online} />
        <Fila etiqueta="Historia clínica" valor={h.historia_clinica} />
        <Fila etiqueta="Bonos" valor={h.bonos} />
        <Fila etiqueta="Multicentro" valor={h.multicentro} />
        <Fila etiqueta="IA" valor={h.ia} />
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold text-primary">Comparar {h.herramienta} con…</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {herramientas
            .filter((o) => o.slug !== h.slug && o.sector_principal === h.sector_principal)
            .slice(0, 6)
            .map((o) => {
              const ordered =
                herramientas.findIndex((x) => x.slug === h.slug) < herramientas.findIndex((x) => x.slug === o.slug)
                  ? `${h.slug}-vs-${o.slug}`
                  : `${o.slug}-vs-${h.slug}`;
              return (
                <Link
                  key={o.slug}
                  href={`/comparar/${ordered}`}
                  className="rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
                >
                  vs {o.herramienta}
                </Link>
              );
            })}
          <Link
            href={`/alternativas/${h.slug}`}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-mid"
          >
            Ver alternativas
          </Link>
        </div>
      </div>
      {h.notas && <p className="mt-6 text-sm leading-relaxed text-neutral-600">{h.notas}</p>}
      <p className="mt-6 text-xs leading-relaxed text-neutral-500">
        Fuente de esta ficha: {h.fuente_secundaria} ({h.fecha_fuente}). {AVISO_PRECIOS}
      </p>
    </article>
  );
}
