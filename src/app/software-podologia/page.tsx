import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { FECHA_VERIFICACION_TEXTO, porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Software para podólogos en España: las 2 opciones que lo declaran (2026)",
  description:
    "Solo 2 programas de nuestra comparativa declaran podología entre sus especialidades. Precios verificados, cita online, bonos y VeriFactu, sin rellenar la lista con programas que no lo declaran.",
  alternates: { canonical: "/software-podologia" },
};

export default function SoftwarePodologia() {
  return (
    <PaginaEspecialidad
      titulo="Software para podólogos en España: las 2 opciones que lo declaran"
      intro={`Seamos claros con el tamaño de esta lista: de los 28 programas que comparamos, solo 2 declaran podología entre sus especialidades en su web oficial. La podología comparte necesidades con la fisioterapia —agenda por profesional, bonos de sesiones e historia clínica—, así que si ninguna de las dos te encaja, la comparativa de fisioterapia es el siguiente sitio donde mirar. Preferimos mostrarte 2 opciones reales antes que rellenar la página con programas que no declaran tu especialidad. Precios verificados el ${FECHA_VERIFICACION_TEXTO}.`}
      lista={porSector("Podología")}
      ruta="/software-podologia"
      sector="Podología"
    />
  );
}
