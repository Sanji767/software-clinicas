import type { Metadata } from "next";
import TablaComparativa from "@/components/TablaComparativa";
import { AVISO_PRECIOS, porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software de fisioterapia en España: precios y comparativa 2026",
  description:
    "Comparativa independiente de programas de gestión para fisioterapia en España: precio por equipo, VeriFactu, WhatsApp, cita online e historia clínica.",
};

export default function SoftwareFisioterapia() {
  const lista = porSector("Fisioterapia");
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Mejor software de fisioterapia en España
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-600">
        En España hay 19.931 centros autorizados con fisioterapia (REGCESS) y más de 66.000 fisioterapeutas
        colegiados. El precio de entrada engaña: unos programas cobran por profesional, otros por clínica y
        otros por plan. Esta tabla ordena las opciones de fisioterapia por precio de entrada; usa la{" "}
        <a href="/calculadora-precio" className="font-medium text-emerald-700 hover:underline">
          calculadora
        </a>{" "}
        para ver el coste con tu equipo.
      </p>
      <div className="mt-6">
        <TablaComparativa lista={lista} />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
