import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { FECHA_VERIFICACION_TEXTO, porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Software para nutricionistas y dietistas en España: las 3 opciones que lo declaran (2026)",
  description:
    "Solo 3 programas de nuestra comparativa declaran nutrición entre sus especialidades. Precios verificados, cita online, historia clínica y VeriFactu, sin rellenar la lista con programas que no lo declaran.",
  alternates: { canonical: "/software-nutricion" },
};

export default function SoftwareNutricion() {
  return (
    <PaginaEspecialidad
      titulo="Software para nutricionistas en España: las 3 opciones que lo declaran"
      intro={`Seamos claros con el tamaño de esta lista: de los 28 programas que comparamos, solo 3 declaran nutrición entre sus especialidades en su web oficial. No hay un programa dominante solo para nutrición —las consultas suelen usar software multi-especialidad con agenda, historia clínica y facturación— y preferimos mostrarte esas 3 opciones reales antes que rellenar la página con programas que no declaran tu especialidad. Precios verificados el ${FECHA_VERIFICACION_TEXTO}; si tu consulta es multi-especialidad, mira también la comparativa de clínicas.`}
      lista={porSector("Nutrición")}
      ruta="/software-nutricion"
      sector="Nutrición"
    />
  );
}
