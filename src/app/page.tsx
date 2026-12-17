import type { Metadata } from "next";
import Link from "next/link";
import logos from "@/data/logos.json";
import JsonLd from "@/components/JsonLd";
import ListaComparativa from "@/components/ListaComparativa";
import BuscadorHero from "@/components/BuscadorHero";
import SelloVerificacion from "@/components/SelloVerificacion";
import Podio from "@/components/Podio";
import Posicionamiento from "@/components/Posicionamiento";
import { AVISO_PRECIOS, colorSector, compararPrecioEntrada, esSi, FECHA_VERIFICACION_TEXTO, herramientas, porSector, precioEntradaSinIva, precioFmt } from "@/lib/herramientas";
import { jsonLdFaq, jsonLdItemList, jsonLdWebsite } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute:
      "Software para clínicas en España: comparador independiente con precios verificados",
  },
  description:
    "Compara 28 programas para clínicas y fisioterapia en España: precios verificados en la web oficial de cada fabricante, calculadora de coste por equipo y VeriFactu declarado. Sin posiciones pagadas.",
  alternates: { canonical: "/" },
};

const ESPECIALIDADES = [
  { nombre: "Fisioterapia", href: "/software-fisioterapia", sector: "Fisioterapia", desc: "Agenda, bonos e historia clínica para fisios" },
  { nombre: "Clínicas multi-especialidad", href: "/software-clinicas", sector: "Multi-especialidad", desc: "Fisio, psicología, nutrición y más en un solo programa" },
  { nombre: "Psicología", href: "/software-psicologia", sector: "Psicología", desc: "Consultas y centros de psicología" },
  { nombre: "Nutrición", href: "/software-nutricion", sector: "Nutrición", desc: "Dietistas y consultas de nutrición" },
  { nombre: "Podología", href: "/software-podologia", sector: "Podología", desc: "Clínicas y consultas de podología" },
  { nombre: "Fisioterapia gratis", href: "/software-fisioterapia-gratis", sector: "Fisioterapia", desc: "Planes gratuitos y pruebas sin tarjeta" },
];

const PASOS = [
  {
    titulo: "1. Compara por tu especialidad",
    texto: "Filtra por sector y funciones reales: VeriFactu, WhatsApp, cita online, bonos o multicentro. Todo verificado en la web oficial de cada fabricante.",
  },
  {
    titulo: "2. Calcula tu coste real",
    texto: "El precio de entrada engaña. Nuestra calculadora estima lo que pagarías con 1, 3, 5 o 10 profesionales según el modelo de cobro de cada programa.",
  },
  {
    titulo: "3. Enfrenta tus dos finalistas",
    texto: "Comparaciones por pares con las diferencias destacadas y análisis propio: precio, coste por equipo y funciones, sin que nadie pague por salir mejor.",
  },
];

const FAQ = [
  {
    q: "¿Cuánto cuesta un software de gestión para una clínica pequeña?",
    a: "Los precios de entrada verificados van desde 9,99 €/mes hasta más de 80 €/mes, pero el coste real depende del tramo de plan que necesite tu equipo, no de multiplicar el precio de entrada. Ejemplo verificado: Serenna cuesta 19 €/mes para 1 profesional y su plan Clínica (29 € con 2 incluidos, +4 € por fisio extra) sale a 33 €/mes con 3. Usa la calculadora para ver tu caso.",
  },
  {
    q: "¿Qué es VeriFactu y lo necesito?",
    a: "VeriFactu es el sistema de la Agencia Tributaria para que los programas de facturación generen registros verificables. Si tu clínica factura con software, el programa tendrá que adaptarse. El Real Decreto-ley 43/2026 (BOE del 25 de noviembre de 2026) fijó la obligación para los usuarios antes del 6 de octubre de 2028, sustituyendo las fechas de 2027; está pendiente de convalidación parlamentaria, así que confirma siempre la vigente en la Agencia Tributaria.",
  },
  {
    q: "¿Hay programas gratuitos para fisioterapia?",
    a: `Sí, pero pocos: Serenna tiene un plan gratuito de 10 reservas al mes y Qclinicas un plan Free permanente, según sus webs oficiales verificadas el ${FECHA_VERIFICACION_TEXTO}. Las pruebas gratuitas declaradas duran entre 7 y 30 días según el fabricante, y algunos solo ofrecen demo o no publican la duración: consta en cada ficha.`,
  },
  {
    q: "¿Por qué confiar en este comparador y no en el del fabricante?",
    a: "Porque no vendemos software ni aceptamos pago por posiciones. Cada precio se verificó en la web oficial del fabricante con fecha, y cuando un precio no es público lo decimos en lugar de inventarlo. Los comparadores de los fabricantes se ponen primeros a sí mismos.",
  },
];

