import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para nutricionistas y dietistas en España: comparativa 2026",
  description:
    "Programas de gestión para consultas de nutrición en España comparados por precio verificado, cita online, historia clínica y VeriFactu.",
  alternates: { canonical: "/software-nutricion" },
};

export default function SoftwareNutricion() {
  return (
    <PaginaEspecialidad
      titulo="Mejor software para nutricionistas en España"
      intro="No hay un programa dominante solo para nutrición: las consultas suelen usar software multi-especialidad con agenda, historia clínica y facturación. Estas son las opciones que declaran nutrición entre sus especialidades, con precios verificados en la web oficial de cada fabricante el 10 de diciembre de 2026."
      lista={porSector("Nutrición")}
      ruta="/software-nutricion"
      sector="Nutrición"
    />
  );
}
