import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ListaComparativa from "@/components/ListaComparativa";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, DECLARACIONES_PUBLICADAS, FECHA_DECLARACIONES_TEXTO, FECHA_VERIFICACION_TEXTO, declaracionDe, esSi, fechaFmt, herramientas } from "@/lib/herramientas";
import { jsonLdBreadcrumb } from "@/lib/seo";

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Software que declara VeriFactu", ruta: "/verifactu-clinicas" },
];

export const metadata: Metadata = {
  title: "Software que declara VeriFactu para clínicas y fisioterapia en España",
  description:
    "Qué programas de gestión para clínicas declaran compatibilidad con VeriFactu y TicketBAI en su web oficial, con fecha de verificación. Obligación para usuarios antes del 6 de octubre de 2028.",
  alternates: { canonical: "/verifactu-clinicas" },
};

export default function VerifactuClinicas() {
  const lista = herramientas.filter((h) => esSi(h.verifactu));
  return (
    <article>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Software que declara VeriFactu para clínicas: qué exigir a tu programa
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Declaraciones recogidas de la web oficial de cada fabricante · Verificado el {FECHA_VERIFICACION_TEXTO} ·{" "}
        {lista.length} de {herramientas.length} programas
      </p>
      <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-neutral-700">
        <p>
          VeriFactu es el sistema de la Agencia Tributaria para que los programas de facturación generen
          registros verificables de cada factura. Si tu clínica factura con un software, ese software tendrá
          que adaptarse: no es un extra comercial, es un requisito técnico del programa.
        </p>
        <p>
          <strong>Fecha en vigor (sin alarmismo):</strong> el Real Decreto-ley 43/2026, publicado en el BOE
          el 25 de noviembre de 2026 y en vigor desde el 26, aplaza la obligación para los usuarios hasta
          el <strong>6 de octubre de 2028</strong>, la misma fecha para sociedades y autónomos, alineándola
          con la factura electrónica obligatoria entre empresas. Las fechas anteriores (1 de enero y 1 de
          julio de 2027) quedaron sin efecto. Es el tercer aplazamiento y, como todo real decreto-ley,
          está pendiente de convalidación parlamentaria: confirma siempre la fecha vigente en la Agencia
          Tributaria antes de decidir una compra por este motivo. Ojo: la obligación de los{" "}
          <em>fabricantes</em> de ofrecer software adaptado ya está en vigor desde 2025.
        </p>
        <p>
          <strong>La declaración responsable:</strong> no existe software «homologado» por la Agencia
          Tributaria. Lo que acredita el cumplimiento es la declaración responsable del fabricante, un
          documento que debe estar accesible en el propio programa y en su web. Si un programa dice
          «cumple VeriFactu» pero no encuentras su declaración responsable, pregúntalo antes de contratar.
          El {FECHA_DECLARACIONES_TEXTO} comprobamos programa a programa si esa declaración está publicada
          en la web oficial de cada fabricante: la publican {DECLARACIONES_PUBLICADAS} de los {lista.length}{" "}
          programas que declaran compatibilidad. En cada ficha consta el resultado con enlace y fecha; en
          los demás, la declaración puede existir dentro del programa o facilitarse a petición, pero no
          está publicada en su web, y conviene pedirla por escrito antes de firmar.
        </p>
        <p>
          En el País Vasco el equivalente es TicketBAI, con sus propios requisitos. En la tabla siguiente
          incluimos solo los programas que declaran compatibilidad con VeriFactu según las fuentes consultadas;
          en cada ficha indicamos también TicketBAI y la fecha de la fuente.
        </p>
      </div>
      <section aria-label="Declaraciones responsables publicadas" className="mt-6 max-w-3xl">
        <h2 className="text-xl font-bold text-primary">
          Quién publica su declaración responsable ({DECLARACIONES_PUBLICADAS} de {lista.length})
        </h2>
        <ul className="mt-3 divide-y divide-neutral-100 rounded-3xl bg-white px-6 py-2 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100">
          {lista
            .filter((h) => declaracionDe(h.slug).estado === "publicada")
            .map((h) => {
              const d = declaracionDe(h.slug);
              return (
                <li key={h.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <span className="text-sm text-neutral-700">
                    <Link href={`/herramienta/${h.slug}`} className="font-display font-bold text-neutral-900 underline">
                      {h.herramienta}
                    </Link>
                    {d.version ? ` · versión ${d.version}` : ""}
                    {d.fecha_declaracion ? ` · suscrita el ${fechaFmt(d.fecha_declaracion)}` : " · sin versión ni fecha en el documento"}
                  </span>
                  <a href={d.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary-text underline">
                    Declaración oficial
                  </a>
                </li>
              );
            })}
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          Los otros {lista.length - DECLARACIONES_PUBLICADAS} programas de la lista declaran compatibilidad
          VeriFactu en su web, pero no localizamos su declaración responsable publicada en ella a{" "}
          {FECHA_DECLARACIONES_TEXTO}. No significa que no cumplan: significa que el documento no está
          publicado donde debería poder consultarse, y hay que pedirlo.
        </p>
      </section>
      <div className="mt-6">
        <ListaComparativa lista={lista} />
      </div>
      <section aria-label="Sigue comparando" className="mt-8 max-w-3xl space-y-3 leading-relaxed text-neutral-700">
        <h2 className="text-xl font-bold text-primary">Sigue comparando</h2>
        <p>
          La normativa completa, con modalidades y checklist, está en la guía{" "}
          <Link href="/guias/verifactu-para-clinicas" className="font-semibold text-primary-text underline">
            VeriFactu para clínicas
          </Link>
          . Para decidir programa, cruza esta lista con tu especialidad —{" "}
          <Link href="/software-fisioterapia" className="font-semibold text-primary-text underline">fisioterapia</Link>,{" "}
          <Link href="/software-clinicas" className="font-semibold text-primary-text underline">clínicas multi-especialidad</Link>,{" "}
          <Link href="/software-psicologia" className="font-semibold text-primary-text underline">psicología</Link> — y
          con el coste de tu equipo en la{" "}
          <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
            calculadora de coste real
          </Link>
          . Cómo recogemos cada declaración, en{" "}
          <Link href="/metodologia" className="font-semibold text-primary-text underline">nuestra metodología</Link>.
        </p>
      </section>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
