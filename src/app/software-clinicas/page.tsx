import type { Metadata } from "next";
import TablaComparativa from "@/components/TablaComparativa";
import { AVISO_PRECIOS, herramientas } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para clínicas pequeñas en España: comparativa 2026",
  description:
    "Comparativa independiente de software de gestión para clínicas multi-especialidad en España: precios, VeriFactu, cita online y multicentro.",
};

export default function SoftwareClinicas() {
  const lista = herramientas.filter((h) => h.sector_principal === "Multi-especialidad");
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Mejor software para clínicas pequeñas y multi-especialidad
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-600">
        Si tu clínica combina fisioterapia, psicología, nutrición, podología o logopedia, necesitas agendas
        por profesional y especialidad sin pagar un sistema hospitalario. Comparamos las opciones
        multi-especialidad por precio de entrada y funciones clave.
      </p>
      <div className="mt-6">
        <TablaComparativa lista={lista} />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
