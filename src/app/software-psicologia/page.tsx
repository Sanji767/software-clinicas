import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { FECHA_VERIFICACION_TEXTO, porSector } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para psicólogos en España: precios y comparativa 2026",
  description:
    "Comparativa independiente de programas para consultas de psicología en España: 1 especializado y 6 multi-especialidad que declaran psicología, con precios verificados y VeriFactu.",
  alternates: { canonical: "/software-psicologia" },
};

export default function SoftwarePsicologia() {
  const lista = porSector("Psicología");
  return (
    <PaginaEspecialidad
      titulo="Mejor software para psicólogos en España"
      intro={`La psicología tiene un programa especializado (PsicoGest) y varias opciones multi-especialidad o de fisioterapia que declaran psicología entre sus áreas. Son ${lista.length} programas en total: 1 especializado y ${lista.length - 1} que también sirven a otras especialidades. Comparamos precio, cita online, historia clínica y VeriFactu con datos verificados en la web oficial de cada fabricante el ${FECHA_VERIFICACION_TEXTO}.`}
      lista={lista}
      ruta="/software-psicologia"
      sector="Psicología"
      sustancia={{
        titulo: "Psicología: qué cambia frente a una clínica general",
        parrafos: [
          "En psicología la agenda suele ser de sesiones largas y recurrentes, y la historia clínica es especialmente sensible. Por eso el programa especializado (PsicoGest) compite aquí contra multi-especialidad sólidos: si solo haces psicología, el especializado parte con ventaja de encaje; si tu centro combina psicología con fisio, nutrición o logopedia, un multi-especialidad evita llevar dos programas.",
          "Ojo con dos matices que constan en las fichas: no todos declaran TicketBAI (PsicoGest no lo publica en su web oficial, relevante si estás en el País Vasco) y en algunos el VeriFactu o el WhatsApp solo entran en planes superiores o como extra. La ficha de cada programa recoge el matiz exacto con fecha.",
        ],
        puntos: [
          "Confidencialidad práctica: pregunta quién puede ver cada historia, si hay roles por profesional y cómo se exportan los datos si cambias de programa.",
          "Sesiones y bonos: si vendes paquetes de sesiones, comprueba que los bonos descuentan sesiones y no solo euros.",
          "Cita online y recordatorios: en psicología una ausencia es una hora entera perdida; mira si el recordatorio por WhatsApp está incluido en tu plan o es un extra.",
          "Si PsicoGest se te queda corto o caro al crecer, tienes la página de alternativas a PsicoGest con coste por equipo y checklist de migración.",
        ],
      }}
    />
  );
}
