import type { Metadata } from "next";
import PaginaEspecialidad from "@/components/PaginaEspecialidad";
import { herramientas, tieneFuncion } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Mejor software para clínicas pequeñas en España: comparativa 2026",
  description:
    "Comparativa independiente de software de gestión para clínicas multi-especialidad en España: precios, VeriFactu, cita online y multicentro.",
  alternates: { canonical: "/software-clinicas" },
};

export default function SoftwareClinicas() {
  const lista = herramientas.filter((h) => h.sector_principal === "Multi-especialidad");
  const multicentro = lista.filter((h) => tieneFuncion(h.multicentro)).length;
  const sinPrecio = lista.filter((h) => h.precio_desde === null).length;
  return (
    <PaginaEspecialidad
      titulo="Mejor software para clínicas pequeñas y multi-especialidad"
      intro="Si tu clínica combina fisioterapia, psicología, nutrición, podología o logopedia, necesitas agendas por profesional y especialidad sin pagar un sistema hospitalario. Comparamos las opciones multi-especialidad por precio de entrada verificado y funciones clave."
      lista={lista}
      ruta="/software-clinicas"
      sector="Clínicas multi-especialidad"
      sustancia={{
        titulo: "Multi-especialidad: el coste crece con agendas, no con especialidades",
        parrafos: [
          `En esta lista hay ${lista.length} programas multi-especialidad; ${multicentro} declaran gestión multicentro en su web oficial y ${sinPrecio} no publican precio (AgendaPro y MN Program: pedir presupuesto, visibles al final de la tabla). La diferencia práctica no es cuántas especialidades cubren, sino cómo cobran al crecer: por profesional con agenda, por tramo de plan o por centro.`,
          "Por eso el precio de entrada ordena esta página, pero no decide: un programa barato para 1 profesional puede salir caro con 5 agendas, y uno por centro puede ganar en cuanto el equipo crece. La calculadora con tu equipo es el paso que separa a los finalistas.",
        ],
        puntos: [
          "Agendas: ¿cada profesional necesita agenda propia o comparten? Varios planes cobran por agenda, no por persona.",
          "Especialidades reales: comprueba que declara las tuyas en su web; «multi-especialidad» no siempre incluye nutrición o podología.",
          "Multicentro: si tienes o planeas un segundo centro, mira si es función del plan o licencia aparte por centro.",
          "VeriFactu por plan: en algunos solo entra en el plan superior; consta en cada ficha con fecha.",
        ],
      }}
    />
  );
}
