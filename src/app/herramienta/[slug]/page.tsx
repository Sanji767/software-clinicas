import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import SelloVerificacion from "@/components/SelloVerificacion";
import { AVISO_PRECIOS, colorSector, costeEquipo, detalleCoste, detalleSi, esSi, fechaFmt, herramientas, declaracionDe, historialDe, idealPara, insignias, mejorPara, porSlug, precioFmt, tieneFuncion } from "@/lib/herramientas";
import analisisPares from "@/data/analisis-pares.json";
import { jsonLdBreadcrumb, jsonLdFaq, jsonLdFicha } from "@/lib/seo";

const ANALISIS = analisisPares as Record<string, unknown>;
function tieneAnalisis(a: string, b: string) {
  return Boolean(ANALISIS[`${a}-vs-${b}`] || ANALISIS[`${b}-vs-${a}`]);
}

export function generateStaticParams() {
  return herramientas.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const h = porSlug(slug);
  if (!h) return {};
  return {
    title: `${h.herramienta}: precio y funciones verificadas para clínicas en España`,
    // Sin cifra de precio en la meta: caducaría en el buscador entre
    // re-verificaciones. La cifra vive en la ficha, con fecha y fuente.
    description:
      h.precio_desde !== null
        ? `Ficha independiente de ${h.herramienta} (${h.sector_principal}): precio de entrada y coste por equipo verificados en su web oficial, VeriFactu declarado, WhatsApp y cita online.`
        : `Ficha independiente de ${h.herramienta} (${h.sector_principal}): no publica su precio (pedir presupuesto). VeriFactu declarado, WhatsApp y cita online, verificados en su web oficial.`,
    alternates: { canonical: `/herramienta/${h.slug}` },
  };
}

