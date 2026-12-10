import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software de fisioterapia en España: precios y comparativa 2026",
  description:
    "Comparativa independiente de programas de gestión para fisioterapia en España: precio por equipo, VeriFactu, WhatsApp, cita online e historia clínica.",
  alternates: { canonical: "/software-fisioterapia" },
};

export default function SoftwareFisioterapia() {
  return (
    <PaginaEspecialidad
      titulo="Mejor software de fisioterapia en España"
      intro="En España hay 19.931 centros autorizados con fisioterapia (REGCESS) y más de 66.000 fisioterapeutas colegiados. El precio de entrada engaña: unos programas cobran por profesional, otros por clínica y otros por plan. Aquí ordenamos las opciones por precio de entrada verificado; usa la calculadora para ver el coste con tu equipo."
      lista={porSector("Fisioterapia")}
      ruta="/software-fisioterapia"
      sector="Fisioterapia"
    />
  );
}
