import type { Metadata } from "next";
import Calculadora from "@/components/Calculadora";
import { AVISO_PRECIOS } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Cuánto cuesta un software de fisioterapia o clínica: calculadora de coste real",
  description:
    "Calcula el coste mensual estimado de cada programa según el tamaño de tu equipo (1, 3, 5 o 10 profesionales), con el tramo de plan publicado que necesitarías en cada fabricante.",
  alternates: { canonical: "/calculadora-precio" },
};

export default function CalculadoraPrecio() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Cuánto cuesta de verdad un software para tu clínica
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-600">
        El precio de entrada no es el precio que pagarás: casi ningún fabricante cobra simplemente
        «precio de entrada × profesionales». La mayoría vende tramos de plan (por ejemplo, un plan
        Clínica que cubre de 2 a 4 profesionales) o una base más un suplemento por profesional
        adicional. Elige el tamaño de tu equipo y compara el coste estimado según el tramo publicado
        que necesitarías en cada programa.
      </p>
      <div className="mt-6">
        <Calculadora />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
