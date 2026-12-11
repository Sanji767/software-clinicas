import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ListaComparativa from "@/components/ListaComparativa";
import Migas from "@/components/Migas";
import { jsonLdBreadcrumb } from "@/lib/seo";
import { AVISO_PRECIOS, herramientas, porSlug, precioFmt } from "@/lib/herramientas";

export function generateStaticParams() {
  return herramientas.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) return {};
  return {
    title: `Alternativas a ${h.herramienta} en España: opciones comparadas por precio`,
    description: `Alternativas a ${h.herramienta} para clínicas en España, ordenadas por precio verificado, con VeriFactu, WhatsApp y cita online.`,
    alternates: { canonical: `/alternativas/${h.slug}` },
    // Sin análisis editorial propio por programa, no se indexa (misma
    // política J38 que las comparativas X vs Y; re-auditoría 12 dic 2026).
    // La página sigue viva y enlazada desde la ficha para quien compara;
    // se reindexará cuando tenga criterio propio («cuándo cambiar, qué
    // pierdes, qué ganas») y no solo la lista ordenada por precio.
    robots: { index: false, follow: true },
  };
}

export default async function Alternativas({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) notFound();
  const alternativas = herramientas
    .filter((o) => o.slug !== h.slug && o.sector_principal === h.sector_principal)
    .sort((a, b) => (a.precio_desde ?? Infinity) - (b.precio_desde ?? Infinity));
  // Resto: solo multi-especialidad (cubren también este sector); nunca
  // rellenar con programas de sectores ajenos (dental, estética…).
  const resto = herramientas.filter(
    (o) => o.slug !== h.slug && o.sector_principal === "Multi-especialidad" && h.sector_principal !== "Multi-especialidad"
  );
  const lista = [...alternativas, ...resto].slice(0, 10);
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: h.herramienta, ruta: `/herramienta/${h.slug}` },
    { nombre: `Alternativas a ${h.herramienta}`, ruta: `/alternativas/${h.slug}` },
  ];
  return (
    <article>
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <Migas migas={migas} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Alternativas a {h.herramienta}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        {h.herramienta} cuesta {precioFmt(h.precio_desde)} ({h.modelo_cobro.toLowerCase()}). Si buscas otra
        opción para {h.sector_principal.toLowerCase()}, estas son las alternativas ordenadas por precio de
        entrada verificado: primero las de tu mismo sector y después las multi-especialidad que también
        lo cubren. Es una lista ordenada por precio, no un veredicto: compara cada una directamente con {h.herramienta}{" "}
        desde su ficha.
      </p>
      <div className="mt-6">
        <ListaComparativa lista={lista} />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {lista.slice(0, 6).map((o) => {
          const pair = [h.slug, o.slug].sort().join("-vs-");
          const ordered = herramientas.findIndex((x) => x.slug === h.slug) < herramientas.findIndex((x) => x.slug === o.slug)
            ? `${h.slug}-vs-${o.slug}`
            : `${o.slug}-vs-${h.slug}`;
          void pair;
          return (
            <Link
              key={o.slug}
              href={`/comparar/${ordered}`}
              className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary hover:border-primary"
            >
              {h.herramienta} vs {o.herramienta}
            </Link>
          );
        })}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