function Fila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const positivo = tieneFuncion(valor);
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
  if (esSi(h.plan_gratis)) aFavor.push(detalleSi(h.plan_gratis) ? `Plan gratis: ${detalleSi(h.plan_gratis)}` : "Plan gratis");
  if (esSi(h.verifactu)) aFavor.push("Declara compatibilidad con VeriFactu");
  else aVigilar.push(`VeriFactu: ${h.verifactu || "sin confirmar"}`);
  if (tieneFuncion(h.whatsapp)) aFavor.push("WhatsApp para pacientes");
  if (tieneFuncion(h.cita_online)) aFavor.push("Reserva de cita online");
  if (tieneFuncion(h.multicentro)) aFavor.push("Gestión multicentro");
  if (tieneFuncion(h.prueba_gratis)) aFavor.push(`Prueba gratuita: ${h.prueba_gratis}`);
  if (h.modelo_cobro.toLowerCase().includes("profesional")) aVigilar.push("Cobra por profesional: el coste crece con tu equipo");
  // Miga de sector a su página de especialidad real; si el sector no
  // tiene página propia (dental, estética…), se omite la miga en vez de
  // enlazar el nombre del sector a la portada.
  const RUTA_SECTOR: Record<string, string> = {
    Fisioterapia: "/software-fisioterapia",
    "Multi-especialidad": "/software-clinicas",
    "Psicología": "/software-psicologia",
  };
  const rutaSector = RUTA_SECTOR[h.sector_principal];
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    ...(rutaSector ? [{ nombre: h.sector_principal, ruta: rutaSector }] : []),
    { nombre: h.herramienta, ruta: `/herramienta/${h.slug}` },
  ];
  const detalle3 = detalleCoste(h, 3);
  const faqs = [
    {
      q: `¿Cuánto cuesta ${h.herramienta}?`,
      a:
        h.precio_desde !== null
          ? `El precio de entrada verificado en su web oficial el ${h.fecha_fuente} es desde ${precioFmt(h.precio_desde)} (${h.modelo_cobro.toLowerCase()}). ${h.precio_texto}${detalle3 !== null ? ` Con 3 profesionales necesitarías el plan ${detalle3.plan} y el coste estimado sería ${precioFmt(detalle3.coste)} al mes (${detalle3.iva}, pago ${detalle3.pago}). ${detalle3.nota}.` : h.precio_desde !== null ? " Para un equipo de 3 profesionales no hay tramo publicado en su web oficial: hay que pedir presupuesto." : ""}`
          : `${h.herramienta} no publica su precio en su web oficial (verificado el ${h.fecha_fuente}): hay que pedir presupuesto o una demo. No mostramos estimaciones de terceros.`,
    },
    {
      q: `¿${h.herramienta} tiene plan gratuito o prueba?`,
      a: esSi(h.plan_gratis)
        ? `Sí${detalleSi(h.plan_gratis) ? `: ${detalleSi(h.plan_gratis)}` : ""}. Además, la prueba gratuita declarada es: ${h.prueba_gratis || "sin confirmar"}.`
        : `No tiene plan gratuito permanente según su web oficial. La prueba gratuita declarada es: ${h.prueba_gratis || "sin confirmar"}.`,
    },
    {
      q: `¿${h.herramienta} cumple VeriFactu?`,
      a: esSi(h.verifactu)
        ? declaracionDe(h.slug).estado === "publicada"
          ? `Su web oficial declara compatibilidad con VeriFactu y publica su declaración responsable (comprobado el ${declaracionDe(h.slug).fecha_comprobacion}${declaracionDe(h.slug).version ? `, versión ${declaracionDe(h.slug).version}` : ""}): es el documento que acredita el cumplimiento, enlazado en esta ficha. La obligación para los usuarios llega antes del 6 de octubre de 2028.`
          : `Su web oficial declara compatibilidad con VeriFactu (verificado el ${h.fecha_fuente}), pero no localizamos su declaración responsable publicada en ella (comprobado el ${declaracionDe(h.slug).fecha_comprobacion}). Es el documento que acredita el cumplimiento: pídela por escrito antes de contratar. La obligación para los usuarios llega antes del 6 de octubre de 2028.`
        : `Según su web oficial verificada el ${h.fecha_fuente}: ${h.verifactu || "no consta"}. Si facturas con el programa, pregúntalo por escrito antes de contratar; la obligación para los usuarios llega antes del 6 de octubre de 2028.`,
    },
    {
      q: `¿Para quién es ${h.herramienta}?`,
      a: `Su sector principal es ${h.sector_principal.toLowerCase()}${h.otros_sectores ? `, y también cubre ${h.otros_sectores.toLowerCase()}` : ""}. Cobra ${h.modelo_cobro.toLowerCase()}, así que encaja mejor si ese modelo se adapta al tamaño de tu equipo. Compara el coste con 1, 3, 5 y 10 profesionales en la calculadora antes de decidir.`,
    },
  ];
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdFicha(h)} />
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <JsonLd datos={jsonLdFaq(faqs)} />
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
      <section className="mt-5 rounded-3xl bg-fondo-suave p-5 sm:p-6" aria-label="Veredicto rápido">
        <h2 className="font-display text-lg font-bold text-primary">Veredicto rápido</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <p className="text-sm leading-relaxed text-neutral-700">
            <span className="font-semibold text-neutral-900">Para quién sí: </span>
            {idealPara(h)}.
          </p>
          <p className="text-sm leading-relaxed text-neutral-700">
            <span className="font-semibold text-neutral-900">Para quién no: </span>
            {aVigilar.length ? aVigilar.join("; ") + "." : "sin alertas en los datos verificados; compara el coste con tu equipo antes de decidir."}
          </p>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          <div className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-neutral-100">
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Entrada</dt>
            <dd className="font-display font-bold text-primary">{precioFmt(h.precio_desde)}</dd>
          </div>
          <div className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-neutral-100">
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Con 3 profesionales</dt>
            <dd className="font-display font-bold text-primary">
              {detalle3 ? `${precioFmt(detalle3.coste)} · ${detalle3.plan}` : "Pedir presupuesto"}
            </dd>
          </div>
          <div className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-neutral-100">
            <dt className="text-xs uppercase tracking-wide text-neutral-500">VeriFactu declarado</dt>
            <dd className="font-medium text-neutral-800">{h.verifactu || "No publicado"}</dd>
          </div>
          <div className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-neutral-100">
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Gratis / prueba</dt>
            <dd className="font-medium text-neutral-800">
              {esSi(h.plan_gratis) ? h.plan_gratis : h.prueba_gratis || "No publicado"}
            </dd>
          </div>
        </dl>
        <a
          href={`/go/${h.slug}`}
          target="_blank"
          rel="noopener"
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-mid"
        >
          Visitar la web oficial de {h.herramienta}
        </a>
        <p className="mt-2 text-xs text-neutral-500">
          Enlace directo a la web oficial, sin afiliación. Datos verificados el {h.fecha_fuente}; en la
          sección VeriFactu de esta ficha consta si su declaración responsable está publicada.
        </p>
      </section>
      <div className="mt-6 overflow-hidden rounded-2xl border border-borde bg-white shadow-sm">
        <div className="bg-gradient-to-br from-primary to-primary-mid p-6 text-white">
          <p className="text-sm font-medium text-primary-light">Precio de entrada</p>
          <p className="mt-1 font-display text-4xl font-bold">{precioFmt(h.precio_desde)}</p>
          <p className="mt-2 text-sm text-white/90">{h.precio_texto}</p>
          <div className="mt-3"><SelloVerificacion fecha={h.fecha_fuente} variante="claro" /></div>
        </div>
        <div className="grid grid-cols-2 gap-2 p-6 text-sm text-neutral-700 sm:grid-cols-4">
          {[1, 3, 5, 10].map((n) => (
            <div key={n} className="rounded-xl bg-fondo-suave px-4 py-3 text-center">
              <p className="text-xs uppercase tracking-wide text-neutral-500">{n} {n === 1 ? "profesional" : "profesionales"}</p>
              <p className="font-display text-lg font-bold text-primary">{costeEquipo(h, n) !== null ? precioFmt(costeEquipo(h, n)) : "Pedir presupuesto"}</p>
              {detalleCoste(h, n) && <p className="text-xs text-neutral-500">Plan {detalleCoste(h, n)?.plan}</p>}
            </div>
          ))}
        </div>
        <p className="px-6 pb-5 text-xs text-neutral-500">
          Estimación por tramo de plan verificado en la web oficial el {h.fecha_fuente}
          {h.planes_coste ? ` (${h.planes_coste.iva}, pago ${h.planes_coste.pago}). ${h.planes_coste.nota}.` : ": precio no publicado, hay que pedir presupuesto."}{" "}
          <a href="/metodologia" className="font-medium text-primary hover:underline">Cómo calculamos</a>
        </p>
        <div className="px-6 pb-6">
          <a
            href={`/go/${h.slug}`}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center rounded-full bg-acento px-6 py-2.5 text-sm font-semibold text-primary transition hover:brightness-110"
          >
            Visitar la web oficial de {h.herramienta}
          </a>
          <p className="mt-2 text-xs text-neutral-500">
            Enlace directo a la web oficial, sin afiliación: no ganamos nada si contratas.
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <h2 className="font-display font-bold text-emerald-800">A favor, según su web oficial</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-neutral-700">
            {aFavor.map((x) => (
              <li key={x} className="flex gap-2"><span className="text-primary-mid" aria-hidden>✓</span>{x}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
          <h2 className="font-display font-bold text-amber-800">A vigilar</h2>
          <ul className="mt-2 space-y-1.5 text-sm text-neutral-700">
            {aVigilar.length ? aVigilar.map((x) => (
              <li key={x} className="flex gap-2"><span className="font-bold text-amber-700" aria-hidden>!</span>{x}</li>
            )) : <li>Sin alertas en los datos verificados.</li>}
          </ul>
        </div>
      </div>
      <div className="mt-6 rounded-3xl bg-white px-6 py-3 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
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
      <section className="mt-8 rounded-3xl bg-white px-6 py-5 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
        <h2 className="text-xl font-bold text-primary">VeriFactu: declaración responsable</h2>
        {(() => {
          const d = declaracionDe(h.slug);
          if (d.estado === "publicada") {
            return (
              <>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  <strong className="text-neutral-900">Publicada en su web oficial</strong> (comprobado el{" "}
                  {fechaFmt(d.fecha_comprobacion)}
                  {d.version ? `, versión ${d.version}` : ""}
                  {d.fecha_declaracion ? `, suscrita el ${fechaFmt(d.fecha_declaracion)}` : ""}). Es el documento
                  que acredita el cumplimiento del Reglamento VeriFactu (Real Decreto 1007/2023); no existe
                  «homologación» de la Agencia Tributaria.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{d.nota}</p>
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener"
                  className="mt-3 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-mid"
                >
                  Leer su declaración responsable oficial
                </a>
              </>
            );
          }
          if (d.estado === "no_localizada") {
            return (
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                <strong className="text-neutral-900">No localizada en su web oficial</strong> (comprobado el{" "}
                {fechaFmt(d.fecha_comprobacion)}). {h.herramienta} declara compatibilidad con VeriFactu, pero no
                encontramos publicada la declaración responsable que acredita el cumplimiento del Reglamento
                (Real Decreto 1007/2023). Puede existir dentro del programa o facilitarla a petición: pídela por
                escrito antes de contratar.
              </p>
            );
          }
          return (
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              Su web oficial no declara compatibilidad con VeriFactu en las páginas verificadas (comprobado el{" "}
              {fechaFmt(d.fecha_comprobacion)}), así que no hay declaración responsable que localizar. Si
              facturas con el programa, pregúntalo por escrito antes de contratar.
            </p>
          );
        })()}
      </section>
      <section className="mt-8 rounded-3xl bg-white px-6 py-5 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
        <h2 className="text-xl font-bold text-primary">Empresa e historial de precio</h2>
        <p className="mt-3 text-sm text-neutral-500">Empresa titular</p>
        <p className="font-display text-lg font-bold text-neutral-900">
          {h.empresa || "No publicado en su web oficial"}
        </p>
        {h.empresa_fuente ? (
          <p className="mt-1 text-xs text-neutral-500">
            Según las páginas legales de su web oficial:{" "}
            <a href={h.empresa_fuente} target="_blank" rel="noopener" className="font-medium text-primary-text underline">
              fuente oficial
            </a>
            .
          </p>
        ) : h.empresa ? (
          <p className="mt-1 text-xs text-neutral-500">Titular recopilado de su web oficial.</p>
        ) : (
          <p className="mt-1 text-xs text-neutral-500">
            Su web oficial no identifica una razón social en sus páginas legales; no mostramos datos de directorios de terceros.
          </p>
        )}
        <h3 className="mt-5 font-display font-bold text-neutral-900">Historial de precio de entrada</h3>
        <ol className="mt-2">
          {historialDe(h.slug).map((e) => (
            <li key={e.fecha} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-neutral-100 py-2.5 last:border-b-0">
              <span className="text-sm text-neutral-600">
                <time dateTime={e.fecha} className="font-medium text-neutral-900">{fechaFmt(e.fecha)}</time>
                {" — "}{e.nota}
              </span>
              <span className="font-display text-sm font-bold text-primary">{precioFmt(e.precio_desde)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          Solo observaciones propias en la web oficial, sin IVA. Re-verificamos los precios cada mes y anotamos aquí cualquier cambio.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold text-primary">Preguntas frecuentes sobre {h.herramienta}</h2>
        <div className="space-y-2">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-borde bg-white px-5 py-4 shadow-sm">
              <summary className="-my-2.5 cursor-pointer py-2.5 font-display font-bold text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="mt-8">
        <h2 className="text-xl font-bold text-primary">Comparar {h.herramienta} con…</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {herramientas
            .filter(
              (o) =>
                o.slug !== h.slug &&
                (o.sector_principal === h.sector_principal || tieneAnalisis(h.slug, o.slug))
            )
            // Primero los pares con análisis propio (indexables, aunque
            // crucen sector): ninguna comparativa del sitemap huérfana.
            .sort((x, y) => Number(tieneAnalisis(h.slug, y.slug)) - Number(tieneAnalisis(h.slug, x.slug)))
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
                  className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
                >
                  vs {o.herramienta}
                </Link>
              );
            })}
          <Link
            href={`/alternativas/${h.slug}`}
            className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-mid"
          >
            Ver alternativas
          </Link>
        </div>
        <nav aria-label="Sigue comparando" className="mt-4 flex flex-wrap gap-2">
          {rutaSector && (
            <Link
              href={rutaSector}
              className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
            >
              Comparativa de {h.sector_principal.toLowerCase()}
            </Link>
          )}
          <Link
            href="/calculadora-precio"
            className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
          >
            Coste con tu equipo en la calculadora
          </Link>
          <Link
            href="/verifactu-clinicas"
            className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
          >
            Programas que declaran VeriFactu
          </Link>
          <Link
            href="/metodologia"
            className="inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-4 py-2 text-sm font-medium text-primary transition hover:border-primary"
          >
            Cómo verificamos estos datos
          </Link>
        </nav>
      </div>
      {h.notas && <p className="mt-6 text-sm leading-relaxed text-neutral-600">{h.notas}</p>}
      <p className="mt-6 text-xs leading-relaxed text-neutral-500">
        Fuente de esta ficha: {h.fuente_secundaria} ({h.fecha_fuente}). {AVISO_PRECIOS}
      </p>
    </article>
  );
}
