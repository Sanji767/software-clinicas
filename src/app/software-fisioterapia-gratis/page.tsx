import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { esSi, herramientas } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Software de fisioterapia gratis en España: planes gratuitos reales y sus límites",
  description:
    "Qué programas de fisioterapia tienen plan gratuito permanente en España (Serenna, Qclinicas) y qué límites reales tienen, verificado en webs oficiales.",
  alternates: { canonical: "/software-fisioterapia-gratis" },
};

export default function SoftwareFisioGratis() {
  const lista = herramientas.filter((h) => esSi(h.plan_gratis));
  return (
    <PaginaEspecialidad
      titulo="Software de fisioterapia gratis: planes gratuitos reales"
      intro="Solo dos programas de nuestra comparativa tienen plan gratuito permanente verificado en su web oficial: Serenna (gratis con 10 reservas al mes) y Qclinicas Cloud (Free para siempre con 1 profesional y 500 pacientes). El resto ofrece pruebas gratuitas de 7 a 30 días, que no es lo mismo que gratis para siempre. Aquí están los planes gratuitos reales, con sus límites."
      lista={lista}
      ruta="/software-fisioterapia-gratis"
      sector="Fisioterapia gratis"
    />
  );
}
