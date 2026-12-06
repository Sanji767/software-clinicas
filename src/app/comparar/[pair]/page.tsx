import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ComparativaVs from "@/components/ComparativaVs";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, herramientas, porSlug, precioFmt, type Herramienta } from "@/lib/herramientas";
import { jsonLdBreadcrumb } from "@/lib/seo";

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
    alternates: { canonical: `/comparar/${pair}` },
  };
}

function Cabecera({ h }: { h: Herramienta }) {
  return (
    <div className="rounded-2xl border border-borde bg-white p-4 text-center shadow-sm sm:p-5">
      <h2 className="font-display text-base font-bold text-primary sm:text-xl">{h.herramienta}</h2>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-neutral-500 sm:text-xs">{h.sector_principal}</p>
      <p className="mt-3 font-display text-lg font-bold text-neutral-900 sm:text-2xl">{precioFmt(h.precio_desde)}</p>
      <p className="text-[11px] text-neutral-500 sm:text-xs">{h.modelo_cobro}</p>
      <Link href={`/herramienta/${h.slug}`} className="mt-4 inline-block rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-mid sm:px-5">
        Ver ficha
      </Link>
    </div>
  );
}

export default async function Comparar({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const parsed = parsePair(pair);
  if (!parsed) notFound();
  const [a, b] = parsed;
  const relacionadas = herramientas
    .filter((o) => o.slug !== a.slug && o.slug !== b.slug && o.sector_principal === a.sector_principal)
    .slice(0, 4);
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: "Comparaciones", ruta: "/software-fisioterapia" },
    { nombre: `${a.herramienta} vs ${b.herramienta}`, ruta: `/comparar/${pair}` },
  ];
  return (
    <article>
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <Migas migas={migas} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        {a.herramienta} vs {b.herramienta}: ¿cuál encaja con tu clínica?
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Comparación independiente con precios verificados en la web oficial de cada fabricante el 6 de
        diciembre de 2026. Ningún fabricante paga por salir mejor en esta página.
      </p>
      <div className="relative mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        <Cabecera h={a} />
        <Cabecera h={b} />
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-white shadow">
          VS
        </div>
      </div>
      <div className="mt-6">
        <ComparativaVs a={a} b={b} />
      </div>
      {relacionadas.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-primary">Comparaciones relacionadas</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {relacionadas.map((o) => {
              const ordered =
                herramientas.findIndex((x) => x.slug === a.slug) < herramientas.findIndex((x) => x.slug === o.slug)
                  ? `${a.slug}-vs-${o.slug}`
                  : `${o.slug}-vs-${a.slug}`;
              return (
                <Link key={o.slug} href={`/comparar/${ordered}`} className="rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary hover:border-primary">
                  {a.herramienta} vs {o.herramienta}
                </Link>
              );
            })}
          </div>
        </div>
      )}
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
