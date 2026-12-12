import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import analisisPares from "@/data/analisis-pares.json";
import ComparativaVs from "@/components/ComparativaVs";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, FECHA_VERIFICACION_TEXTO, herramientas, porSlug, precioFmt, type Herramienta } from "@/lib/herramientas";
import { jsonLdBreadcrumb } from "@/lib/seo";

function parsePair(pair: string): [Herramienta, Herramienta] | null {
  const [a, b] = pair.split("-vs-");
  if (!a || !b) return null;
  const ha = porSlug(a);
  const hb = porSlug(b);
  return ha && hb ? [ha, hb] : null;
}

/** Política de indexación (J38): solo pares del mismo sector principal,
 *  más cualquier par con análisis editorial propio ya redactado. */
function tieneAnalisis(a: Herramienta, b: Herramienta): boolean {
  const map = analisisPares as Record<string, unknown>;
  return Boolean(map[`${a.slug}-vs-${b.slug}`] ?? map[`${b.slug}-vs-${a.slug}`]);
}

export function generateStaticParams() {
  const params: { pair: string }[] = [];
  for (let i = 0; i < herramientas.length; i++) {
    for (let j = i + 1; j < herramientas.length; j++) {
      const a = herramientas[i];
      const b = herramientas[j];
      if (a.sector_principal === b.sector_principal || tieneAnalisis(a, b)) {
        params.push({ pair: `${a.slug}-vs-${b.slug}` });
      }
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
    // Sin análisis editorial propio, la comparativa no se indexa (J38).
    ...(tieneAnalisis(a, b) ? {} : { robots: { index: false, follow: true } }),
  };
}

function Cabecera({ h }: { h: Herramienta }) {
  return (
    <div className="rounded-2xl border border-borde bg-white p-4 text-center shadow-sm sm:p-5">
      <h2 className="font-display text-base font-bold text-primary sm:text-xl">{h.herramienta}</h2>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-neutral-500 sm:text-xs">{h.sector_principal}</p>
      <p className="mt-3 font-display text-lg font-bold text-neutral-900 sm:text-2xl">{precioFmt(h.precio_desde)}</p>
      <p className="text-[11px] text-neutral-500 sm:text-xs">{h.modelo_cobro}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-mid sm:px-5">
          Ver ficha
        </Link>
        <a href={`/go/${h.slug}`} target="_blank" rel="noopener" aria-label={`Visitar la web oficial de ${h.herramienta} (enlace directo, sin afiliación)`} className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary sm:px-5">
          Web oficial ↗
        </a>
      </div>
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
  type Analisis = { resumen: string; ganaA: string; ganaB: string; veredicto: string };
  const analisisMap = analisisPares as Record<string, Analisis>;
  const analisisDirecto = analisisMap[`${a.slug}-vs-${b.slug}`];
  const analisisInverso = analisisMap[`${b.slug}-vs-${a.slug}`];
  const analisis: Analisis | undefined = analisisDirecto
    ? analisisDirecto
    : analisisInverso
      ? { resumen: analisisInverso.resumen, ganaA: analisisInverso.ganaB, ganaB: analisisInverso.ganaA, veredicto: analisisInverso.veredicto }
      : undefined;
  return (
    <article>
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <Migas migas={migas} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        {a.herramienta} vs {b.herramienta}: ¿cuál encaja con tu clínica?
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Comparación independiente con precios verificados en la web oficial de cada fabricante el{" "}
        {FECHA_VERIFICACION_TEXTO}. Ningún fabricante paga por salir mejor en esta página.
      </p>
      {analisis && (
        <p className="mt-5 rounded-2xl bg-primary px-5 py-4 font-medium leading-relaxed text-white">
          <span className="font-display font-bold">Veredicto: </span>
          {analisis.veredicto}
        </p>
      )}
      <div className="relative mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        <Cabecera h={a} />
        <Cabecera h={b} />
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-white shadow">
          VS
        </div>
      </div>
      {analisis && (
        <section className="mt-6 rounded-3xl bg-fondo-suave p-6" aria-label="Nuestro análisis">
          <h2 className="font-display text-lg font-bold text-primary">Nuestro análisis</h2>
          <p className="mt-2 leading-relaxed text-neutral-700">{analisis.resumen}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 ring-1 ring-neutral-100">
              <p className="font-display font-bold text-neutral-900">Cuándo gana {a.herramienta}</p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{analisis.ganaA}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 ring-1 ring-neutral-100">
              <p className="font-display font-bold text-neutral-900">Cuándo gana {b.herramienta}</p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{analisis.ganaB}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600">
            VeriFactu: recogemos lo que cada fabricante declara en su web oficial; lo que acredita el
            cumplimiento es su declaración responsable, así que pídela antes de contratar. La obligación
            para los usuarios llega antes del 6 de octubre de 2028.
          </p>
        </section>
      )}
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
                <Link key={o.slug} href={`/comparar/${ordered}`} className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary hover:border-primary">
                  {a.herramienta} vs {o.herramienta}
                </Link>
              );
            })}
          </div>
        </div>
      )}
      <p className="mt-6 text-xs leading-relaxed text-neutral-500">
        Fuentes: {a.herramienta} — {a.fuente_secundaria} (verificado el {a.fecha_fuente}); {b.herramienta} —{" "}
        {b.fuente_secundaria} (verificado el {b.fecha_fuente}). Enlaces «Web oficial» directos, sin afiliación:
        no ganamos nada si contratas.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