export default function Home() {
  const fisio = porSector("Fisioterapia");
  const escalera = [...herramientas]
    .filter((h) => h.precio_desde !== null)
    .sort(compararPrecioEntrada)
    .slice(0, 8);
  const maxAnual = Math.max(...escalera.map((h) => (precioEntradaSinIva(h) ?? 0) * 12));
  const conPrecio = herramientas.filter((h) => h.precio_desde !== null).length;
  const conVerifactu = herramientas.filter((h) => esSi(h.verifactu)).length;
  const fisioTop = [...fisio]
    .filter((h) => h.precio_desde !== null)
    .sort(compararPrecioEntrada)
    .slice(0, 5);
  const paresDestacados: { a: (typeof fisioTop)[number]; b: (typeof fisioTop)[number]; ruta: string }[] = [];
  for (let i = 0; i < fisioTop.length && paresDestacados.length < 6; i++) {
    for (let j = i + 1; j < fisioTop.length && paresDestacados.length < 6; j++) {
      const a = fisioTop[i];
      const b = fisioTop[j];
      const ruta =
        herramientas.findIndex((x) => x.slug === a.slug) < herramientas.findIndex((x) => x.slug === b.slug)
          ? `${a.slug}-vs-${b.slug}`
          : `${b.slug}-vs-${a.slug}`;
      paresDestacados.push({ a, b, ruta });
    }
  }
  const CHIPS = [
    { nombre: "Fisioterapia", href: "/software-fisioterapia" },
    { nombre: "Clínicas", href: "/software-clinicas" },
    { nombre: "Psicología", href: "/software-psicologia" },
    { nombre: "Nutrición", href: "/software-nutricion" },
    { nombre: "Podología", href: "/software-podologia" },
    { nombre: "Plan gratis", href: "/software-fisioterapia-gratis" },
    { nombre: "VeriFactu", href: "/verifactu-clinicas" },
  ];
  const entradasBuscador = [
    ...herramientas.map((h) => ({
      nombre: h.herramienta,
      detalle: h.sector_principal,
      href: `/herramienta/${h.slug}`,
    })),
    ...ESPECIALIDADES.map((e) => ({ nombre: e.nombre, detalle: "Especialidad", href: e.href })),
    { nombre: "VeriFactu", detalle: "Facturación verificable", href: "/verifactu-clinicas" },
    { nombre: "Calculadora de coste real", detalle: "Por tamaño de equipo", href: "/calculadora-precio" },
    { nombre: "Recomendador en 5 preguntas", detalle: "Encuentra tu software", href: "/recomendador" },
  ];
  // Panel = top 3 de fisioterapia por precio de entrada sin IVA, derivado
  // de los datos (con «Fisio» ya dentro, Qclinicas encabeza); la nota es
  // editorial por programa, el orden y la cifra no se escriben a mano.
  const NOTAS_PANEL: Record<string, string> = {
    "qclinicas-cloud": "Plan Free permanente; cobra por profesional",
    tufisio: "WhatsApp y TicketBAI declarados",
    proodoos: "WhatsApp desde el plan Esencial (35 €)",
    serenna: "Plan gratis: 10 reservas/mes",
  };
  const panelPrecios = fisioTop
    .slice(0, 3)
    .map((h) => ({ h, nota: NOTAS_PANEL[h.slug] ?? h.modelo_cobro }));
  return (
    <div>
      <JsonLd datos={jsonLdWebsite()} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <JsonLd datos={jsonLdItemList("Programas de software para clínicas comparados", herramientas, "/")} />
      <section id="buscador" className="relative mb-12 rounded-[2rem] bg-gradient-to-br from-primary via-[#1e4d00] to-primary-mid px-5 py-8 text-white shadow-lg sm:px-8 sm:py-12">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)",
          }}
        />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-acento/25 blur-2xl" />
        </div>
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0">
            <p className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-light">
              Independiente · Sin posiciones pagadas
            </p>
            <h1 className="max-w-2xl text-[2rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Encuentra el software de tu clínica sin pagar de más
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">
              {herramientas.length} programas comparados con precios verificados en la web oficial de cada
              fabricante el {FECHA_VERIFICACION_TEXTO}, coste por tamaño de equipo y VeriFactu según lo que
              declara cada fabricante.
            </p>
            <div className="mt-6 max-w-xl">
              <BuscadorHero entradas={entradasBuscador} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
                >
                  {c.nombre}
                </Link>
              ))}
            </div>
            <div className="mt-7 grid max-w-xl grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/10 px-2 py-3">
                <p className="font-display text-2xl font-bold">{herramientas.length}</p>
                <p className="text-[11px] uppercase tracking-wide text-primary-light">programas comparados</p>
              </div>
              <div className="rounded-2xl bg-white/10 px-2 py-3">
                <p className="font-display text-2xl font-bold">{conPrecio}</p>
                <p className="text-[11px] uppercase tracking-wide text-primary-light">precios públicos verificados</p>
              </div>
              <div className="rounded-2xl bg-white/10 px-2 py-3">
                <p className="font-display text-2xl font-bold">{conVerifactu}</p>
                <p className="text-[11px] uppercase tracking-wide text-primary-light">declaran VeriFactu</p>
              </div>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl bg-white p-5 text-neutral-900 shadow-xl sm:p-6">
            <h2 className="font-display text-lg font-bold text-primary">Precio de entrada verificado</h2>
            <p className="mt-0.5 text-sm text-neutral-500">Fisioterapia · sin IVA salvo indicación</p>
            <ul className="mt-3 divide-y divide-neutral-100">
              {panelPrecios.map(({ h, nota }) => (
                <li key={h.slug}>
                  <Link
                    href={`/herramienta/${h.slug}`}
                    className="flex min-h-11 items-center justify-between gap-3 py-3 transition hover:opacity-80"
                  >
                    <span className="min-w-0">
                      <span className="block font-display font-bold text-neutral-900">{h.herramienta}</span>
                      <span className="block truncate text-sm text-neutral-500">{nota}</span>
                    </span>
                    <span className="shrink-0 text-right font-display text-xl font-bold text-primary">
                      {precioFmt(h.precio_desde)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-2xl bg-fondo-suave p-4">
              <SelloVerificacion fecha={panelPrecios[0].h.fecha_fuente} variante="destacado" />
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                Cada precio se comprueba en la web oficial del fabricante, con fecha. El coste de tu equipo
                se calcula aparte, según su modelo de cobro:{" "}
                <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
                  calculadora de coste real
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Programas incluidos en la comparativa" className="mb-10">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-neutral-500">
          Comparamos los programas que usan las clínicas en España
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          {herramientas.slice(0, 12).map((h) => {
            const logo = (logos as Record<string, string>)[h.slug];
            return (
              <Link key={h.slug} href={`/herramienta/${h.slug}`} className="group flex min-h-11 items-center gap-2" title={h.herramienta}>
                {logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo} alt="" width={28} height={28} className="h-7 w-7 object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" loading="lazy" decoding="async" />
                )}
                <span className="text-sm font-semibold text-neutral-500 transition group-hover:text-primary">{h.herramienta}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Busca por tu especialidad</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ESPECIALIDADES.map((e) => {
            // «Fisioterapia gratis» cuenta planes gratuitos reales (2), no
            // todos los programas de fisioterapia.
            const n =
              e.href === "/software-fisioterapia-gratis"
                ? herramientas.filter((h) => esSi(h.plan_gratis)).length
                : porSector(e.sector).length;
            const color = colorSector(e.sector);
            return (
              <Link key={e.href} href={e.href} className="group overflow-hidden rounded-2xl border border-borde bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className={`h-1.5 ${color.barra}`} />
                <div className="p-5">
                  <p className="font-display text-lg font-bold text-neutral-900 group-hover:text-primary">{e.nombre}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{e.desc}</p>
                  <p className="mt-3 text-sm font-semibold text-primary-text">{n} programas comparados →</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Podio lista={fisio} ambito="fisioterapia" />

      <section className="mb-10">
        <h2 className="mb-2 text-2xl font-bold text-primary">Comparativas destacadas</h2>
        <p className="mb-4 max-w-2xl text-sm leading-relaxed text-neutral-600">
          Enfrentamientos entre programas de fisioterapia con precio de entrada bajo, con análisis propio:
          diferencias y coste por equipo destacados.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {paresDestacados.map((p) => (
            <Link
              key={p.ruta}
              href={`/comparar/${p.ruta}`}
              className="group flex items-center justify-between gap-3 rounded-3xl bg-white px-5 py-4 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100 transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(22,51,0,0.12)]"
            >
              <span className="font-display font-bold text-neutral-900 group-hover:text-primary">
                {p.a.herramienta} <span className="text-neutral-500">vs</span> {p.b.herramienta}
              </span>
              <span className="shrink-0 text-sm font-semibold text-primary-text">Ver →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold text-primary">Últimas guías</h2>
          <Link href="/guias" className="text-sm font-semibold text-primary-text hover:underline">
            Ver todas las guías →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/guias/como-elegir-software-fisioterapia"
            className="group overflow-hidden rounded-3xl bg-white shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100 transition hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(22,51,0,0.12)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fotos/consulta-clinica.jpg" alt="Consulta en una clínica moderna" width={960} height={640} className="h-44 w-full object-cover" loading="lazy" decoding="async" />
            <span className="block p-6">
              <span className="font-display text-lg font-bold leading-snug text-neutral-900 group-hover:text-primary">
                Cómo elegir software de fisioterapia en España (2026)
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-neutral-600">
                Las funciones que importan, los modelos de cobro y los errores típicos al contratar.
              </span>
            </span>
          </Link>
          <Link
            href="/guias/cuanto-cuesta-software-clinica"
            className="group overflow-hidden rounded-3xl bg-white shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100 transition hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(22,51,0,0.12)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fotos/clinica-moderna.jpg" alt="Recepción y consulta de una clínica moderna" width={960} height={640} className="h-44 w-full object-cover" loading="lazy" decoding="async" />
            <span className="block p-6">
              <span className="font-display text-lg font-bold leading-snug text-neutral-900 group-hover:text-primary">
                ¿Cuánto cuesta un software para una clínica en España?
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-neutral-600">
                Rangos por especialidad y coste real para equipos de 1, 3, 5 y 10 profesionales.
              </span>
            </span>
          </Link>
          <Link
            href="/guias/verifactu-para-clinicas"
            className="group overflow-hidden rounded-3xl bg-primary shadow-[0_2px_16px_rgba(22,51,0,0.15)] transition hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(22,51,0,0.2)] sm:col-span-2 lg:col-span-1"
          >
            <span className="block p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-light">Facturación verificable</span>
              <span className="mt-2 block font-display text-lg font-bold leading-snug text-white">
                VeriFactu para clínicas: fechas y declaración responsable
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-primary-light">
                Obligación antes del 6 de octubre de 2028 y qué exigir a tu software, con la declaración comprobada programa a programa.
              </span>
              <span className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-white">Leer la guía →</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="mb-10 rounded-3xl bg-white p-6 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
        <h2 className="text-xl font-bold text-primary">Escalera de precios: coste anual de entrada</h2>
        <p className="mt-1 text-sm text-neutral-500">Orden y barras comparados sin IVA; el importe anual es el precio oficial de entrada × 12 meses (sin IVA salvo indicación). Verificado el {FECHA_VERIFICACION_TEXTO}.</p>
        <div className="mt-4 space-y-2">
          {escalera.map((h) => {
            const anual = (h.precio_desde ?? 0) * 12;
            const anualSinIva = (precioEntradaSinIva(h) ?? 0) * 12;
            return (
              <div key={h.slug} className="flex items-center gap-3 text-sm">
                <Link href={`/herramienta/${h.slug}`} className="flex min-h-11 w-24 shrink-0 items-center truncate font-medium text-neutral-700 hover:text-primary hover:underline sm:w-36">{h.herramienta}</Link>
                <div className="h-4 flex-1 rounded-full bg-fondo-suave">
                  <div className="h-4 rounded-full bg-gradient-to-r from-primary-mid to-acento" style={{ width: `${Math.max(4, (anualSinIva / maxAnual) * 100)}%` }} />
                </div>
                <span className="w-20 shrink-0 text-right font-semibold text-primary sm:w-24">{anual.toLocaleString("es-ES", { maximumFractionDigits: 0 })} €/año</span>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-primary">Todas las herramientas, por precio de entrada</h2>
        <ListaComparativa lista={herramientas} />
        <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Cómo elegir sin pagar de más</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {PASOS.map((p) => (
            <div key={p.titulo} className="rounded-2xl border border-borde bg-fondo-suave p-5">
              <p className="font-display text-base font-bold text-primary">{p.titulo}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-2">
          {FAQ.map((f) => (
            <details key={f.q} className="rounded-2xl border border-borde bg-white px-5 py-4 shadow-sm">
              <summary className="-my-2.5 cursor-pointer py-2.5 font-display font-bold text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-primary/20 bg-fondo-suave p-6">
        <h2 className="text-2xl font-bold text-primary">¿Tu clínica aún no tiene web, o la tiene abandonada?</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-neutral-700">
          También hacemos webs para clínicas y centros de salud — fisioterapia, psicología, nutrición,
          podología y multi-especialidad — rápidas, claras y con la cita online conectada a tu software
          de gestión. Paquetes cerrados con precio por escrito: Web Esencial desde 490 €, Web + Cita
          Online desde 890 € y mantenimiento 39 €/mes, sin IVA.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/webs-para-clinicas" className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white">
            Ver paquetes y precios
          </Link>
          <Link href="/webs-para-clinicas/ejemplo" className="inline-flex min-h-11 items-center rounded-full border border-primary/40 bg-white px-5 py-2 text-sm font-semibold text-primary">
            Ver una web de ejemplo
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-gradient-to-br from-primary to-primary-mid p-6 text-primary-light">
        <h2 className="mb-2 text-xl font-bold text-white">Cómo comparamos</h2>
        <div>
          <Posicionamiento oscuro />
        </div>
      </section>
    </div>
  );
}
