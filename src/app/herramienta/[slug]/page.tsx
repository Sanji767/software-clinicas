import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AVISO_PRECIOS, costeEquipo, herramientas, porSlug, precioFmt } from "@/lib/herramientas";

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
  };
}

function Fila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-neutral-100 py-3">
      <span className="text-sm font-medium text-neutral-500">{etiqueta}</span>
      <span className="text-right text-sm font-medium text-neutral-900">{valor || "—"}</span>
    </div>
  );
}

export default async function FichaHerramienta({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) notFound();
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">{h.herramienta}</h1>
      <p className="mt-2 text-neutral-600">
        {h.sector_principal}
        {h.empresa ? ` · ${h.empresa}` : ""}
        {h.otros_sectores ? ` · También: ${h.otros_sectores}` : ""}
      </p>
      <div className="mt-6 rounded-xl border border-borde bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-neutral-500">Precio de entrada</p>
        <p className="mt-1 text-3xl font-bold text-neutral-900">{precioFmt(h.precio_desde)}</p>
        <p className="mt-2 text-sm text-neutral-600">{h.precio_texto}</p>
        <div className="mt-4 grid gap-2 text-sm text-neutral-700 sm:grid-cols-3">
          <p>1 profesional: <strong>{precioFmt(costeEquipo(h, 1))}</strong></p>
          <p>3 profesionales: <strong>{precioFmt(costeEquipo(h, 3))}</strong></p>
          <p>5 profesionales: <strong>{precioFmt(costeEquipo(h, 5))}</strong></p>
        </div>
        <p className="mt-2 text-xs text-neutral-500">Estimación según modelo de cobro ({h.modelo_cobro}).</p>
      </div>
      <div className="mt-6 rounded-xl border border-borde bg-white px-6 py-2 shadow-sm">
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
                <a
                  key={o.slug}
                  href={`/comparar/${ordered}`}
                  className="rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary hover:border-primary"
                >
                  vs {o.herramienta}
                </a>
              );
            })}
          <a
            href={`/alternativas/${h.slug}`}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-mid"
          >
            Ver alternativas
          </a>
        </div>
      </div>
      {h.notas && <p className="mt-6 text-sm leading-relaxed text-neutral-600">{h.notas}</p>}
      <p className="mt-6 text-xs leading-relaxed text-neutral-500">
        Fuente de esta ficha: {h.fuente_secundaria} ({h.fecha_fuente}). {AVISO_PRECIOS}
      </p>
    </article>
  );
}
