import type { Metadata } from "next";
import ListaComparativa from "@/components/ListaComparativa";
import { AVISO_PRECIOS, herramientas } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Software con VeriFactu para clínicas y fisioterapia en España",
  description:
    "Qué programas de gestión para clínicas declaran compatibilidad con VeriFactu y TicketBAI, y qué fechas de obligación se manejan en España.",
  alternates: { canonical: "/verifactu-clinicas" },
};

export default function VerifactuClinicas() {
  const lista = herramientas.filter((h) => h.verifactu.trim().toLowerCase().startsWith("si"));
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Software con VeriFactu para clínicas: qué exigir a tu programa
      </h1>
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
          «cumple VeriFactu» pero no encuentras su declaración responsable, pregúntalo antes de contratar:
          en nuestras fichas recogemos lo que cada fabricante declara en su web oficial, con fecha.
        </p>
        <p>
          En el País Vasco el equivalente es TicketBAI, con sus propios requisitos. En la tabla siguiente
          incluimos solo los programas que declaran compatibilidad con VeriFactu según las fuentes consultadas;
          en cada ficha indicamos también TicketBAI y la fecha de la fuente.
        </p>
      </div>
      <div className="mt-6">
        <ListaComparativa lista={lista} />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
