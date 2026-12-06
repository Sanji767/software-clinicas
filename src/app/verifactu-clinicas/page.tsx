import type { Metadata } from "next";
import TablaComparativa from "@/components/TablaComparativa";
import { AVISO_PRECIOS, herramientas } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Software con VeriFactu para clínicas y fisioterapia en España",
  description:
    "Qué programas de gestión para clínicas declaran compatibilidad con VeriFactu y TicketBAI, y qué fechas de obligación se manejan en España.",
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
          <strong>Fechas que se manejan (sin alarmismo):</strong> la normativa publicada en el BOE fijó la
          obligación el 1 de enero de 2027 para sociedades y el 1 de julio de 2027 para autónomos. Hacienda
          anunció después un aplazamiento hacia octubre de 2028. Como las fechas han cambiado antes, confirma
          siempre la vigente en la Agencia Tributaria antes de decidir una compra por este motivo.
        </p>
        <p>
          En el País Vasco el equivalente es TicketBAI, con sus propios requisitos. En la tabla siguiente
          incluimos solo los programas que declaran compatibilidad con VeriFactu según las fuentes consultadas;
          en cada ficha indicamos también TicketBAI y la fecha de la fuente.
        </p>
      </div>
      <div className="mt-6">
        <TablaComparativa lista={lista} />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </article>
  );
}
