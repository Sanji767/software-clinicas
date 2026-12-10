import Link from "next/link";
import { esSi, precioFmt, type Herramienta } from "@/lib/herramientas";

function Marca({ valor }: { valor: string }) {
  if (esSi(valor)) return <span className="font-medium text-primary">{valor}</span>;
  return <span className="text-neutral-500">{valor || "—"}</span>;
}

export default function TablaComparativa({ lista }: { lista: Herramienta[] }) {
  const ordenada = [...lista].sort(
    (a, b) => (a.precio_desde ?? Infinity) - (b.precio_desde ?? Infinity)
  );
  return (
    <div className="overflow-x-auto rounded-xl border border-borde bg-white shadow-sm">
      <table className="w-full min-w-[760px] text-left text-sm">
        <caption className="sr-only">Tabla comparativa de programas, ordenada por precio de entrada</caption>
        <thead className="bg-neutral-50 text-neutral-600">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Herramienta</th>
            <th scope="col" className="px-4 py-3 font-medium">Desde</th>
            <th scope="col" className="px-4 py-3 font-medium">Modelo</th>
            <th scope="col" className="px-4 py-3 font-medium">VeriFactu</th>
            <th scope="col" className="px-4 py-3 font-medium">WhatsApp</th>
            <th scope="col" className="px-4 py-3 font-medium">Cita online</th>
            <th scope="col" className="px-4 py-3 font-medium">Prueba</th>
          </tr>
        </thead>
        <tbody>
          {ordenada.map((h) => (
            <tr key={h.slug} className="border-t border-neutral-100 hover:bg-neutral-50">
              <th scope="row" className="px-4 py-3 font-normal">
                <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 items-center py-1 font-semibold text-neutral-900 hover:underline">
                  {h.herramienta}
                </Link>
                <span className="block text-xs text-neutral-500">{h.sector_principal}</span>
              </th>
              <td className="px-4 py-3 font-medium text-neutral-900">{precioFmt(h.precio_desde)}</td>
              <td className="px-4 py-3 text-neutral-600">{h.modelo_cobro}</td>
              <td className="px-4 py-3"><Marca valor={h.verifactu} /></td>
              <td className="px-4 py-3"><Marca valor={h.whatsapp} /></td>
              <td className="px-4 py-3"><Marca valor={h.cita_online} /></td>
              <td className="px-4 py-3 text-neutral-600">{h.prueba_gratis}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
