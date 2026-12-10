import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { herramientas } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para clínicas pequeñas en España: comparativa 2026",
  description:
    "Comparativa independiente de software de gestión para clínicas multi-especialidad en España: precios, VeriFactu, cita online y multicentro.",
  alternates: { canonical: "/software-clinicas" },
};

export default function SoftwareClinicas() {
  return (
    <PaginaEspecialidad
      titulo="Mejor software para clínicas pequeñas y multi-especialidad"
      intro="Si tu clínica combina fisioterapia, psicología, nutrición, podología o logopedia, necesitas agendas por profesional y especialidad sin pagar un sistema hospitalario. Comparamos las opciones multi-especialidad por precio de entrada verificado y funciones clave."
      lista={herramientas.filter((h) => h.sector_principal === "Multi-especialidad")}
      ruta="/software-clinicas"
      sector="Clínicas multi-especialidad"
    />
  );
}
