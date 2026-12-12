import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import alternativasData from "@/data/alternativas.json";
import JsonLd from "@/components/JsonLd";
import ListaComparativa from "@/components/ListaComparativa";
import Migas from "@/components/Migas";
import { jsonLdBreadcrumb } from "@/lib/seo";
import { AVISO_PRECIOS, costeEquipo, detalleCoste, herramientas, porSlug, precioFmt } from "@/lib/herramientas";

type AnalisisAlternativas = {
  motivo: string;
  criterio: string;
  veredicto: string;
  alternativas: { slug: string; nota: string }[];
  checklist: string[];
};

const ANALISIS = alternativasData as Record<string, AnalisisAlternativas>;

export function generateStaticParams() {
  return herramientas.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) return {};
  const analisis = ANALISIS[h.slug];
  return {
    title: `Alternativas a ${h.herramienta} en España: opciones comparadas por precio`,
    description: `Alternativas a ${h.herramienta} para clínicas en España, ordenadas por precio verificado, con VeriFactu, WhatsApp y cita online.`,
    alternates: { canonical: `/alternativas/${h.slug}` },
    // Solo se indexan las reconstruidas con análisis propio (motivo del
    // cambio evidenciado, criterio declarado, coste por equipo y checklist
    // de migración; estándares editoriales 12 dic 2026). El resto sigue
    // noindex,follow hasta tener ese análisis (política J38).
    ...(analisis ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function Alternativas({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) notFound();
  const analisis = ANALISIS[h.slug];
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: h.herramienta, ruta: `/herramienta/${h.slug}` },
    { nombre: `Alternativas a ${h.herramienta}`, ruta: `/alternativas/${h.slug}` },
  ];

  if (analisis) {
    const lista = analisis.alternativas
      .map((alt) => ({ alt, o: porSlug(alt.slug) }))
      .filter((x): x is { alt: { slug: string; nota: string }; o: NonNullable<ReturnType<typeof porSlug>> } => Boolean(x.o));
    return (
      <article>
        <JsonLd datos={jsonLdBreadcrumb(migas)} />
        <Migas migas={migas} />
        <h1 className="text-3xl font-bold tracking-tight text-primary">Alternativas a {h.herramienta}</h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">{analisis.motivo}</p>
        <p className="mt-5 rounded-2xl bg-primary px-5 py-4 font-medium leading-relaxed text-white">
          <span className="font-display font-bold">Veredicto: </span>
          {analisis.veredicto}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600">
          <span className="font-semibold text-neutral-900">Criterio de orden: </span>
          {analisis.criterio} {h.herramienta} cuesta {precioFmt(h.precio_desde)} de entrada (
          {h.modelo_cobro.toLowerCase()})
          {detalleCoste(h, 3)
            ? ` y estima ${precioFmt(costeEquipo(h, 3))} con 3 profesionales (plan ${detalleCoste(h, 3)?.plan})`
            : ""}
          .
        </p>
        <div className="mt-6 space-y-4">
          {lista.map(({ alt, o }, i) => {
            const ordered =
              herramientas.findIndex((x) => x.slug === h.slug) < herramientas.findIndex((x) => x.slug === o.slug)
                ? `${h.slug}-vs-${o.slug}`
                : `${o.slug}-vs-${h.slug}`;
            return (
              <section key={o.slug} className="rounded-3xl bg-white p-5 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100 sm:p-6">
                <h2 className="font-display text-lg font-bold text-primary">
                  {i + 1}. {o.herramienta}
                </h2>
                <p className="mt-1 text-sm font-medium text-neutral-700">
                  Entrada {precioFmt(o.precio_desde)}
                  {[1, 3, 5, 10].map((n) => (
                    <span key={n}>
                      {" · "}
                      {n} prof.: {costeEquipo(o, n) !== null ? precioFmt(costeEquipo(o, n)) : "pedir presupuesto"}
                      {detalleCoste(o, n) ? ` (${detalleCoste(o, n)?.plan})` : ""}
                    </span>
                  ))}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{alt.nota}</p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Plan gratis: {o.plan_gratis}. Prueba: {o.prueba_gratis}. VeriFactu declarado: {o.verifactu}.
                  TicketBAI: {o.ticketbai}.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/herramienta/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-mid">
                    Ver ficha de {o.herramienta}
                  </Link>
                  <Link href={`/comparar/${ordered}`} className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary hover:border-primary">
                    {h.herramienta} vs {o.herramienta}
                  </Link>
                  <a href={`/go/${o.slug}`} target="_blank" rel="noopener" aria-label={`Visitar la web oficial de ${o.herramienta} (enlace directo, sin afiliación)`} className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary">
                    Web oficial ↗
                  </a>
                </div>
              </section>
            );
          })}
        </div>
        <section className="mt-8 rounded-3xl bg-fondo-suave p-6" aria-label="Checklist de migración">
          <h2 className="font-display text-lg font-bold text-primary">Checklist de migración desde {h.herramienta}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-neutral-700">
            {analisis.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
        <p className="mt-6 text-xs leading-relaxed text-neutral-500">
          Fuentes: webs oficiales de cada fabricante, verificadas el 12 de diciembre de 2026 (detalle y fecha en
          cada ficha). Enlaces «Web oficial» directos, sin afiliación: no ganamos nada si contratas. VeriFactu:
          recogemos lo que cada fabricante declara; lo que acredita el cumplimiento es su declaración responsable.
          La obligación para los usuarios llega antes del 6 de octubre de 2028.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
      </article>
    );
  }

  const alternativas = herramientas
    .filter((o) => o.slug !== h.slug && o.sector_principal === h.sector_principal)
    .sort((a, b) => (a.precio_desde ?? Infinity) - (b.precio_desde ?? Infinity));
  // Resto: solo multi-especialidad (cubren también este sector); nunca
  // rellenar con programas de sectores ajenos (dental, estética…).
  const resto = herramientas.filter(
    (o) => o.slug !== h.slug && o.sector_principal === "Multi-especialidad" && h.sector_principal !== "Multi-especialidad"
  );
  const lista = [...alternativas, ...resto].slice(0, 10);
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
          const ordered = herramientas.findIndex((x) => x.slug === h.slug) < herramientas.findIndex((x) => x.slug === o.slug)
            ? `${h.slug}-vs-${o.slug}`
            : `${o.slug}-vs-${h.slug}`;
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
