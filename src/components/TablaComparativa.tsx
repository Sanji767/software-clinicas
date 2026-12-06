import Link from "next/link";
import { esSi, precioFmt, type Herramienta } from "@/lib/herramientas";

function Marca({ valor }: { valor: string }) {
  if (esSi(valor)) return <span className="font-medium text-emerald-700">{valor}</span>;
  return <span className="text-neutral-500">{valor || "—"}</span>;
}

export default function TablaComparativa({ lista }: { lista: Herramienta[] }) {
  const ordenada = [...lista].sort(
    (a, b) => (a.precio_desde ?? Infinity) - (b.precio_desde ?? Infinity)
  );
  return (
    <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-neutral-50 text-neutral-500">
          <tr>
            <th className="px-4 py-3 font-medium">Herramienta</th>
            <th className="px-4 py-3 font-medium">Desde</th>
            <th className="px-4 py-3 font-medium">Modelo</th>
            <th className="px-4 py-3 font-medium">VeriFactu</th>
            <th className="px-4 py-3 font-medium">WhatsApp</th>
            <th className="px-4 py-3 font-medium">Cita online</th>
            <th className="px-4 py-3 font-medium">Prueba</th>
          </tr>
        </thead>
        <tbody>
          {ordenada.map((h) => (
            <tr key={h.slug} className="border-t border-neutral-100 hover:bg-neutral-50">
              <td className="px-4 py-3">
                <Link href={`/herramienta/${h.slug}`} className="font-semibold text-neutral-900 hover:underline">
                  {h.herramienta}
                </Link>
                <span className="block text-xs text-neutral-500">{h.sector_principal}</span>
              </td>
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
