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
  const lista = porSector("Nutrición");
  return (
    <PaginaEspecialidad
      titulo="Software para nutricionistas en España: las 3 opciones que lo declaran"
      intro={`Seamos claros con el tamaño de esta lista: de los 28 programas que comparamos, solo ${lista.length} declaran nutrición entre sus especialidades en su web oficial. No hay un programa dominante solo para nutrición —las consultas suelen usar software multi-especialidad con agenda, historia clínica y facturación— y preferimos mostrarte esas ${lista.length} opciones reales antes que rellenar la página con programas que no declaran tu especialidad. Precios verificados el ${FECHA_VERIFICACION_TEXTO}; si tu consulta es multi-especialidad, mira también la comparativa de clínicas.`}
      lista={lista}
      ruta="/software-nutricion"
      sector="Nutrición"
      sustancia={{
        titulo: "Nutrición: una lista corta, y qué preguntar antes de contratar",
        parrafos: [
          "Las 3 opciones son multi-especialidad (Nubimed, Qclinicas Cloud y Archivex): ninguno es un programa solo de nutrición. Eso significa que la agenda, la historia clínica y la facturación están cubiertas según declaran sus webs, pero las funciones muy específicas de nutrición —planes de alimentación, medidas y evolución, recordatorios de seguimiento— no constan en nuestra verificación: pregúntalas por escrito antes de contratar en vez de darlas por hechas.",
          "Entre las tres hay diferencias que sí constan: Qclinicas Cloud declara plan gratuito permanente y bonos; Nubimed reserva VeriFactu y TicketBAI a su plan Premium; Archivex declara VeriFactu y TicketBAI en todos los planes, pero su WhatsApp consta como manual con plantillas, no automático programado. Esos matices pesan más que el precio de entrada.",
        ],
        puntos: [
          "Seguimiento: ¿puedes registrar medidas y evolución por visita y verlas de un vistazo, o queda en notas sueltas?",
          "Planes y documentos: ¿adjunta planes de alimentación y consentimientos a la historia, y puede verlos el paciente?",
          "Bonos de sesiones: si vendes programas de varias visitas, comprueba cómo descuenta cada sesión.",
          "Si ninguna encaja, la comparativa de clínicas multi-especialidad es el siguiente sitio: más programas, aunque no todos declaran nutrición.",
        ],
      }}
    />
  );
}
