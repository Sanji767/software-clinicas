import type { Metadata } from "next";
import Calculadora from "@/components/Calculadora";
import { AVISO_PRECIOS } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Cuánto cuesta un software de fisioterapia o clínica: calculadora de coste real",
  description:
    "Calcula el coste mensual real de cada programa según el tamaño de tu equipo: 1, 3 o 5 profesionales, con modelos por profesional, por plan y por clínica.",
  alternates: { canonical: "/calculadora-precio" },
};

export default function CalculadoraPrecio() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Cuánto cuesta de verdad un software para tu clínica
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-600">
        El precio de entrada no es el precio que pagarás. Si el programa cobra por profesional, una clínica de
        5 fisios paga cinco veces más que un autónomo. Elige el tamaño de tu equipo y compara el coste
        estimado de todas las herramientas.
      </p>
      <div className="mt-6">
        <Calculadora />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
