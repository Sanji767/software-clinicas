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
  const lista = porSector("Podología");
  return (
    <PaginaEspecialidad
      titulo="Software para podólogos en España: las 2 opciones que lo declaran"
      intro={`Seamos claros con el tamaño de esta lista: de los 28 programas que comparamos, solo ${lista.length} declaran podología entre sus especialidades en su web oficial. La podología comparte necesidades con la fisioterapia —agenda por profesional, bonos de sesiones e historia clínica—, así que si ninguna de las dos te encaja, la comparativa de fisioterapia es el siguiente sitio donde mirar. Preferimos mostrarte ${lista.length} opciones reales antes que rellenar la página con programas que no declaran tu especialidad. Precios verificados el ${FECHA_VERIFICACION_TEXTO}.`}
      lista={lista}
      ruta="/software-podologia"
      sector="Podología"
      sustancia={{
        titulo: "Podología: dos opciones reales y cuándo mirar a fisioterapia",
        parrafos: [
          "Las dos opciones (Qclinicas Cloud y Archivex) son multi-especialidad que declaran podología; no hay en nuestro catálogo un programa solo de podología con precio verificado en su web oficial. Qclinicas Cloud declara plan gratuito permanente, bonos y multicentro; Archivex declara VeriFactu y TicketBAI en todos los planes, con WhatsApp manual con plantillas según su web y una licencia por centro.",
          "Si tu consulta es solo podología y ninguna de las dos te convence, la comparativa de fisioterapia comparte agenda por profesional, bonos e historia clínica, pero esos programas no declaran podología: úsala como segunda vuelta y pregunta al fabricante si cubre tu especialidad antes de contratar, no lo des por hecho.",
        ],
        puntos: [
          "Agenda por profesional y por sala: en podología el sillón también es un recurso que se reserva.",
          "Bonos y sesiones recurrentes: comprueba que el bono descuenta sesiones y caduca como tú vendes.",
          "Historia clínica: pregunta por fotos y documentos adjuntos si registras evolución de tratamientos.",
          "TicketBAI si estás en el País Vasco: ambas lo declaran según su web; pide la declaración o acreditación que corresponda antes de contratar.",
        ],
      }}
    />
  );
}
