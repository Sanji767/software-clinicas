import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para podólogos en España: precios y comparativa 2026",
  description:
    "Comparativa de programas de gestión para clínicas de podología en España: precios verificados, cita online, bonos y VeriFactu.",
  alternates: { canonical: "/software-podologia" },
};

export default function SoftwarePodologia() {
  return (
    <PaginaEspecialidad
      titulo="Mejor software para podólogos en España"
      intro="La podología comparte necesidades con la fisioterapia: agenda por profesional, bonos de sesiones e historia clínica. Estas opciones declaran podología entre sus especialidades, con precios verificados en la web oficial de cada fabricante el 10 de diciembre de 2026."
      lista={porSector("Podología")}
      ruta="/software-podologia"
      sector="Podología"
    />
  );
}
