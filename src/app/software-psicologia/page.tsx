import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { FECHA_VERIFICACION_TEXTO, porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para psicólogos en España: precios y comparativa 2026",
  description:
    "Comparativa independiente de programas para consultas de psicología en España: PsicoGest, Nubimed, Clinic Cloud y más, con precios verificados y VeriFactu.",
  alternates: { canonical: "/software-psicologia" },
};

export default function SoftwarePsicologia() {
  return (
    <PaginaEspecialidad
      titulo="Mejor software para psicólogos en España"
      intro={`La psicología tiene un programa especializado (PsicoGest, desde 9,99 €/mes + IVA verificado en su web oficial) y varias opciones multi-especialidad que cubren psicología junto a otras áreas. Comparamos precio, cita online, historia clínica y VeriFactu con datos verificados en la web oficial de cada fabricante el ${FECHA_VERIFICACION_TEXTO}.`}
      lista={porSector("Psicología")}
      ruta="/software-psicologia"
      sector="Psicología"
    />
  );
}
